import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribemovingaddressesModel } from './model'

export const actionDescribemovingaddresses = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeMovingAddresses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribemovingaddressesModel.GET_DescribeMovingAddressesQuery,
    headers: ActionDescribemovingaddressesModel.GET_DescribeMovingAddressesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes your Elastic IP addresses that are being moved to the EC2-VPC platform, or that are being restored to the EC2-Classic platform. This request does not return information about any other Elastic IP addresses in your account.',
      operationId: 'GET_DescribeMovingAddresses',
    },
  })
  .post('/#Action=DescribeMovingAddresses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribemovingaddressesModel.POST_DescribeMovingAddressesQuery,
    headers: ActionDescribemovingaddressesModel.POST_DescribeMovingAddressesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes your Elastic IP addresses that are being moved to the EC2-VPC platform, or that are being restored to the EC2-Classic platform. This request does not return information about any other Elastic IP addresses in your account.',
      operationId: 'POST_DescribeMovingAddresses',
    },
  })
