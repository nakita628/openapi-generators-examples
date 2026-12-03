import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      pretty: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      human: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      error_trace: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      source: v.optional(v.string()),
      filter_path: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
