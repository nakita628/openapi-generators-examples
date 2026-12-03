import { Elysia, t } from 'elysia'
import { ActionRemoverolefromdbclusterModel } from './model'

export const actionRemoverolefromdbcluster = new Elysia()
  .get('/#Action=RemoveRoleFromDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemoverolefromdbclusterModel.GET_RemoveRoleFromDBClusterQuery,
    headers: ActionRemoverolefromdbclusterModel.GET_RemoveRoleFromDBClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the asssociation of an Amazon Web Services Identity and Access Management (IAM) role from a DB cluster.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
      operationId: 'GET_RemoveRoleFromDBCluster',
    },
  })
  .post('/#Action=RemoveRoleFromDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemoverolefromdbclusterModel.POST_RemoveRoleFromDBClusterQuery,
    headers: ActionRemoverolefromdbclusterModel.POST_RemoveRoleFromDBClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the asssociation of an Amazon Web Services Identity and Access Management (IAM) role from a DB cluster.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
      operationId: 'POST_RemoveRoleFromDBCluster',
    },
  })
