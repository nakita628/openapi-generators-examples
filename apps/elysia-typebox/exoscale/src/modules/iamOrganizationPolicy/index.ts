import { Elysia } from 'elysia'
import {
  IamPolicySchema,
  IamServicePolicySchema,
  IamServicePolicyRuleSchema,
  OperationSchema,
} from '../../components/schemas'
import { IamOrganizationPolicyModel } from './model'

export const iamOrganizationPolicy = new Elysia()
  .model({
    IamPolicy: IamPolicySchema,
    IamServicePolicy: IamServicePolicySchema,
    IamServicePolicyRule: IamServicePolicyRuleSchema,
    Operation: OperationSchema,
  })
  .get('/iam-organization-policy', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IamPolicy' },
    detail: {
      tags: ['organization-policy'],
      summary: 'Retrieve IAM Organization Policy',
      operationId: 'get-iam-organization-policy',
    },
  })
  .put('/iam-organization-policy', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IamPolicy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['organization-policy'],
      summary: 'Update IAM Organization Policy',
      operationId: 'update-iam-organization-policy',
    },
  })
