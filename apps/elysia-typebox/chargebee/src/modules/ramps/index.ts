import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  RampSchema,
} from '../../components/schemas'
import { RampsModel } from './model'

export const ramps = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    Ramp: RampSchema,
  })
  .get('/ramps/:ramp-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RampsModel.retrieve_a_rampParams,
    headers: RampsModel.retrieve_a_rampHeaders,
    response: {
      200: RampsModel.retrieve_a_rampResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['ramps'],
      summary: 'Retrieve a subscription ramp',
      description: 'Retrieves a specific subscription ramp.\n',
      operationId: 'retrieve_a_ramp',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/ramps', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RampsModel.list_rampsQuery,
    headers: RampsModel.list_rampsHeaders,
    response: {
      200: RampsModel.list_rampsResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['ramps'],
      summary: 'List subscription ramps',
      description:
        'Lists the subscription ramps that match the criteria provided in the filter parameters.  \n**Note**\nBy default, the ramps are returned [sorted](/docs/api/ramps/list-ramps) in descending order (latest first) by [updated_at](/docs/api/ramps/ramp-object#updated_at).\n',
      operationId: 'list_ramps',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/ramps/:ramp-id/update', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RampsModel.update_a_subscription_rampParams,
    headers: RampsModel.update_a_subscription_rampHeaders,
    body: RampsModel.update_a_subscription_rampBody,
    response: {
      200: RampsModel.update_a_subscription_rampResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['ramps'],
      summary: 'Update a subscription ramp',
      description:
        "Updates an existing subscription ramp by replacing its current attribute values with the new parameters provided. When using this API to modify a ramp, make sure to include all the ramp's attributes as you would do during creation of the ramp with the necessary values updated.\n**Example: step-by-step flow**\nThe following steps explains how to update effective_from value of an existing ramp.\n\n**Step 1: Retrieve current ramp values**\n\n1. Send a request to retrieve the current values of all parameters for the subscription ramp using [Retrieve a subscription ramp](/docs/api/ramps/retrieve-a-ramp) API.\n2. Review the response to get the current values of the ramp's attributes. Note down all the parameters and their values.\n\n**Step 2: Update ramp with new values**\n\n1. Prepare the request to update the ramp.\n   * Update the effective_from value in the noted down attributes of ramp from the previous step.\n   * Ensure all parameters, even those not being changed, are included in the request.\n2. Send the prepared request to [Update subscription ramp](/docs/api/ramps/update-a-subscription-ramp) API.\n   * Verify the response object to ensure a successful subscription ramp update. If it returns an error, repeat step 1 again.\n\n**Note**\n\n* **Ramp status** : You cannot update a ramp in `succeeded` or `failed` [status](/docs/api/ramps/ramp-object#status).\n* **Advance invoice** : You cannot update ramps for subscriptions that have an [advance invoice schedule](/docs/api/advance_invoice_schedules).\n",
      operationId: 'update_a_subscription_ramp',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/ramps/:ramp-id/delete', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RampsModel.delete_a_rampParams,
    headers: RampsModel.delete_a_rampHeaders,
    response: {
      200: RampsModel.delete_a_rampResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['ramps'],
      summary: 'Delete a subscription ramp',
      description:
        'Deletes the specified subscription ramp. However, Chargebee only allows deleting a ramp if it does not conflict with future ramps on the subscription. The following checks are performed to ensure compatibility:  \n\n|               Condition                |                                                           Restriction                                                           |\n|----------------------------------------|---------------------------------------------------------------------------------------------------------------------------------|\n| The ramp contains `items_to_add[]`     | The ramp cannot be deleted if any of the items in `items_to_add[]` are scheduled to be updated or removed in a subsequent ramp. |\n| The ramp contains `coupons_to_add[]`   | The ramp cannot be deleted if any of the coupons in `coupons_to_add[]` are scheduled to be removed in a subsequent ramp.        |\n| The ramp contains `discounts_to_add[]` | The ramp cannot be deleted if any of the discounts in `discounts_to_add[]` are scheduled to be removed in a subsequent ramp.    |\n\n',
      operationId: 'delete_a_ramp',
      security: [{ BasicAuth: [] }],
    },
  })
