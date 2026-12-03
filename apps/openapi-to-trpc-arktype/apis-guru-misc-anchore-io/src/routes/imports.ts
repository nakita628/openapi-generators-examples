import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
  getImportsImages: t.procedure.output(ImageImportsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postImportsImages: t.procedure.output(ImageImportOperationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getImportsImagesOperationId: t.procedure
    .input(type({ operation_id: 'string' }))
    .output(ImageImportOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImportsImagesOperationId: t.procedure
    .input(type({ operation_id: 'string' }))
    .output(ImageImportOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdDockerfile: t.procedure
    .input(type({ operation_id: 'string' }))
    .output(ImportContentDigestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdDockerfile: t.procedure
    .input(type({ operation_id: 'string' }))
    .output(ImageImportContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdImageConfig: t.procedure
    .input(type({ operation_id: 'string' }))
    .output(ImportContentDigestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdImageConfig: t.procedure
    .input(type({ operation_id: 'string', body: type({}) }))
    .output(ImageImportContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdManifest: t.procedure
    .input(type({ operation_id: 'string' }))
    .output(ImportContentDigestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdManifest: t.procedure
    .input(type({ operation_id: 'string', body: type({}) }))
    .output(ImageImportContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdPackages: t.procedure
    .input(type({ operation_id: 'string' }))
    .output(ImportContentDigestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdPackages: t.procedure
    .input(
      type({
        operation_id: 'string',
        'artifactRelationships?': type(ImportPackageRelationshipSchema).array(),
        artifacts: type(ImportPackageSchema).array(),
        'descriptor?': ImportDescriptorSchema,
        distro: ImportDistributionSchema,
        'schema?': ImportSchemaSchema,
        source: ImportSourceSchema,
      }),
    )
    .output(ImageImportContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsImagesOperationIdParentManifest: t.procedure
    .input(type({ operation_id: 'string' }))
    .output(ImportContentDigestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImportsImagesOperationIdParentManifest: t.procedure
    .input(type({ operation_id: 'string', body: type({}) }))
    .output(ImageImportContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
