import { Elysia, t } from 'elysia'
import { ActionDescribenetworkinterfaceattributeModel } from './model'

export const actionDescribenetworkinterfaceattribute = new Elysia()
  .get('/#Action=DescribeNetworkInterfaceAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribenetworkinterfaceattributeModel.GET_DescribeNetworkInterfaceAttributeQuery,
    headers:
      ActionDescribenetworkinterfaceattributeModel.GET_DescribeNetworkInterfaceAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes a network interface attribute. You can specify only one attribute at a time.',
      operationId: 'GET_DescribeNetworkInterfaceAttribute',
    },
  })
  .post('/#Action=DescribeNetworkInterfaceAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribenetworkinterfaceattributeModel.POST_DescribeNetworkInterfaceAttributeQuery,
    headers:
      ActionDescribenetworkinterfaceattributeModel.POST_DescribeNetworkInterfaceAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes a network interface attribute. You can specify only one attribute at a time.',
      operationId: 'POST_DescribeNetworkInterfaceAttribute',
    },
  })
