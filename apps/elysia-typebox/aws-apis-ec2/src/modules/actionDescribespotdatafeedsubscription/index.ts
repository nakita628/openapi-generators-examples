import { Elysia, t } from 'elysia'
import { ActionDescribespotdatafeedsubscriptionModel } from './model'

export const actionDescribespotdatafeedsubscription = new Elysia()
  .get('/#Action=DescribeSpotDatafeedSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribespotdatafeedsubscriptionModel.GET_DescribeSpotDatafeedSubscriptionQuery,
    headers:
      ActionDescribespotdatafeedsubscriptionModel.GET_DescribeSpotDatafeedSubscriptionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the data feed for Spot Instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-data-feeds.html">Spot Instance data feed</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
      operationId: 'GET_DescribeSpotDatafeedSubscription',
    },
  })
  .post('/#Action=DescribeSpotDatafeedSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribespotdatafeedsubscriptionModel.POST_DescribeSpotDatafeedSubscriptionQuery,
    headers:
      ActionDescribespotdatafeedsubscriptionModel.POST_DescribeSpotDatafeedSubscriptionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the data feed for Spot Instances. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-data-feeds.html">Spot Instance data feed</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
      operationId: 'POST_DescribeSpotDatafeedSubscription',
    },
  })
