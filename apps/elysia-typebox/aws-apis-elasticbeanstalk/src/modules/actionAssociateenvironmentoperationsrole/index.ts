import { Elysia, t } from 'elysia'
import { ActionAssociateenvironmentoperationsroleModel } from './model'

export const actionAssociateenvironmentoperationsrole = new Elysia()
  .get('/#Action=AssociateEnvironmentOperationsRole', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionAssociateenvironmentoperationsroleModel.GET_AssociateEnvironmentOperationsRoleQuery,
    headers:
      ActionAssociateenvironmentoperationsroleModel.GET_AssociateEnvironmentOperationsRoleHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Add or change the operations role used by an environment. After this call is made, Elastic Beanstalk uses the associated operations role for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
      operationId: 'GET_AssociateEnvironmentOperationsRole',
    },
  })
  .post('/#Action=AssociateEnvironmentOperationsRole', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionAssociateenvironmentoperationsroleModel.POST_AssociateEnvironmentOperationsRoleQuery,
    headers:
      ActionAssociateenvironmentoperationsroleModel.POST_AssociateEnvironmentOperationsRoleHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Add or change the operations role used by an environment. After this call is made, Elastic Beanstalk uses the associated operations role for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
      operationId: 'POST_AssociateEnvironmentOperationsRole',
    },
  })
