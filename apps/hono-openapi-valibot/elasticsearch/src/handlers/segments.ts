import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { TypesExpandWildcardSchema, IndicesSegments200Response } from '../components'

export const segmentsHandler = new Hono().get(
  '/_segments',
  describeRoute({
    tags: ['indices'],
    summary: 'Get index segments',
    description:
      "Get low-level information about the Lucene segments in index shards.\nFor data streams, the API returns information about the stream's backing indices.\n\n## Required authorization\n\n* Index privileges: `monitor`\n",
    operationId: 'indices-segments',
    responses: { '200': IndicesSegments200Response },
  }),
  validator(
    'query',
    v.object({
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      expand_wildcards: v.optional(
        v.union([
          TypesExpandWildcardSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesExpandWildcardSchema),
          ),
        ]),
        'open',
      ),
      ignore_unavailable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      include_auto_calibration: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      vector_formats: v.optional(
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
