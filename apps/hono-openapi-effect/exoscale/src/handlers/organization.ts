import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { OrganizationSchema } from '../components'

export const organizationHandler = new Hono().get(
  '/organization',
  describeRoute({
    tags: ['organization'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganizationSchema)) },
        },
      },
    },
    description: '',
    summary: 'Retrieve an organization',
    operationId: 'get-organization',
  }),
  (c) => { throw new Error('Not implemented') },
)
