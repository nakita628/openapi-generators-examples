import { Elysia, t } from 'elysia'
import { ActionBacktrackdbclusterModel } from './model'

export const actionBacktrackdbcluster = new Elysia()
  .get('/#Action=BacktrackDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionBacktrackdbclusterModel.GET_BacktrackDBClusterQuery,
    headers: ActionBacktrackdbclusterModel.GET_BacktrackDBClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Backtracks a DB cluster to a specific time, without creating a new DB cluster.</p> <p>For more information on backtracking, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Managing.Backtrack.html"> Backtracking an Aurora DB Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action applies only to Aurora MySQL DB clusters.</p> </note>',
      operationId: 'GET_BacktrackDBCluster',
    },
  })
  .post('/#Action=BacktrackDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionBacktrackdbclusterModel.POST_BacktrackDBClusterQuery,
    headers: ActionBacktrackdbclusterModel.POST_BacktrackDBClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Backtracks a DB cluster to a specific time, without creating a new DB cluster.</p> <p>For more information on backtracking, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Managing.Backtrack.html"> Backtracking an Aurora DB Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action applies only to Aurora MySQL DB clusters.</p> </note>',
      operationId: 'POST_BacktrackDBCluster',
    },
  })
