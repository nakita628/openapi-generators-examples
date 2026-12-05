import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
      type({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema, state: ArtifactStateSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionMeta: t.procedure
    .input(type({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema, version: VersionSchema }))
    .output(VersionMetaDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdVersionsVersionMeta: t.procedure
    .input(
      type({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        version: VersionSchema,
        'name?': 'string',
        'description?': 'string',
        'labels?': type('string[]').describe(''),
        'properties?': PropertiesSchema.describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionMeta: t.procedure
    .input(type({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema, version: VersionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersionsVersion: t.procedure
    .input(
      type({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        version: VersionSchema,
        'dereference?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactIdVersionsVersion: t.procedure
    .input(type({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema, version: VersionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdVersionsVersionState: t.procedure
    .input(
      type({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        version: VersionSchema,
        state: ArtifactStateSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdRules: t.procedure
    .input(type({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }))
    .output(type(RuleTypeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifactsArtifactIdRules: t.procedure
    .input(
      type({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        config: 'string',
        'type?': RuleTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactIdRules: t.procedure
    .input(type({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdRulesRule: t.procedure
    .input(
      type({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        rule: "'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'",
      }),
    )
    .output(RuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdRulesRule: t.procedure
    .input(
      type({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        rule: "'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'",
        config: 'string',
        'type?': RuleTypeSchema,
      }),
    )
    .output(RuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactIdRulesRule: t.procedure
    .input(
      type({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        rule: "'VALIDITY' | 'COMPATIBILITY' | 'INTEGRITY' | 'GOVERNANCE'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionReferences: t.procedure
    .input(
      type({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        version: VersionSchema,
        'refType?': ReferenceTypeSchema,
      }),
    )
    .output(type(ArtifactReferenceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactId: t.procedure
    .input(
      type({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema, 'dereference?': 'boolean' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactId: t.procedure
    .input(
      type({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        content: type('string').describe(
          'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
        ),
        references: type(ArtifactReferenceSchema)
          .array()
          .describe('Collection of references to other artifacts.'),
      }),
    )
    .output(ArtifactMetaDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactId: t.procedure
    .input(type({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifacts: t.procedure
    .input(
      type({
        groupId: GroupIdSchema,
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'order?': SortOrderSchema,
        'orderby?': SortBySchema,
      }),
    )
    .output(ArtifactSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifacts: t.procedure
    .input(
      type({
        groupId: GroupIdSchema,
        'ifExists?': IfExistsSchema,
        'canonical?': 'boolean',
        content: type('string').describe(
          'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
        ),
        references: type(ArtifactReferenceSchema)
          .array()
          .describe('Collection of references to other artifacts.'),
      }),
    )
    .output(ArtifactMetaDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifacts: t.procedure.input(type({ groupId: GroupIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putGroupsGroupIdArtifactsArtifactIdTest: t.procedure
    .input(type({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersions: t.procedure
    .input(
      type({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(VersionSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifactsArtifactIdVersions: t.procedure
    .input(
      type({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        content: type('string').describe(
          'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
        ),
        references: type(ArtifactReferenceSchema)
          .array()
          .describe('Collection of references to other artifacts.'),
      }),
    )
    .output(VersionMetaDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdOwner: t.procedure
    .input(type({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }))
    .output(ArtifactOwnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdOwner: t.procedure
    .input(type({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema, 'owner?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupId: t.procedure
    .input(type({ groupId: GroupIdSchema }))
    .output(GroupMetaDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupId: t.procedure.input(type({ groupId: GroupIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroups: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'order?': SortOrderSchema,
        'orderby?': SortBySchema,
      }),
    )
    .output(GroupSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure
    .input(CreateGroupMetaDataSchema)
    .output(GroupMetaDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdMeta: t.procedure
    .input(type({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }))
    .output(ArtifactMetaDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdMeta: t.procedure
    .input(
      type({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        'name?': 'string',
        'description?': 'string',
        'labels?': type('string[]').describe(''),
        'properties?': PropertiesSchema.describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifactsArtifactIdMeta: t.procedure
    .input(
      type({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        'canonical?': 'boolean',
        content: type('string').describe(
          'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
        ),
        references: type(ArtifactReferenceSchema)
          .array()
          .describe('Collection of references to other artifacts.'),
      }),
    )
    .output(VersionMetaDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionComments: t.procedure
    .input(type({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema, version: VersionSchema }))
    .output(type(CommentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifactsArtifactIdVersionsVersionComments: t.procedure
    .input(
      type({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        version: VersionSchema,
        value: 'string',
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentId: t.procedure
    .input(
      type({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        version: VersionSchema,
        commentId: 'string',
        value: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentId: t.procedure
    .input(
      type({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        version: VersionSchema,
        commentId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
