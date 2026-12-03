import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { Example114Schema } from '../components'

export const scanResultsHandler = new Hono().get(
  '/scan_results',
  describeRoute({
    deprecated: false,
    description:
      'This gets a list of all nearby Wi-Fi access points.\n\nThe list only has the connected AP by default. Once a scan is triggered by `/setup/scan_wifi`, the whole list is cached for ~3 minutes. Then it will revert to returning only the connected AP again.',
    operationId: 'GetWi-FiScanResults',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: [
              {
                bssid: 'APBSSID1',
                signal_level: -20,
                ssid: 'APSSID1',
                wpa_auth: 7,
                wpa_cipher: 4,
                wpa_id: 0,
              },
            ],
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Example114Schema))),
          },
        },
        description: '',
        headers: {},
      },
    },
    summary: 'Get Wi-Fi Scan Results',
    tags: ['Wifi'],
  }),
  (c) => { throw new Error('Not implemented') },
)
