import { Elysia, t } from 'elysia'
import { ActionSwitchoverbluegreendeploymentModel } from './model'

export const actionSwitchoverbluegreendeployment = new Elysia()
  .get('/#Action=SwitchoverBlueGreenDeployment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSwitchoverbluegreendeploymentModel.GET_SwitchoverBlueGreenDeploymentQuery,
    headers: ActionSwitchoverbluegreendeploymentModel.GET_SwitchoverBlueGreenDeploymentHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Switches over a blue/green deployment.</p> <p>Before you switch over, production traffic is routed to the databases in the blue environment. After you switch over, production traffic is routed to the databases in the green environment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      operationId: 'GET_SwitchoverBlueGreenDeployment',
    },
  })
  .post('/#Action=SwitchoverBlueGreenDeployment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSwitchoverbluegreendeploymentModel.POST_SwitchoverBlueGreenDeploymentQuery,
    headers: ActionSwitchoverbluegreendeploymentModel.POST_SwitchoverBlueGreenDeploymentHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Switches over a blue/green deployment.</p> <p>Before you switch over, production traffic is routed to the databases in the blue environment. After you switch over, production traffic is routed to the databases in the green environment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      operationId: 'POST_SwitchoverBlueGreenDeployment',
    },
  })
