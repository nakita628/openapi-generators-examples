import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { TypesExpandWildcardSchema, IndicesRecovery200Response } from '../components'

export const recoveryHandler = new Hono().get(
  '/_recovery',
  describeRoute({
    tags: ['indices'],
    summary: 'Get index recovery information',
    description:
      "Get information about ongoing and completed shard recoveries for one or more indices.\nFor data streams, the API returns information for the stream's backing indices.\n\nAll recoveries, whether ongoing or complete, are kept in the cluster state and may be reported on at any time.\n\nShard recovery is the process of initializing a shard copy, such as restoring a primary shard from a snapshot or creating a replica shard from a primary shard.\nWhen a shard recovery completes, the recovered shard is available for search and indexing.\n\nRecovery automatically occurs during the following processes:\n\n* When creating an index for the first time.\n* When a node rejoins the cluster and starts up any missing primary shard copies using the data that it holds in its data path.\n* Creation of new replica shard copies from the primary.\n* Relocation of a shard copy to a different node in the same cluster.\n* A snapshot restore operation.\n* A clone, shrink, or split operation.\n\nYou can determine the cause of a shard recovery using the recovery or cat recovery APIs.\n\nThe index recovery API reports information about completed recoveries only for shard copies that currently exist in the cluster.\nIt only reports the last recovery for each shard copy and does not report historical information about earlier recoveries, nor does it report information about the recoveries of shard copies that no longer exist.\nThis means that if a shard copy completes a recovery and then Elasticsearch relocates it onto a different node then the information about the original recovery will not be shown in the recovery API.\n\n## Required authorization\n\n* Index privileges: `monitor`\n",
    operationId: 'indices-recovery',
    responses: { '200': IndicesRecovery200Response },
  }),
  validator(
    'query',
    z.object({
      active_only: z.stringbool().default(false).exactOptional(),
      detailed: z.stringbool().default(false).exactOptional(),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
