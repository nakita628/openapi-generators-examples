import { Elysia, t } from 'elysia'
import { ActionDescribeusagelimitsModel } from './model'

export const actionDescribeusagelimits = new Elysia()
  .get('/#Action=DescribeUsageLimits', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeusagelimitsModel.GET_DescribeUsageLimitsQuery,
    headers: ActionDescribeusagelimitsModel.GET_DescribeUsageLimitsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Shows usage limits on a cluster. Results are filtered based on the combination of input usage limit identifier, cluster identifier, and feature type parameters:</p> <ul> <li> <p>If usage limit identifier, cluster identifier, and feature type are not provided, then all usage limit objects for the current account in the current region are returned.</p> </li> <li> <p>If usage limit identifier is provided, then the corresponding usage limit object is returned.</p> </li> <li> <p>If cluster identifier is provided, then all usage limit objects for the specified cluster are returned.</p> </li> <li> <p>If cluster identifier and feature type are provided, then all usage limit objects for the combination of cluster and feature are returned.</p> </li> </ul>',
      operationId: 'GET_DescribeUsageLimits',
    },
  })
  .post('/#Action=DescribeUsageLimits', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeusagelimitsModel.POST_DescribeUsageLimitsQuery,
    headers: ActionDescribeusagelimitsModel.POST_DescribeUsageLimitsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Shows usage limits on a cluster. Results are filtered based on the combination of input usage limit identifier, cluster identifier, and feature type parameters:</p> <ul> <li> <p>If usage limit identifier, cluster identifier, and feature type are not provided, then all usage limit objects for the current account in the current region are returned.</p> </li> <li> <p>If usage limit identifier is provided, then the corresponding usage limit object is returned.</p> </li> <li> <p>If cluster identifier is provided, then all usage limit objects for the specified cluster are returned.</p> </li> <li> <p>If cluster identifier and feature type are provided, then all usage limit objects for the combination of cluster and feature are returned.</p> </li> </ul>',
      operationId: 'POST_DescribeUsageLimits',
    },
  })
