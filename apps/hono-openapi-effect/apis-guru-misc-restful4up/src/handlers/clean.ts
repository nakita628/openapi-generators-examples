import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema } from '../components'

export const cleanHandler = new Hono().on(
  'HEAD',
  '/clean',
  describeRoute({
    description: 'clean up the uploaded files',
    operationId: 'clean',
    responses: {
      '204': { description: 'Ok' },
      '500': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
        description: 'server error',
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
