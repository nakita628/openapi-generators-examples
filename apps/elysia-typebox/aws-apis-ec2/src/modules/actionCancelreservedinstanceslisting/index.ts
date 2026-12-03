import { Elysia, t } from 'elysia'
import { ActionCancelreservedinstanceslistingModel } from './model'

export const actionCancelreservedinstanceslisting = new Elysia()
  .get('/#Action=CancelReservedInstancesListing', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelreservedinstanceslistingModel.GET_CancelReservedInstancesListingQuery,
    headers: ActionCancelreservedinstanceslistingModel.GET_CancelReservedInstancesListingHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Cancels the specified Reserved Instance listing in the Reserved Instance Marketplace.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-market-general.html">Reserved Instance Marketplace</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_CancelReservedInstancesListing',
    },
  })
  .post('/#Action=CancelReservedInstancesListing', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelreservedinstanceslistingModel.POST_CancelReservedInstancesListingQuery,
    headers: ActionCancelreservedinstanceslistingModel.POST_CancelReservedInstancesListingHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Cancels the specified Reserved Instance listing in the Reserved Instance Marketplace.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-market-general.html">Reserved Instance Marketplace</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_CancelReservedInstancesListing',
    },
  })
