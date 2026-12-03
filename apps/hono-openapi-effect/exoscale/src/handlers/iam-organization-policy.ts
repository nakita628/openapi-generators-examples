import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OperationSchema, IamPolicySchema } from '../components'

export const iamOrganizationPolicyHandler = new Hono()
  .get(
    '/iam-organization-policy',
    describeRoute({
      tags: ['organization-policy'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IamPolicySchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve IAM Organization Policy',
      operationId: 'get-iam-organization-policy',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/iam-organization-policy',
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
      summary: 'Update IAM Organization Policy',
      operationId: 'update-iam-organization-policy',
    }),
    validator('json', Schema.toStandardSchemaV1(IamPolicySchema)),
    (c) => { throw new Error('Not implemented') },
  )
