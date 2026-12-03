import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesFieldSchema,
  TypesExpandWildcardSchema,
  TypesLevelSchema,
  TypesCommonStatsFlagSchema,
  IndicesStats200Response,
} from '../components'

export const statsHandler = new Hono()
  .get(
    '/_stats',
    describeRoute({
      tags: ['indices'],
      summary: 'Get index statistics',
      description:
        "For data streams, the API retrieves statistics for the stream's backing indices.\n\nBy default, the returned statistics are index-level with `primaries` and `total` aggregations.\n`primaries` are the values for only the primary shards.\n`total` are the accumulated values for both primary and replica shards.\n\nTo get shard-level statistics, set the `level` parameter to `shards`.\n\nNOTE: When moving to another node, the shard-level statistics for a shard are cleared.\nAlthough the shard is no longer part of the node, that node retains any node-level statistics to which the shard contributed.\n\n## Required authorization\n\n* Index privileges: `monitor`\n",
      operationId: 'indices-stats',
      responses: { '200': IndicesStats200Response },
    }),
    validator(
      'query',
      z.object({
        completion_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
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
        fielddata_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        forbid_closed_indices: z.stringbool().default(true).exactOptional(),
        groups: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        include_auto_calibration: z.stringbool().default(false).exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        level: TypesLevelSchema.default('indices').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_stats/:metric',
    describeRoute({
      tags: ['indices'],
      summary: 'Get index statistics',
      description:
        "For data streams, the API retrieves statistics for the stream's backing indices.\n\nBy default, the returned statistics are index-level with `primaries` and `total` aggregations.\n`primaries` are the values for only the primary shards.\n`total` are the accumulated values for both primary and replica shards.\n\nTo get shard-level statistics, set the `level` parameter to `shards`.\n\nNOTE: When moving to another node, the shard-level statistics for a shard are cleared.\nAlthough the shard is no longer part of the node, that node retains any node-level statistics to which the shard contributed.\n\n## Required authorization\n\n* Index privileges: `monitor`\n",
      operationId: 'indices-stats-1',
      responses: { '200': IndicesStats200Response },
    }),
    validator(
      'param',
      z.object({
        metric: z.union([
          TypesCommonStatsFlagSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesCommonStatsFlagSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        completion_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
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
        fielddata_fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        forbid_closed_indices: z.stringbool().default(true).exactOptional(),
        groups: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        include_auto_calibration: z.stringbool().default(false).exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        level: TypesLevelSchema.default('indices').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
