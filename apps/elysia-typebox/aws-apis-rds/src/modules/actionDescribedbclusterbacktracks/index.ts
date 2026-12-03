import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbclusterbacktracksModel } from './model'

export const actionDescribedbclusterbacktracks = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBClusterBacktracks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbclusterbacktracksModel.GET_DescribeDBClusterBacktracksQuery,
    headers: ActionDescribedbclusterbacktracksModel.GET_DescribeDBClusterBacktracksHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about backtracks for a DB cluster.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora MySQL DB clusters.</p> </note>',
      operationId: 'GET_DescribeDBClusterBacktracks',
    },
  })
  .post('/#Action=DescribeDBClusterBacktracks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbclusterbacktracksModel.POST_DescribeDBClusterBacktracksQuery,
    headers: ActionDescribedbclusterbacktracksModel.POST_DescribeDBClusterBacktracksHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about backtracks for a DB cluster.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora MySQL DB clusters.</p> </note>',
      operationId: 'POST_DescribeDBClusterBacktracks',
    },
  })
