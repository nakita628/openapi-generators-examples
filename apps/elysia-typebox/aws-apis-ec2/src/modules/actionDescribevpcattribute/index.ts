import { Elysia, t } from 'elysia'
import { ActionDescribevpcattributeModel } from './model'

export const actionDescribevpcattribute = new Elysia()
  .get('/#Action=DescribeVpcAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevpcattributeModel.GET_DescribeVpcAttributeQuery,
    headers: ActionDescribevpcattributeModel.GET_DescribeVpcAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified attribute of the specified VPC. You can specify only one attribute at a time.',
      operationId: 'GET_DescribeVpcAttribute',
    },
  })
  .post('/#Action=DescribeVpcAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribevpcattributeModel.POST_DescribeVpcAttributeQuery,
    headers: ActionDescribevpcattributeModel.POST_DescribeVpcAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified attribute of the specified VPC. You can specify only one attribute at a time.',
      operationId: 'POST_DescribeVpcAttribute',
    },
  })
