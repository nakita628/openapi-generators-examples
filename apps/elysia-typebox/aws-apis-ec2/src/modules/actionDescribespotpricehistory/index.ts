import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribespotpricehistoryModel } from './model'

export const actionDescribespotpricehistory = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeSpotPriceHistory', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribespotpricehistoryModel.GET_DescribeSpotPriceHistoryQuery,
    headers: ActionDescribespotpricehistoryModel.GET_DescribeSpotPriceHistoryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the Spot price history. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances-history.html">Spot Instance pricing history</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>When you specify a start and end time, the operation returns the prices of the instance types within that time range. It also returns the last price change before the start time, which is the effective price as of the start time.</p>',
      operationId: 'GET_DescribeSpotPriceHistory',
    },
  })
  .post('/#Action=DescribeSpotPriceHistory', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribespotpricehistoryModel.POST_DescribeSpotPriceHistoryQuery,
    headers: ActionDescribespotpricehistoryModel.POST_DescribeSpotPriceHistoryHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the Spot price history. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances-history.html">Spot Instance pricing history</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.</p> <p>When you specify a start and end time, the operation returns the prices of the instance types within that time range. It also returns the last price change before the start time, which is the effective price as of the start time.</p>',
      operationId: 'POST_DescribeSpotPriceHistory',
    },
  })
