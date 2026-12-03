import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesNodeIdSchema,
  TypesExpandWildcardSchema,
  SearchableSnapshotsTypesStatsLevelSchema,
  SearchableSnapshotsCacheStats200Response,
  SearchableSnapshotsClearCache200Response,
  SearchableSnapshotsStats200Response,
} from '../components'

export const searchableSnapshotsHandler = new Hono()
  .get(
    '/_searchable_snapshots/cache/stats',
    describeRoute({
      tags: ['searchable_snapshots'],
      summary: 'Get cache statistics',
      description:
        'Get statistics about the shared cache for partially mounted indices.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      externalDocs: {
        description: 'More about searchable snapshots',
        url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore/searchable-snapshots',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/searchable-snapshots-api-cache-stats.html',
      },
      operationId: 'searchable-snapshots-cache-stats',
      responses: { '200': SearchableSnapshotsCacheStats200Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_searchable_snapshots/:node_id/cache/stats',
    describeRoute({
      tags: ['searchable_snapshots'],
      summary: 'Get cache statistics',
      description:
        'Get statistics about the shared cache for partially mounted indices.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      externalDocs: {
        description: 'More about searchable snapshots',
        url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore/searchable-snapshots',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/searchable-snapshots-api-cache-stats.html',
      },
      operationId: 'searchable-snapshots-cache-stats-1',
      responses: { '200': SearchableSnapshotsCacheStats200Response },
    }),
    validator(
      'param',
      z.object({
        node_id: z.union([
          TypesNodeIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNodeIdSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_searchable_snapshots/cache/clear',
    describeRoute({
      tags: ['searchable_snapshots'],
      summary: 'Clear the searchable snapshots shared cache',
      description:
        'Clear indices and data streams from the shared cache for partially mounted indices.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage`\n',
      externalDocs: {
        description: 'More about searchable snapshots',
        url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore/searchable-snapshots',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/searchable-snapshots-api-clear-cache.html',
      },
      operationId: 'searchable-snapshots-clear-cache',
      responses: { '200': SearchableSnapshotsClearCache200Response },
    }),
    validator(
      'query',
      z.object({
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
        allow_no_indices: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_searchable_snapshots/stats',
    describeRoute({
      tags: ['searchable_snapshots'],
      summary: 'Get searchable snapshot statistics',
      description:
        '\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage`\n',
      operationId: 'searchable-snapshots-stats',
      responses: { '200': SearchableSnapshotsStats200Response },
    }),
    validator(
      'query',
      z.object({
        level: SearchableSnapshotsTypesStatsLevelSchema.default('indices').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
