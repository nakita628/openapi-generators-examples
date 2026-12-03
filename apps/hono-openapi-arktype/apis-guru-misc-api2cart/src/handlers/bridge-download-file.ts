import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const bridgeDownloadFileHandler = new Hono().get(
  '/bridge.download.file',
  describeRoute({
    description: 'Download bridge for store',
    operationId: 'BridgeDownload',
    responses: {
      '200': {
        content: { 'application/zip': { schema: resolver(type('File')) } },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['cart'],
  }),
  validator(
    'query',
    type({
      'whitelabel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
