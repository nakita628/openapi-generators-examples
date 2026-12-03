import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { OperationSchema } from '../components'

export const iamOrganizationPolicyResetHandler = new Hono().post(
  '/iam-organization-policy:reset',
  describeRoute({
    tags: ['organization-policy'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
        },
      },
    },
    description: '',
    summary: 'Reset IAM Organization Policy',
    operationId: 'reset-iam-organization-policy',
  }),
  (c) => { throw new Error('Not implemented') },
)
