import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ImageImportContentResponseSchema,
  ImageImportOperationSchema,
  ImageImportsSchema,
  ImportContentDigestListSchema,
  ImportDescriptorSchema,
  ImportDistributionSchema,
  ImportPackageRelationshipSchema,
  ImportPackageSchema,
  ImportSchemaSchema,
  ImportSourceSchema,
} from '../components'

const t = initTRPC.create()

export const importsRouter = t.router({
  getImportsImages: t.procedure.output(Schema.toStandardSchemaV1(ImageImportsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postImportsImages: t.procedure
    .output(Schema.toStandardSchemaV1(ImageImportOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ImageImportOperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImportsImagesOperationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ImageImportOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdDockerfile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ImportContentDigestListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdDockerfile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ImageImportContentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdImageConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ImportContentDigestListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdImageConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ operation_id: Schema.String, body: Schema.Struct({}) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageImportContentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdManifest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ImportContentDigestListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdManifest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ operation_id: Schema.String, body: Schema.Struct({}) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageImportContentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdPackages: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ImportContentDigestListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdPackages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          operation_id: Schema.String,
          artifactRelationships: Schema.optionalKey(Schema.Array(ImportPackageRelationshipSchema)),
          artifacts: Schema.Array(ImportPackageSchema),
          descriptor: Schema.optionalKey(ImportDescriptorSchema),
          distro: ImportDistributionSchema,
          schema: Schema.optionalKey(ImportSchemaSchema),
          source: ImportSourceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageImportContentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdParentManifest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ operation_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ImportContentDigestListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdParentManifest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ operation_id: Schema.String, body: Schema.Struct({}) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageImportContentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
