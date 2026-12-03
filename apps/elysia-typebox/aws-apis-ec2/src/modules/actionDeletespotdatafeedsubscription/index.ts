import { Elysia, t } from 'elysia'
import { ActionDeletespotdatafeedsubscriptionModel } from './model'

export const actionDeletespotdatafeedsubscription = new Elysia()
  .get('/#Action=DeleteSpotDatafeedSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletespotdatafeedsubscriptionModel.GET_DeleteSpotDatafeedSubscriptionQuery,
    headers: ActionDeletespotdatafeedsubscriptionModel.GET_DeleteSpotDatafeedSubscriptionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the data feed for Spot Instances.',
      operationId: 'GET_DeleteSpotDatafeedSubscription',
    },
  })
  .post('/#Action=DeleteSpotDatafeedSubscription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletespotdatafeedsubscriptionModel.POST_DeleteSpotDatafeedSubscriptionQuery,
    headers: ActionDeletespotdatafeedsubscriptionModel.POST_DeleteSpotDatafeedSubscriptionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the data feed for Spot Instances.',
      operationId: 'POST_DeleteSpotDatafeedSubscription',
    },
  })
