import { Elysia, t } from 'elysia'
import { ActionCreatespotdatafeedsubscriptionModel } from './model'

export const actionCreatespotdatafeedsubscription = new Elysia()
  .get('/#Action=CreateSpotDatafeedSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatespotdatafeedsubscriptionModel.GET_CreateSpotDatafeedSubscriptionQuery,
    headers: ActionCreatespotdatafeedsubscriptionModel.GET_CreateSpotDatafeedSubscriptionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a data feed for Spot Instances, enabling you to view Spot Instance usage logs. You can create one data feed per Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-data-feeds.html">Spot Instance data feed</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
      operationId: 'GET_CreateSpotDatafeedSubscription',
    },
  })
  .post('/#Action=CreateSpotDatafeedSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatespotdatafeedsubscriptionModel.POST_CreateSpotDatafeedSubscriptionQuery,
    headers: ActionCreatespotdatafeedsubscriptionModel.POST_CreateSpotDatafeedSubscriptionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Creates a data feed for Spot Instances, enabling you to view Spot Instance usage logs. You can create one data feed per Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-data-feeds.html">Spot Instance data feed</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
      operationId: 'POST_CreateSpotDatafeedSubscription',
    },
  })
