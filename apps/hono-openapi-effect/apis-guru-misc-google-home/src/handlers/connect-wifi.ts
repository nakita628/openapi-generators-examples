import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ConnecttoWiFiNetworkRequestSchema } from '../components'

export const connectWifiHandler = new Hono().post(
  '/connect_wifi',
  describeRoute({
    deprecated: false,
    description:
      '**Note:** Not sure how the password is encrypted. Might be using the public certificate from /setup/eureka_info. So this cannot be used as of now. If someone figures it out, please [create a new issue here](https://github.com/rithvikvibhu/GHLocalApi/issues/new).',
    operationId: 'ConnecttoWi-FiNetwork',
    responses: { '200': { description: '', headers: {} } },
    summary: 'Connect to Wi-Fi Network',
    tags: ['Wifi'],
  }),
  validator('json', Schema.toStandardSchemaV1(ConnecttoWiFiNetworkRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
