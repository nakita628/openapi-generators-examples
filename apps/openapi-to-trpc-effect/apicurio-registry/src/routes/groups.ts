import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ArtifactIdSchema,
  ArtifactMetaDataSchema,
  ArtifactOwnerSchema,
  ArtifactReferenceSchema,
  ArtifactSearchResultsSchema,
  ArtifactStateSchema,
  CommentSchema,
  CreateGroupMetaDataSchema,
  GroupIdSchema,
  GroupMetaDataSchema,
  GroupSearchResultsSchema,
  IfExistsSchema,
  PropertiesSchema,
  ReferenceTypeSchema,
  RuleSchema,
  RuleTypeSchema,
  SortBySchema,
  SortOrderSchema,
  VersionMetaDataSchema,
  VersionSchema,
  VersionSearchResultsSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  putGroupsGroupIdArtifactsArtifactIdState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          state: ArtifactStateSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionMeta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          version: VersionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VersionMetaDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdVersionsVersionMeta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          version: VersionSchema,
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          labels: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: '' })),
          properties: Schema.optionalKey(PropertiesSchema.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionMeta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          version: VersionSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          version: VersionSchema,
          dereference: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactIdVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          version: VersionSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdVersionsVersionState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          version: VersionSchema,
          state: ArtifactStateSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RuleTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifactsArtifactIdRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          config: Schema.String,
          type: Schema.optionalKey(RuleTypeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactIdRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdRulesRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          rule: Schema.Literals(['VALIDITY', 'COMPATIBILITY', 'INTEGRITY', 'GOVERNANCE']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdRulesRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          rule: Schema.Literals(['VALIDITY', 'COMPATIBILITY', 'INTEGRITY', 'GOVERNANCE']),
          config: Schema.String,
          type: Schema.optionalKey(RuleTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactIdRulesRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          rule: Schema.Literals(['VALIDITY', 'COMPATIBILITY', 'INTEGRITY', 'GOVERNANCE']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionReferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          version: VersionSchema,
          refType: Schema.optionalKey(ReferenceTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ArtifactReferenceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          dereference: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          content: Schema.String.annotate({
            description:
              'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
            jsonSchemaExamples: [''],
          }),
          references: Schema.Array(ArtifactReferenceSchema).annotate({
            description: 'Collection of references to other artifacts.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArtifactMetaDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          order: Schema.optionalKey(SortOrderSchema),
          orderby: Schema.optionalKey(SortBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArtifactSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          ifExists: Schema.optionalKey(IfExistsSchema),
          canonical: Schema.optionalKey(Schema.Boolean),
          content: Schema.String.annotate({
            description:
              'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
            jsonSchemaExamples: [''],
          }),
          references: Schema.Array(ArtifactReferenceSchema).annotate({
            description: 'Collection of references to other artifacts.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArtifactMetaDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifacts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ groupId: GroupIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VersionSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifactsArtifactIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          content: Schema.String.annotate({
            description:
              'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
            jsonSchemaExamples: [''],
          }),
          references: Schema.Array(ArtifactReferenceSchema).annotate({
            description: 'Collection of references to other artifacts.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VersionMetaDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdOwner: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArtifactOwnerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdOwner: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          owner: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ groupId: GroupIdSchema })))
    .output(Schema.toStandardSchemaV1(GroupMetaDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ groupId: GroupIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          order: Schema.optionalKey(SortOrderSchema),
          orderby: Schema.optionalKey(SortBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGroupMetaDataSchema))
    .output(Schema.toStandardSchemaV1(GroupMetaDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdMeta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArtifactMetaDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdMeta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          labels: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: '' })),
          properties: Schema.optionalKey(PropertiesSchema.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifactsArtifactIdMeta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          canonical: Schema.optionalKey(Schema.Boolean),
          content: Schema.String.annotate({
            description:
              'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
            jsonSchemaExamples: [''],
          }),
          references: Schema.Array(ArtifactReferenceSchema).annotate({
            description: 'Collection of references to other artifacts.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VersionMetaDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          version: VersionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CommentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifactsArtifactIdVersionsVersionComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          version: VersionSchema,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          version: VersionSchema,
          commentId: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: GroupIdSchema,
          artifactId: ArtifactIdSchema,
          version: VersionSchema,
          commentId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
