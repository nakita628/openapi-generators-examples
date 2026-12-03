import { Elysia } from 'elysia'
import {
  IamAssumeRolePolicySchema,
  IamPolicySchema,
  IamRoleSchema,
  IamServicePolicySchema,
  IamServicePolicyRuleSchema,
  LabelsSchema,
  OperationSchema,
  UserSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    IamAssumeRolePolicy: IamAssumeRolePolicySchema,
    IamPolicy: IamPolicySchema,
    IamRole: IamRoleSchema,
    IamServicePolicy: IamServicePolicySchema,
    IamServicePolicyRule: IamServicePolicyRuleSchema,
    Labels: LabelsSchema,
    Operation: OperationSchema,
    User: UserSchema,
  })
  .put('/user/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.updateUserRoleParams,
    body: UserModel.updateUserRoleBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['user'],
      summary: "Update a User's IAM role",
      operationId: 'update-user-role',
    },
  })
  .delete('/user/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.deleteUserParams,
    response: { 200: 'Operation' },
    detail: { tags: ['user'], summary: 'Delete User', operationId: 'delete-user' },
  })
  .get('/user', () => { throw new Error('Not implemented') }, {
    response: { 200: UserModel.listUsersResponse200 },
    detail: { tags: ['user'], summary: 'List Users', operationId: 'list-users' },
  })
  .post('/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserModel.createUserBody,
    response: { 200: 'Operation' },
    detail: { tags: ['user'], summary: 'Create a User', operationId: 'create-user' },
  })
