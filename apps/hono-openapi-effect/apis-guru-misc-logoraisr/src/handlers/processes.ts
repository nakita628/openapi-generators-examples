import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ProcessSchema } from '../components'

export const processesHandler = new Hono().get(
  '/processes/',
  describeRoute({
    description: 'This GET-Method lists all on logoraisr available processes.',
    operationId: 'processes_list',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProcessSchema)) },
        },
        description: '',
      },
    },
    summary: 'Get process list.',
    tags: ['processes'],
  }),
  (c) => { throw new Error('Not implemented') },
)
