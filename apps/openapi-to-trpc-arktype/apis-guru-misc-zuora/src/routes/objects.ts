import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CustomObjectBulkJobErrorResponseCollectionSchema,
  CustomObjectBulkJobRequestSchema,
  CustomObjectBulkJobResponseCollectionSchema,
  CustomObjectBulkJobResponseSchema,
  CustomObjectDefinitionSchema,
  CustomObjectRecordBatchActionSchema,
  CustomObjectRecordWithAllFieldsSchema,
  CustomObjectRecordWithOnlyCustomFieldsSchema,
  CustomObjectRecordsBatchUpdatePartialSuccessResponseSchema,
  GETAllCustomObjectDefinitionsInNamespaceResponseSchema,
  MigrationUpdateCustomObjectDefinitionsRequestSchema,
  MigrationUpdateCustomObjectDefinitionsResponseSchema,
  PostCustomObjectDefinitionsRequestSchema,
  PostCustomObjectRecordsResponseSchema,
  QueryCustomObjectRecordsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const objectsRouter = t.router({
  postObjectsBatchDefaultObject: t.procedure
    .input(type({ object: 'string', action: CustomObjectRecordBatchActionSchema }))
    .output(CustomObjectRecordsBatchUpdatePartialSuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsDefinitionsDefault: t.procedure
    .input(type({ 'select?': "'type'" }))
    .output(GETAllCustomObjectDefinitionsInNamespaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsDefinitionsDefault: t.procedure
    .input(PostCustomObjectDefinitionsRequestSchema)
    .output(GETAllCustomObjectDefinitionsInNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsDefinitionsDefaultObject: t.procedure
    .input(type({ object: 'string' }))
    .output(CustomObjectDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteObjectsDefinitionsDefaultObject: t.procedure
    .input(type({ object: 'string' }))
    .output(type('string.url').describe('The URI of the deleted custom object definition'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsJobs: t.procedure
    .input(type({ 'pageSize?': 'number.integer', 'cursor?': 'string' }))
    .output(CustomObjectBulkJobResponseCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsJobs: t.procedure
    .input(CustomObjectBulkJobRequestSchema)
    .output(CustomObjectBulkJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsJobsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(CustomObjectBulkJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsJobsIdErrors: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(CustomObjectBulkJobErrorResponseCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsJobsIdFiles: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postObjectsMigrations: t.procedure
    .input(MigrationUpdateCustomObjectDefinitionsRequestSchema)
    .output(MigrationUpdateCustomObjectDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsRecordsDefaultObject: t.procedure
    .input(
      type({
        object: 'string',
        'q?': 'string',
        'ids?': 'string',
        'pageSize?': 'number.integer',
        'cursor?': 'string',
      }),
    )
    .output(QueryCustomObjectRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsRecordsDefaultObject: t.procedure
    .input(
      type({
        object: 'string',
        'allowPartialSuccess?': type('boolean').describe(
          'Indicates whether the records that pass the schema validation should be created when not all records in the request pass the schema validation.',
        ),
        records: type(CustomObjectRecordWithOnlyCustomFieldsSchema)
          .array()
          .describe('A list of custom object records to be created'),
      }),
    )
    .output(PostCustomObjectRecordsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsRecordsDefaultObjectId: t.procedure
    .input(type({ object: 'string', id: 'string.uuid' }))
    .output(CustomObjectRecordWithAllFieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putObjectsRecordsDefaultObjectId: t.procedure
    .input(
      type({
        object: 'string',
        id: 'string.uuid',
        body: CustomObjectRecordWithOnlyCustomFieldsSchema,
      }),
    )
    .output(CustomObjectRecordWithAllFieldsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteObjectsRecordsDefaultObjectId: t.procedure
    .input(type({ object: 'string', id: 'string.uuid' }))
    .output(type('string.url').describe('The URI of the deleted custom object record.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchObjectsRecordsDefaultObjectId: t.procedure
    .input(
      type({
        object: 'string',
        id: 'string.uuid',
        body: CustomObjectRecordWithOnlyCustomFieldsSchema,
      }),
    )
    .output(CustomObjectRecordWithAllFieldsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
