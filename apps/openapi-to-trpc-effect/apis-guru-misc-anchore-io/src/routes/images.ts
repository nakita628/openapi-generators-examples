import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AnchoreImageListSchema,
  ContentFilesResponseSchema,
  ContentJAVAPackageResponseSchema,
  ContentMalwareResponseSchema,
  ContentPackageResponseSchema,
  DeleteImageResponseListSchema,
  DeleteImageResponseSchema,
  FileContentSearchListSchema,
  ImageSourceSchema,
  MetadataResponseSchema,
  PolicyEvaluationListSchema,
  RetrievedFileListSchema,
  SecretSearchListSchema,
  VulnerabilityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const imagesRouter = t.router({
  getImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          history: Schema.optionalKey(Schema.Boolean),
          fulltag: Schema.optionalKey(Schema.String),
          image_status: Schema.Literals(['all', 'active', 'deleting']).pipe(
            Schema.withDecodingDefault(Effect.succeed('active')),
          ),
          analysis_status: Schema.optionalKey(
            Schema.Literals(['not_analyzed', 'analyzed', 'analyzing', 'analysis_failed']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnchoreImageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(Schema.Boolean),
          autosubscribe: Schema.optionalKey(Schema.Boolean),
          annotations: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Annotations to be associated with the added image in key/value form',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Optional override of the image creation time, only honored when both tag and digest are also supplied  e.g. 2018-10-17T18:14:00Z. Deprecated in favor of the 'source' field",
            }),
          ),
          digest: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A digest string for an image, maybe a pull string or just a digest. e.g. nginx@sha256:123 or sha256:abc123. If a pull string, it must have same regisry/repo as the tag field. Deprecated in favor of the 'source' field",
            }),
          ),
          dockerfile: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9+\/=]+$/)).annotate({
              description:
                "Base64 encoded content of the dockerfile for the image, if available. Deprecated in favor of the 'source' field.",
            }),
          ),
          image_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. The type of image this is adding, defaults to "docker". This can be ommitted until multiple image types are supported.',
            }),
          ),
          source: Schema.optionalKey(ImageSourceSchema),
          tag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Full pullable tag reference for image. e.g. docker.io/nginx:latest. Deprecated in favor of the 'source' field",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnchoreImageListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageDigests: Schema.Array(Schema.String),
          force: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteImageResponseListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AnchoreImageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImagesByIdImageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ imageId: Schema.String, force: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteImageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageId: Schema.String,
          policyId: Schema.optionalKey(Schema.String),
          tag: Schema.String,
          detail: Schema.optionalKey(Schema.Boolean),
          history: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicyEvaluationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdContentFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContentFilesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdContentJava: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContentJAVAPackageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdContentCtype: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ imageId: Schema.String, ctype: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ContentPackageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdVuln: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Literals(['all', 'os', 'non-os']))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesByIdImageIdVulnVtype: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ imageId: Schema.String, vtype: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(VulnerabilityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageDigest: Schema.String })))
    .output(Schema.toStandardSchemaV1(AnchoreImageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImagesImageDigest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ imageDigest: Schema.String, force: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteImageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestArtifactsFileContentSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageDigest: Schema.String })))
    .output(Schema.toStandardSchemaV1(FileContentSearchListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestArtifactsRetrievedFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageDigest: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrievedFileListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestArtifactsSecretSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageDigest: Schema.String })))
    .output(Schema.toStandardSchemaV1(SecretSearchListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageDigest: Schema.String,
          policyId: Schema.optionalKey(Schema.String),
          tag: Schema.String,
          detail: Schema.optionalKey(Schema.Boolean),
          history: Schema.optionalKey(Schema.Boolean),
          interactive: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicyEvaluationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageDigest: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestContentFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageDigest: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContentFilesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestContentJava: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageDigest: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContentJAVAPackageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestContentMalware: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageDigest: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContentMalwareResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestContentCtype: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ imageDigest: Schema.String, ctype: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentPackageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageDigest: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestMetadataMtype: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ imageDigest: Schema.String, mtype: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestSbomsNative: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageDigest: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestVuln: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageDigest: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Literals(['all', 'os', 'non-os']))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesImageDigestVulnVtype: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageDigest: Schema.String,
          vtype: Schema.String,
          force_refresh: Schema.optionalKey(Schema.Boolean),
          vendor_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VulnerabilityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
