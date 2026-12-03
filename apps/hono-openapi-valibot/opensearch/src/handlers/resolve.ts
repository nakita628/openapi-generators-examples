import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CommonExpandWildcardSchema,
  CommonNameSchema,
  IndicesResolveIndex200Response,
} from '../components'

export const resolveHandler = new Hono().get(
  '/_resolve/index/:name',
  describeRoute({
    operationId: 'indices.resolve_index.0',
    description: 'Returns information about any matching indexes, aliases, and data streams.',
    externalDocs: { url: 'https://opensearch.org/docs/latest' },
    responses: { '200': IndicesResolveIndex200Response },
  }),
  validator(
    'param',
    v.object({
      name: v.pipe(
        v.union([
          CommonNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CommonNameSchema),
          ),
        ]),
        v.description(
          'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
        ),
      ),
    }),
  ),
  validator(
    'query',
    v.object({
      expand_wildcards: v.optional(
        v.pipe(
          v.union([
            CommonExpandWildcardSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonExpandWildcardSchema),
            ),
          ]),
          v.description(
            'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          ),
        ),
      ),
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
