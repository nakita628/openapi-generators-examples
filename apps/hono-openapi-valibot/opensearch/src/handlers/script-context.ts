import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
