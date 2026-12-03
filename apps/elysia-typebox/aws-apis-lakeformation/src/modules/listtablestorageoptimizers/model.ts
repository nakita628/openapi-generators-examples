import { t, type UnwrapSchema } from 'elysia'

export const ListtablestorageoptimizersModel = {
  ListTableStorageOptimizersQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListTableStorageOptimizersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTableStorageOptimizersBody: t.Object({
    CatalogId: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'The Catalog ID of the table.' }),
    ),
    DatabaseName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'Name of the database where the table is present.',
    }),
    TableName: t.String({ minLength: 1, maxLength: 255, description: 'Name of the table.' }),
    StorageOptimizerType: t.Optional(
      t.UnionEnum(['COMPACTION', 'GARBAGE_COLLECTION', 'ALL'], {
        description:
          'The specific type of storage optimizers to list. The supported value is <code>compaction</code>.',
        default: undefined,
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'The number of storage optimizers to return on each call.',
      }),
    ),
    NextToken: t.Optional(
      t.String({ description: 'A continuation token, if this is a continuation call.' }),
    ),
  }),
} as const

export type ListtablestorageoptimizersModel = {
  [k in keyof typeof ListtablestorageoptimizersModel]: UnwrapSchema<
    (typeof ListtablestorageoptimizersModel)[k]
  >
}
