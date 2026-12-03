import { Elysia } from 'elysia'
import { Example113Schema } from '../../components/schemas'
import { ConfiguredNetworksModel } from './model'

export const configuredNetworks = new Elysia()
  .model({ Example113: Example113Schema })
  .get('/configured_networks', () => { throw new Error('Not implemented') }, {
    response: { 200: ConfiguredNetworksModel.GetSavedNetworksResponse200 },
    detail: {
      tags: ['Wifi'],
      summary: 'Get Saved Networks',
      description:
        'This gets a list of all saved Wi-Fi networks.\n\nEach network has `ssid`, `wpa_auth`, `wpa_cipher` and `wpa_id`.  \n`wpa_id` is an incrementing number used to identify a saved network.  \n#TODO: Add values for `wpa_auth` and `wpa_cipher`.',
      operationId: 'GetSavedNetworks',
    },
  })
