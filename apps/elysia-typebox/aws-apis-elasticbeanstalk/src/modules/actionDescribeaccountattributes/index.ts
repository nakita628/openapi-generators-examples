import { Elysia, t } from 'elysia'
import { ActionDescribeaccountattributesModel } from './model'

export const actionDescribeaccountattributes = new Elysia()
  .get('/#Action=DescribeAccountAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeaccountattributesModel.GET_DescribeAccountAttributesQuery,
    headers: ActionDescribeaccountattributesModel.GET_DescribeAccountAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns attributes related to AWS Elastic Beanstalk that are associated with the calling AWS account.</p> <p>The result currently has one set of attributes—resource quotas.</p>',
      operationId: 'GET_DescribeAccountAttributes',
    },
  })
  .post('/#Action=DescribeAccountAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeaccountattributesModel.POST_DescribeAccountAttributesQuery,
    headers: ActionDescribeaccountattributesModel.POST_DescribeAccountAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns attributes related to AWS Elastic Beanstalk that are associated with the calling AWS account.</p> <p>The result currently has one set of attributes—resource quotas.</p>',
      operationId: 'POST_DescribeAccountAttributes',
    },
  })
