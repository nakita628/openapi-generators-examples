import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand_wildcards?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          TypesExpandWildcardSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(TypesExpandWildcardSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ignore_unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_auto_calibration?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'vector_formats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
