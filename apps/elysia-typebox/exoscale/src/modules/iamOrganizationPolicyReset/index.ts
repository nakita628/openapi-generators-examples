import { Elysia } from 'elysia'
import { OperationSchema } from '../../components/schemas'
import { IamOrganizationPolicyResetModel } from './model'

export const iamOrganizationPolicyReset = new Elysia()
  .model({ Operation: OperationSchema })
  .post('/iam-organization-policy:reset', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Operation' },
    detail: {
      tags: ['organization-policy'],
      summary: 'Reset IAM Organization Policy',
      operationId: 'reset-iam-organization-policy',
    },
  })
