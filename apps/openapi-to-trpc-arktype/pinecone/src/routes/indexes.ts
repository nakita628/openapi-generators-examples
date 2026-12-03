import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BackupListSchema,
  BackupModelSchema,
  CreateIndexForModelRequestSchema,
  CreateIndexRequestSchema,
  DeletionProtectionSchema,
  IndexListSchema,
  IndexModelSchema,
  IndexTagsSchema,
} from '../components'

const t = initTRPC.create()

export const indexesRouter = t.router({
  getIndexes: t.procedure.output(IndexListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIndexes: t.procedure
    .input(CreateIndexRequestSchema)
    .output(IndexModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexName: t.procedure
    .input(type({ index_name: 'string' }))
    .output(IndexModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexName: t.procedure.input(type({ index_name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIndexesIndexName: t.procedure
    .input(
      type({
        index_name: 'string',
        'spec?': type({
          pod: type({
            'replicas?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
            ).describe(
              'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change.',
            ),
            'pod_type?': type('string').describe(
              'The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`.',
            ),
          }),
        }),
        'deletion_protection?': DeletionProtectionSchema,
        'tags?': IndexTagsSchema,
        'embed?': type({
          'model?': type('string').describe(
            'The name of the embedding model to use with the index. The index dimension and model dimension must match, and the index similarity metric must be supported by the model. The index embedding model cannot be changed once set.',
          ),
          'field_map?': type({}).describe(
            'Identifies the name of the text field from your document model that will be embedded.',
          ),
          'read_parameters?': type({}).describe('The read parameters for the embedding model.'),
          'write_parameters?': type({}).describe('The write parameters for the embedding model.'),
        }).describe(
          'Configure the integrated inference embedding settings for this index.\n\nYou can convert an existing index to an integrated index by specifying the embedding model and field_map. The index vector type and dimension must match the model vector type and dimension, and the index similarity metric must be supported by the model. Refer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models and model details.\n\nYou can later change the embedding configuration to update the field map, read parameters, or write parameters. Once set, the model cannot be changed.',
        ),
      }),
    )
    .output(IndexModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexNameBackups: t.procedure
    .input(
      type({
        index_name: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'paginationToken?': 'string',
      }),
    )
    .output(BackupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexNameBackups: t.procedure
    .input(
      type({
        index_name: 'string',
        'name?': type('string').describe('The name of the backup.'),
        'description?': type('string').describe('A description of the backup.'),
      }),
    )
    .output(BackupModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesCreateForModel: t.procedure
    .input(CreateIndexForModelRequestSchema)
    .output(IndexModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
