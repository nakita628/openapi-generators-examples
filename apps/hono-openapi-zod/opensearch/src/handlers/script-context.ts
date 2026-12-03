import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { GetScriptContext200Response } from '../components'

export const scriptContextHandler = new Hono().get(
  '/_script_context',
  describeRoute({
    operationId: 'get_script_context.0',
    description: 'Returns all script contexts.',
    externalDocs: {
      url: 'https://opensearch.org/docs/latest/api-reference/script-apis/get-script-contexts/',
    },
    responses: { '200': GetScriptContext200Response },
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
