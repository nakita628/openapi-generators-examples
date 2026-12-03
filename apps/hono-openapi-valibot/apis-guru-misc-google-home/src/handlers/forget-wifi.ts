import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ForgetWiFiNetworkRequestSchema } from '../components'

export const forgetWifiHandler = new Hono().post(
  '/forget_wifi',
  describeRoute({
    deprecated: false,
    description:
      'This is to forget a saved network by `wpa_id`. Get the `wpa_id` from /setup/configured_networks',
    operationId: 'ForgetWi-FiNetwork',
    responses: {
      '200': {
        content: { 'text/plain': { schema: resolver(v.object({})) } },
        description: '',
        headers: {},
      },
    },
    summary: 'Forget Wi-Fi Network',
    tags: ['Wifi'],
  }),
  validator('json', ForgetWiFiNetworkRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
