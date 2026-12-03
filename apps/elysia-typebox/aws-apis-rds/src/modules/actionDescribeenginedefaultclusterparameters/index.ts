import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribeenginedefaultclusterparametersModel } from './model'

export const actionDescribeenginedefaultclusterparameters = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeEngineDefaultClusterParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeenginedefaultclusterparametersModel.GET_DescribeEngineDefaultClusterParametersQuery,
    headers:
      ActionDescribeenginedefaultclusterparametersModel.GET_DescribeEngineDefaultClusterParametersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the default engine and system parameter information for the cluster database engine.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      operationId: 'GET_DescribeEngineDefaultClusterParameters',
    },
  })
  .post('/#Action=DescribeEngineDefaultClusterParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeenginedefaultclusterparametersModel.POST_DescribeEngineDefaultClusterParametersQuery,
    headers:
      ActionDescribeenginedefaultclusterparametersModel.POST_DescribeEngineDefaultClusterParametersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the default engine and system parameter information for the cluster database engine.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      operationId: 'POST_DescribeEngineDefaultClusterParameters',
    },
  })
