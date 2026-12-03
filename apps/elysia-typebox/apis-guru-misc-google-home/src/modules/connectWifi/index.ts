import { Elysia, t } from 'elysia'
import { ConnecttoWiFiNetworkRequestSchema } from '../../components/schemas'
import { ConnectWifiModel } from './model'

export const connectWifi = new Elysia()
  .model({ ConnecttoWiFiNetworkRequest: ConnecttoWiFiNetworkRequestSchema })
  .post('/connect_wifi', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnecttoWiFiNetworkRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Wifi'],
      summary: 'Connect to Wi-Fi Network',
      description:
        '**Note:** Not sure how the password is encrypted. Might be using the public certificate from /setup/eureka_info. So this cannot be used as of now. If someone figures it out, please [create a new issue here](https://github.com/rithvikvibhu/GHLocalApi/issues/new).',
      operationId: 'ConnecttoWi-FiNetwork',
    },
  })
