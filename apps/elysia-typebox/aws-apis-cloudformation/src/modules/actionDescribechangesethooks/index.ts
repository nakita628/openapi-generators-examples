import { Elysia, t } from 'elysia'
import { ActionDescribechangesethooksModel } from './model'

export const actionDescribechangesethooks = new Elysia()
  .get('/#Action=DescribeChangeSetHooks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribechangesethooksModel.GET_DescribeChangeSetHooksQuery,
    headers: ActionDescribechangesethooksModel.GET_DescribeChangeSetHooksHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns hook-related information for the change set and a list of changes that CloudFormation makes when you run the change set.',
      operationId: 'GET_DescribeChangeSetHooks',
    },
  })
  .post('/#Action=DescribeChangeSetHooks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribechangesethooksModel.POST_DescribeChangeSetHooksQuery,
    headers: ActionDescribechangesethooksModel.POST_DescribeChangeSetHooksHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns hook-related information for the change set and a list of changes that CloudFormation makes when you run the change set.',
      operationId: 'POST_DescribeChangeSetHooks',
    },
  })
