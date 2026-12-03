import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const bridgeDownloadFileHandler = new Hono().get(
  '/bridge.download.file',
  describeRoute({
    description: 'Download bridge for store',
    operationId: 'BridgeDownload',
    responses: {
      '200': {
        content: { 'application/zip': { schema: resolver(v.file()) } },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['cart'],
  }),
  validator(
    'query',
    v.object({
      whitelabel: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
