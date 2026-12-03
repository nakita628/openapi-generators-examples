import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const bridgeDownloadFileHandler = new Hono().get(
  '/bridge.download.file',
  describeRoute({
    description: 'Download bridge for store',
    operationId: 'BridgeDownload',
    responses: {
      '200': {
        content: { 'application/zip': { schema: resolver(z.file()) } },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['cart'],
  }),
  validator('query', z.object({ whitelabel: z.stringbool().default(false).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
