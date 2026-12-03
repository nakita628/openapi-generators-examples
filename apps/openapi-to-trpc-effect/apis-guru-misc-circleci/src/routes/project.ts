import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ArtifactsSchema,
  BuildDetailSchema,
  BuildParametersSchema,
  BuildSchema,
  BuildSummarySchema,
  BuildsSchema,
  EnvvarSchema,
  EnvvarsSchema,
  KeySchema,
  KeysSchema,
  ParallelSchema,
  RevisionSchema,
  TagSchema,
  TestsSchema,
} from '../components'

const t = initTRPC.create()

export const projectRouter = t.router({
  getProjectUsernameProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project: Schema.String,
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          filter: Schema.optionalKey(
            Schema.Literals(['completed', 'successful', 'failed', 'running']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project: Schema.String,
          build_parameters: Schema.optionalKey(BuildParametersSchema),
          parallel: Schema.optionalKey(ParallelSchema),
          revision: Schema.optionalKey(RevisionSchema),
          tag: Schema.optionalKey(TagSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectUsernameProjectBuildCache: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String, project: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ status: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectCheckoutKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String, project: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(KeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectCheckoutKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project: Schema.String,
          body: Schema.Literals(['deploy-key', 'github-user-key']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectCheckoutKeyFingerprint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project: Schema.String,
          fingerprint: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectUsernameProjectCheckoutKeyFingerprint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project: Schema.String,
          fingerprint: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ message: Schema.optionalKey(Schema.Literal('OK')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectEnvvar: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String, project: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(EnvvarsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectEnvvar: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String, project: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(EnvvarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectEnvvarName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, project: Schema.String, name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvvarSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectUsernameProjectEnvvarName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, project: Schema.String, name: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ message: Schema.optionalKey(Schema.Literal('OK')) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectSshKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project: Schema.String,
          hostname: Schema.optionalKey(Schema.String),
          private_key: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectTreeBranch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project: Schema.String,
          branch: Schema.String,
          build_parameters: Schema.optionalKey(BuildParametersSchema),
          parallel: Schema.optionalKey(ParallelSchema),
          revision: Schema.optionalKey(RevisionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectBuildNum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project: Schema.String,
          build_num: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectBuildNumArtifacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project: Schema.String,
          build_num: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArtifactsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectBuildNumCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project: Schema.String,
          build_num: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectBuildNumRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project: Schema.String,
          build_num: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectBuildNumTests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          project: Schema.String,
          build_num: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TestsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
