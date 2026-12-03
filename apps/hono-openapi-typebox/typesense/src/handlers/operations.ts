import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SchemaChangeStatusSchema, SuccessStatusSchema } from '../components'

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

export const operationsHandler = new Hono()
  .get(
    '/operations/schema_changes',
    describeRoute({
      tags: ['operations'],
      summary: 'Get the status of in-progress schema change operations',
      description:
        'Returns the status of any ongoing schema change operations. If no schema changes are in progress, returns an empty response.',
      operationId: 'getSchemaChanges',
      responses: {
        '200': {
          description: 'List of schema changes in progress',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SchemaChangeStatusSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/operations/snapshot',
    describeRoute({
      tags: ['operations'],
      summary:
        "Creates a point-in-time snapshot of a Typesense node's state and data in the specified directory.",
      description:
        "Creates a point-in-time snapshot of a Typesense node's state and data in the specified directory. You can then backup the snapshot directory that gets created and later restore it as a data directory, as needed.",
      operationId: 'takeSnapshot',
      responses: {
        '201': {
          description: 'Snapshot is created.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SuccessStatusSchema)) },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ snapshot_path: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/operations/vote',
    describeRoute({
      tags: ['operations'],
      summary:
        'Triggers a follower node to initiate the raft voting process, which triggers leader re-election.',
      description:
        'Triggers a follower node to initiate the raft voting process, which triggers leader re-election. The follower node that you run this operation against will become the new leader, once this command succeeds.',
      operationId: 'vote',
      responses: {
        '200': {
          description: 'Re-election is performed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SuccessStatusSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/operations/cache/clear',
    describeRoute({
      tags: ['operations'],
      summary: 'Clear the cached responses of search requests in the LRU cache.',
      description:
        'Clear the cached responses of search requests that are sent with `use_cache` parameter in the LRU cache.',
      operationId: 'clearCache',
      responses: {
        '200': {
          description: 'Clear cache succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SuccessStatusSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/operations/db/compact',
    describeRoute({
      tags: ['operations'],
      summary: 'Compacting the on-disk database',
      description:
        'Typesense uses RocksDB to store your documents on the disk. If you do frequent writes or updates, you could benefit from running a compaction of the underlying RocksDB database. This could reduce the size of the database and decrease read latency. While the database will not block during this operation, we recommend running it during off-peak hours.',
      operationId: 'compactDb',
      responses: {
        '200': {
          description: 'Compacting the on-disk database succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SuccessStatusSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
