import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesIndexNameSchema,
  TypesFieldSchema,
  TypesExpandWildcardSchema,
  IndicesClearCache200Response,
} from '../components'

export const cacheHandler = new Hono().post(
  '/_cache/clear',
  describeRoute({
    tags: ['indices'],
    summary: 'Clear the cache',
    description:
      "Clear the cache of one or more indices.\nFor data streams, the API clears the caches of the stream's backing indices.\n\nBy default, the clear cache API clears all caches.\nTo clear only specific caches, use the `fielddata`, `query`, or `request` parameters.\nTo clear the cache only of specific fields, use the `fields` parameter.\n\n## Required authorization\n\n* Index privileges: `manage`\n",
    operationId: 'indices-clear-cache',
    responses: { '200': IndicesClearCache200Response },
  }),
  validator(
    'query',
    z.object({
      index: z
        .union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ])
        .exactOptional(),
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
      fielddata: z.stringbool().exactOptional(),
      fields: z
        .union([
          TypesFieldSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesFieldSchema),
          ),
        ])
        .exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      query: z.stringbool().exactOptional(),
      request: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
