import { Elysia, t } from 'elysia'
import { ActionDescribetypeModel } from './model'

export const actionDescribetype = new Elysia()
  .get('/#Action=DescribeType', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetypeModel.GET_DescribeTypeQuery,
    headers: ActionDescribetypeModel.GET_DescribeTypeHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns detailed information about an extension that has been registered.</p> <p>If you specify a <code>VersionId</code>, <code>DescribeType</code> returns information about that specific extension version. Otherwise, it returns information about the default extension version.</p>',
      operationId: 'GET_DescribeType',
    },
  })
  .post('/#Action=DescribeType', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetypeModel.POST_DescribeTypeQuery,
    headers: ActionDescribetypeModel.POST_DescribeTypeHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns detailed information about an extension that has been registered.</p> <p>If you specify a <code>VersionId</code>, <code>DescribeType</code> returns information about that specific extension version. Otherwise, it returns information about the default extension version.</p>',
      operationId: 'POST_DescribeType',
    },
  })
