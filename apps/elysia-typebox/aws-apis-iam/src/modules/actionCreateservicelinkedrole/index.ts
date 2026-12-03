import { Elysia, t } from 'elysia'
import { ActionCreateservicelinkedroleModel } from './model'

export const actionCreateservicelinkedrole = new Elysia()
  .get('/#Action=CreateServiceLinkedRole', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateservicelinkedroleModel.GET_CreateServiceLinkedRoleQuery,
    headers: ActionCreateservicelinkedroleModel.GET_CreateServiceLinkedRoleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an IAM role that is linked to a specific Amazon Web Services service. The service controls the attached policies and when the role can be deleted. This helps ensure that the service is not broken by an unexpectedly changed or deleted role, which could put your Amazon Web Services resources into an unknown state. Allowing the service to control the role helps improve service stability and proper cleanup when a service and its role are no longer needed. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/using-service-linked-roles.html">Using service-linked roles</a> in the <i>IAM User Guide</i>. </p> <p>To attach a policy to this service-linked role, you must make the request using the Amazon Web Services service that depends on this role.</p>',
      operationId: 'GET_CreateServiceLinkedRole',
    },
  })
  .post('/#Action=CreateServiceLinkedRole', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateservicelinkedroleModel.POST_CreateServiceLinkedRoleQuery,
    headers: ActionCreateservicelinkedroleModel.POST_CreateServiceLinkedRoleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an IAM role that is linked to a specific Amazon Web Services service. The service controls the attached policies and when the role can be deleted. This helps ensure that the service is not broken by an unexpectedly changed or deleted role, which could put your Amazon Web Services resources into an unknown state. Allowing the service to control the role helps improve service stability and proper cleanup when a service and its role are no longer needed. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/using-service-linked-roles.html">Using service-linked roles</a> in the <i>IAM User Guide</i>. </p> <p>To attach a policy to this service-linked role, you must make the request using the Amazon Web Services service that depends on this role.</p>',
      operationId: 'POST_CreateServiceLinkedRole',
    },
  })
