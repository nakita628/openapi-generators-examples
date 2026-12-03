import { Elysia } from 'elysia'
import { Example114Schema } from '../../components/schemas'
import { ScanResultsModel } from './model'

export const scanResults = new Elysia()
  .model({ Example114: Example114Schema })
  .get('/scan_results', () => { throw new Error('Not implemented') }, {
    response: { 200: ScanResultsModel.GetWiFiScanResultsResponse200 },
    detail: {
      tags: ['Wifi'],
      summary: 'Get Wi-Fi Scan Results',
      description:
        'This gets a list of all nearby Wi-Fi access points.\n\nThe list only has the connected AP by default. Once a scan is triggered by `/setup/scan_wifi`, the whole list is cached for ~3 minutes. Then it will revert to returning only the connected AP again.',
      operationId: 'GetWi-FiScanResults',
    },
  })
