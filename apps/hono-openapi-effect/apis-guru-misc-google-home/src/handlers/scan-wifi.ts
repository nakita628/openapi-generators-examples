import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const scanWifiHandler = new Hono().post(
  '/scan_wifi',
  describeRoute({
    deprecated: false,
    description:
      'This initiates scanning for Wi-Fi networks.\n\nThe results can be obtained with `/setup/scan_results` after triggering the scan with this request.',
    operationId: 'ScanforNetworks',
    responses: {
      '200': {
        content: {
          'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
        description: '',
        headers: {},
      },
    },
    summary: 'Scan for Networks',
    tags: ['Wifi'],
  }),
  (c) => { throw new Error('Not implemented') },
)
