import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeipamsModel } from './model'

export const actionDescribeipams = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeIpams', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeipamsModel.GET_DescribeIpamsQuery,
    headers: ActionDescribeipamsModel.GET_DescribeIpamsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Get information about your IPAM pools.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/what-is-it-ipam.html">What is IPAM?</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
      operationId: 'GET_DescribeIpams',
    },
  })
  .post('/#Action=DescribeIpams', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeipamsModel.POST_DescribeIpamsQuery,
    headers: ActionDescribeipamsModel.POST_DescribeIpamsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Get information about your IPAM pools.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/what-is-it-ipam.html">What is IPAM?</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
      operationId: 'POST_DescribeIpams',
    },
  })
