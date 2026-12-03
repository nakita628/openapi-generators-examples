import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { Example113Schema } from '../components'

export const configuredNetworksHandler = new Hono().get(
  '/configured_networks',
  describeRoute({
    deprecated: false,
    description:
      'This gets a list of all saved Wi-Fi networks.\n\nEach network has `ssid`, `wpa_auth`, `wpa_cipher` and `wpa_id`.  \n`wpa_id` is an incrementing number used to identify a saved network.  \n#TODO: Add values for `wpa_auth` and `wpa_cipher`.',
    operationId: 'GetSavedNetworks',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: [{ ssid: 'Wifi name', wpa_auth: 7, wpa_cipher: 4, wpa_id: 0 }],
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Example113Schema))),
          },
        },
        description: '',
        headers: {},
      },
    },
    summary: 'Get Saved Networks',
    tags: ['Wifi'],
  }),
  (c) => { throw new Error('Not implemented') },
)
