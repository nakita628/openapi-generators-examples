import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbclusterparametersModel } from './model'

export const actionDescribedbclusterparameters = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBClusterParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbclusterparametersModel.GET_DescribeDBClusterParametersQuery,
    headers: ActionDescribedbclusterparametersModel.GET_DescribeDBClusterParametersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the detailed parameter list for a particular DB cluster parameter group.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      operationId: 'GET_DescribeDBClusterParameters',
    },
  })
  .post('/#Action=DescribeDBClusterParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbclusterparametersModel.POST_DescribeDBClusterParametersQuery,
    headers: ActionDescribedbclusterparametersModel.POST_DescribeDBClusterParametersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the detailed parameter list for a particular DB cluster parameter group.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      operationId: 'POST_DescribeDBClusterParameters',
    },
  })
