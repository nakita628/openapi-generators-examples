import { Elysia, t } from 'elysia'
import { ActionDescriberesizeModel } from './model'

export const actionDescriberesize = new Elysia()
  .get('/#Action=DescribeResize', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescriberesizeModel.GET_DescribeResizeQuery,
    headers: ActionDescriberesizeModel.GET_DescribeResizeHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about the last resize operation for the specified cluster. If no resize operation has ever been initiated for the specified cluster, a <code>HTTP 404</code> error is returned. If a resize operation was initiated and completed, the status of the resize remains as <code>SUCCEEDED</code> until the next resize. </p> <p>A resize operation can be requested using <a>ModifyCluster</a> and specifying a different number or type of nodes for the cluster. </p>',
      operationId: 'GET_DescribeResize',
    },
  })
  .post('/#Action=DescribeResize', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescriberesizeModel.POST_DescribeResizeQuery,
    headers: ActionDescriberesizeModel.POST_DescribeResizeHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about the last resize operation for the specified cluster. If no resize operation has ever been initiated for the specified cluster, a <code>HTTP 404</code> error is returned. If a resize operation was initiated and completed, the status of the resize remains as <code>SUCCEEDED</code> until the next resize. </p> <p>A resize operation can be requested using <a>ModifyCluster</a> and specifying a different number or type of nodes for the cluster. </p>',
      operationId: 'POST_DescribeResize',
    },
  })
