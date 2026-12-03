import { Elysia, t } from 'elysia'
import { ActionDescribeaddressesattributeModel } from './model'

export const actionDescribeaddressesattribute = new Elysia()
  .get('/#Action=DescribeAddressesAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeaddressesattributeModel.GET_DescribeAddressesAttributeQuery,
    headers: ActionDescribeaddressesattributeModel.GET_DescribeAddressesAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the attributes of the specified Elastic IP addresses. For requirements, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html#Using_Elastic_Addressing_Reverse_DNS">Using reverse DNS for email applications</a>.',
      operationId: 'GET_DescribeAddressesAttribute',
    },
  })
  .post('/#Action=DescribeAddressesAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeaddressesattributeModel.POST_DescribeAddressesAttributeQuery,
    headers: ActionDescribeaddressesattributeModel.POST_DescribeAddressesAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the attributes of the specified Elastic IP addresses. For requirements, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html#Using_Elastic_Addressing_Reverse_DNS">Using reverse DNS for email applications</a>.',
      operationId: 'POST_DescribeAddressesAttribute',
    },
  })
