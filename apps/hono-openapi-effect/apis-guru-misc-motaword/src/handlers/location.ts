import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, LocationUpdateContentSchema, OperationStatusSchema } from '../components'

export const locationHandler = new Hono().post(
  '/location',
  describeRoute({
    operationId: 'logLocation',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
          },
        },
        description: 'Successful operation',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'UserNotFound',
      },
    },
    summary:
      "Log user's current location. This data is used in our Intelligent Project Manager for various data analysis, including project prioritization for vendors and account validation.",
    tags: ['User'],
  }),
  validator('json', Schema.toStandardSchemaV1(LocationUpdateContentSchema)),
  (c) => { throw new Error('Not implemented') },
)
