import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribeglobalclustersModel } from './model'

export const actionDescribeglobalclusters = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeGlobalClusters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeglobalclustersModel.GET_DescribeGlobalClustersQuery,
    headers: ActionDescribeglobalclustersModel.GET_DescribeGlobalClustersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about Aurora global database clusters. This API supports pagination.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      operationId: 'GET_DescribeGlobalClusters',
    },
  })
  .post('/#Action=DescribeGlobalClusters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeglobalclustersModel.POST_DescribeGlobalClustersQuery,
    headers: ActionDescribeglobalclustersModel.POST_DescribeGlobalClustersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about Aurora global database clusters. This API supports pagination.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      operationId: 'POST_DescribeGlobalClusters',
    },
  })
