import { Elysia, t } from 'elysia'
import { ActionDisassociateenvironmentoperationsroleModel } from './model'

export const actionDisassociateenvironmentoperationsrole = new Elysia()
  .get('/#Action=DisassociateEnvironmentOperationsRole', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisassociateenvironmentoperationsroleModel.GET_DisassociateEnvironmentOperationsRoleQuery,
    headers:
      ActionDisassociateenvironmentoperationsroleModel.GET_DisassociateEnvironmentOperationsRoleHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Disassociate the operations role from an environment. After this call is made, Elastic Beanstalk uses the caller\'s permissions for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
      operationId: 'GET_DisassociateEnvironmentOperationsRole',
    },
  })
  .post('/#Action=DisassociateEnvironmentOperationsRole', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisassociateenvironmentoperationsroleModel.POST_DisassociateEnvironmentOperationsRoleQuery,
    headers:
      ActionDisassociateenvironmentoperationsroleModel.POST_DisassociateEnvironmentOperationsRoleHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Disassociate the operations role from an environment. After this call is made, Elastic Beanstalk uses the caller\'s permissions for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.',
      operationId: 'POST_DisassociateEnvironmentOperationsRole',
    },
  })
