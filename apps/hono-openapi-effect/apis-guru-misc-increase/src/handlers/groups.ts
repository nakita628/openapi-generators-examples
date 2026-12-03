import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, GroupSchema } from '../components'

export const groupsHandler = new Hono().get(
  '/groups/current',
  describeRoute({
    description: 'Returns details for the currently authenticated Group.',
    operationId: 'retrieve_group_details',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupSchema)) },
        },
        description: 'Group',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Error',
      },
    },
    summary: 'Retrieve Group details',
  }),
  (c) => { throw new Error('Not implemented') },
)
