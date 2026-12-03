import { Elysia } from 'elysia'
import {
  IamAssumeRolePolicySchema,
  IamPolicySchema,
  IamRoleSchema,
  IamServicePolicySchema,
  IamServicePolicyRuleSchema,
  LabelsSchema,
  OperationSchema,
} from '../../components/schemas'
import { IamRoleModel } from './model'

export const iamRole = new Elysia()
  .model({
    IamAssumeRolePolicy: IamAssumeRolePolicySchema,
    IamPolicy: IamPolicySchema,
    IamRole: IamRoleSchema,
    IamServicePolicy: IamServicePolicySchema,
    IamServicePolicyRule: IamServicePolicyRuleSchema,
    Labels: LabelsSchema,
    Operation: OperationSchema,
  })
  .post('/iam-role/:id/assume', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IamRoleModel.assumeIamRoleParams,
    body: IamRoleModel.assumeIamRoleBody,
    response: { 200: IamRoleModel.assumeIamRoleResponse200 },
    detail: {
      tags: ['role'],
      summary: '[BETA] Request generation of key/secret that allow caller to assume target role',
      description:
        '[BETA] Request generation of key/secret that allow caller to assume target role',
      operationId: 'assume-iam-role',
    },
  })
  .get('/iam-role/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IamRoleModel.getIamRoleParams,
    response: { 200: 'IamRole' },
    detail: { tags: ['role'], summary: 'Retrieve IAM Role', operationId: 'get-iam-role' },
  })
  .put('/iam-role/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IamRoleModel.updateIamRoleParams,
    body: IamRoleModel.updateIamRoleBody,
    response: { 200: 'Operation' },
    detail: { tags: ['role'], summary: 'Update IAM Role', operationId: 'update-iam-role' },
  })
  .delete('/iam-role/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IamRoleModel.deleteIamRoleParams,
    response: { 200: 'Operation' },
    detail: { tags: ['role'], summary: 'Delete IAM Role', operationId: 'delete-iam-role' },
  })
  .get('/iam-role', () => { throw new Error('Not implemented') }, {
    response: { 200: IamRoleModel.listIamRolesResponse200 },
    detail: { tags: ['role'], summary: 'List IAM Roles', operationId: 'list-iam-roles' },
  })
  .post('/iam-role', ({ body }) => { throw new Error('Not implemented') }, {
    body: IamRoleModel.createIamRoleBody,
    response: { 200: 'Operation' },
    detail: { tags: ['role'], summary: 'Create IAM Role', operationId: 'create-iam-role' },
  })
