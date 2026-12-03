import { Elysia, t } from 'elysia'
import { ActionModifyclusteriamrolesModel } from './model'

export const actionModifyclusteriamroles = new Elysia()
  .get('/#Action=ModifyClusterIamRoles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyclusteriamrolesModel.GET_ModifyClusterIamRolesQuery,
    headers: ActionModifyclusteriamrolesModel.GET_ModifyClusterIamRolesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services.</p> <p>The maximum number of IAM roles that you can associate is subject to a quota. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/amazon-redshift-limits.html">Quotas and limits</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'GET_ModifyClusterIamRoles',
    },
  })
  .post('/#Action=ModifyClusterIamRoles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyclusteriamrolesModel.POST_ModifyClusterIamRolesQuery,
    headers: ActionModifyclusteriamrolesModel.POST_ModifyClusterIamRolesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services.</p> <p>The maximum number of IAM roles that you can associate is subject to a quota. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/amazon-redshift-limits.html">Quotas and limits</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'POST_ModifyClusterIamRoles',
    },
  })
