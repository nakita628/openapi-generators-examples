import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: z
        .union([
          TypesExpandWildcardSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesExpandWildcardSchema),
          ),
        ])
        .default('open')
        .exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      include_auto_calibration: z.stringbool().default(false).exactOptional(),
      vector_formats: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
