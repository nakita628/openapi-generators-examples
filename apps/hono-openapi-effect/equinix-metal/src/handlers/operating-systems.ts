import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, OperatingSystemListSchema } from '../components'

export const operatingSystemsHandler = new Hono().get(
  '/operating-systems',
  describeRoute({
    description:
      'Provides a listing of available operating systems to provision your new device with.',
    operationId: 'findOperatingSystems',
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
    summary: 'Retrieve all operating systems',
    tags: ['OperatingSystems'],
  }),
  (c) => { throw new Error('Not implemented') },
)
