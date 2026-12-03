import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, OperatingSystemListSchema } from '../components'

export const operatingSystemVersionsHandler = new Hono().get(
  '/operating-system-versions',
  describeRoute({
    description: 'Provides a listing of available operating system versions.',
    operationId: 'findOperatingSystemVersion',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperatingSystemListSchema)),
          },
        },
        description: 'ok',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'unauthorized',
      },
    },
    summary: 'Retrieve all operating system versions',
    tags: ['OperatingSystems'],
  }),
  (c) => { throw new Error('Not implemented') },
)
