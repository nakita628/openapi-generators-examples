import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { ClusterRemoteInfo200Response } from '../components'

export const remoteHandler = new Hono().get(
  '/_remote/info',
  describeRoute({
    operationId: 'cluster.remote_info.0',
    description: 'Returns the information about configured remote clusters.',
    externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/remote-info/' },
    responses: { '200': ClusterRemoteInfo200Response },
  }),
  validator(
    'query',
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
