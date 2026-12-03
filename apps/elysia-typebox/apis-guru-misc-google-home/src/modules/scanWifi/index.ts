import { Elysia, t } from 'elysia'
import { ScanWifiModel } from './model'

export const scanWifi = new Elysia().post('/scan_wifi', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Wifi'],
    summary: 'Scan for Networks',
    description:
      'This initiates scanning for Wi-Fi networks.\n\nThe results can be obtained with `/setup/scan_results` after triggering the scan with this request.',
    operationId: 'ScanforNetworks',
  },
})
