import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
        description: '',
        headers: {},
      },
    },
    summary: 'Forget Wi-Fi Network',
    tags: ['Wifi'],
  }),
  validator('json', Schema.toStandardSchemaV1(ForgetWiFiNetworkRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
