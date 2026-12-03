import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesExpandWildcardsSchema,
  TypesNodeIdsSchema,
  SearchableSnapshotsTypesStatsLevelSchema,
  SearchableSnapshotsCacheStats200Response,
  SearchableSnapshotsClearCache200Response,
  SearchableSnapshotsStats200Response,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    validator('param', toStandardSchemaV1(Type.Object({ node_id: TypesNodeIdsSchema }))),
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
      toStandardSchemaV1(
        Type.Object({
          expand_wildcards: Type.Optional(
            Type.Intersect([TypesExpandWildcardsSchema], { default: 'open' }),
          ),
          allow_no_indices: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ignore_unavailable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          level: Type.Optional(
            Type.Intersect([SearchableSnapshotsTypesStatsLevelSchema], { default: 'indices' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
