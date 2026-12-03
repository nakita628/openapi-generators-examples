import { Elysia, t } from 'elysia'
import { ActionDescribeimageattributeModel } from './model'

export const actionDescribeimageattribute = new Elysia()
  .get('/#Action=DescribeImageAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeimageattributeModel.GET_DescribeImageAttributeQuery,
    headers: ActionDescribeimageattributeModel.GET_DescribeImageAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified attribute of the specified AMI. You can specify only one attribute at a time.',
      operationId: 'GET_DescribeImageAttribute',
    },
  })
  .post('/#Action=DescribeImageAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeimageattributeModel.POST_DescribeImageAttributeQuery,
    headers: ActionDescribeimageattributeModel.POST_DescribeImageAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified attribute of the specified AMI. You can specify only one attribute at a time.',
      operationId: 'POST_DescribeImageAttribute',
    },
  })
