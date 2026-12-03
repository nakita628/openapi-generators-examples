import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribereservedinstancesofferingsModel } from './model'

export const actionDescribereservedinstancesofferings = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeReservedInstancesOfferings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribereservedinstancesofferingsModel.GET_DescribeReservedInstancesOfferingsQuery,
    headers:
      ActionDescribereservedinstancesofferingsModel.GET_DescribeReservedInstancesOfferingsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes Reserved Instance offerings that are available for purchase. With Reserved Instances, you purchase the right to launch instances for a period of time. During that time period, you do not receive insufficient capacity errors, and you pay a lower usage rate than the rate charged for On-Demand instances for the actual time used.</p> <p>If you have listed your own Reserved Instances for sale in the Reserved Instance Marketplace, they will be excluded from these results. This is to ensure that you do not purchase your own Reserved Instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-market-general.html">Reserved Instance Marketplace</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_DescribeReservedInstancesOfferings',
    },
  })
  .post('/#Action=DescribeReservedInstancesOfferings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribereservedinstancesofferingsModel.POST_DescribeReservedInstancesOfferingsQuery,
    headers:
      ActionDescribereservedinstancesofferingsModel.POST_DescribeReservedInstancesOfferingsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes Reserved Instance offerings that are available for purchase. With Reserved Instances, you purchase the right to launch instances for a period of time. During that time period, you do not receive insufficient capacity errors, and you pay a lower usage rate than the rate charged for On-Demand instances for the actual time used.</p> <p>If you have listed your own Reserved Instances for sale in the Reserved Instance Marketplace, they will be excluded from these results. This is to ensure that you do not purchase your own Reserved Instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-market-general.html">Reserved Instance Marketplace</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_DescribeReservedInstancesOfferings',
    },
  })
