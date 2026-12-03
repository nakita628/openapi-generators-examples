import { Elysia, t } from 'elysia'
import { ActionDeletebluegreendeploymentModel } from './model'

export const actionDeletebluegreendeployment = new Elysia()
  .get('/#Action=DeleteBlueGreenDeployment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletebluegreendeploymentModel.GET_DeleteBlueGreenDeploymentQuery,
    headers: ActionDeletebluegreendeploymentModel.GET_DeleteBlueGreenDeploymentHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a blue/green deployment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      operationId: 'GET_DeleteBlueGreenDeployment',
    },
  })
  .post('/#Action=DeleteBlueGreenDeployment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletebluegreendeploymentModel.POST_DeleteBlueGreenDeploymentQuery,
    headers: ActionDeletebluegreendeploymentModel.POST_DeleteBlueGreenDeploymentHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a blue/green deployment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      operationId: 'POST_DeleteBlueGreenDeployment',
    },
  })
