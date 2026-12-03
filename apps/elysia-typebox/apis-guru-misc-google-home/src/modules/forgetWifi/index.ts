import { Elysia, t } from 'elysia'
import { ForgetWiFiNetworkRequestSchema } from '../../components/schemas'
import { ForgetWifiModel } from './model'

export const forgetWifi = new Elysia()
  .model({ ForgetWiFiNetworkRequest: ForgetWiFiNetworkRequestSchema })
  .post('/forget_wifi', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ForgetWiFiNetworkRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Wifi'],
      summary: 'Forget Wi-Fi Network',
      description:
        'This is to forget a saved network by `wpa_id`. Get the `wpa_id` from /setup/configured_networks',
      operationId: 'ForgetWi-FiNetwork',
    },
  })
