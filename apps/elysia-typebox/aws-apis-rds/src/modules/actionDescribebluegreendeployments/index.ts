import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribebluegreendeploymentsModel } from './model'

export const actionDescribebluegreendeployments = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeBlueGreenDeployments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribebluegreendeploymentsModel.GET_DescribeBlueGreenDeploymentsQuery,
    headers: ActionDescribebluegreendeploymentsModel.GET_DescribeBlueGreenDeploymentsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more blue/green deployments.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html"> Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      operationId: 'GET_DescribeBlueGreenDeployments',
    },
  })
  .post('/#Action=DescribeBlueGreenDeployments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribebluegreendeploymentsModel.POST_DescribeBlueGreenDeploymentsQuery,
    headers: ActionDescribebluegreendeploymentsModel.POST_DescribeBlueGreenDeploymentsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more blue/green deployments.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html"> Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      operationId: 'POST_DescribeBlueGreenDeployments',
    },
  })
