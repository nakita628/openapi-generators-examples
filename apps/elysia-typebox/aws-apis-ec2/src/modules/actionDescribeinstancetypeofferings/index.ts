import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeinstancetypeofferingsModel } from './model'

export const actionDescribeinstancetypeofferings = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeInstanceTypeOfferings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeinstancetypeofferingsModel.GET_DescribeInstanceTypeOfferingsQuery,
    headers: ActionDescribeinstancetypeofferingsModel.GET_DescribeInstanceTypeOfferingsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of all instance types offered. The results can be filtered by location (Region or Availability Zone). If no location is specified, the instance types offered in the current Region are returned.',
      operationId: 'GET_DescribeInstanceTypeOfferings',
    },
  })
  .post('/#Action=DescribeInstanceTypeOfferings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeinstancetypeofferingsModel.POST_DescribeInstanceTypeOfferingsQuery,
    headers: ActionDescribeinstancetypeofferingsModel.POST_DescribeInstanceTypeOfferingsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of all instance types offered. The results can be filtered by location (Region or Availability Zone). If no location is specified, the instance types offered in the current Region are returned.',
      operationId: 'POST_DescribeInstanceTypeOfferings',
    },
  })
