import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
      type({
        username: 'string',
        project: 'string',
        'limit?': 'number.integer <= 100',
        'offset?': 'number.integer',
        'filter?': "'completed' | 'successful' | 'failed' | 'running'",
      }),
    )
    .output(BuildsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProject: t.procedure
    .input(
      type({
        username: 'string',
        project: 'string',
        'build_parameters?': BuildParametersSchema,
        'parallel?': ParallelSchema,
        'revision?': RevisionSchema,
        'tag?': TagSchema,
      }),
    )
    .output(BuildSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectUsernameProjectBuildCache: t.procedure
    .input(type({ username: 'string', project: 'string' }))
    .output(type({ 'status?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectCheckoutKey: t.procedure
    .input(type({ username: 'string', project: 'string' }))
    .output(KeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectCheckoutKey: t.procedure
    .input(
      type({ username: 'string', project: 'string', body: "'deploy-key' | 'github-user-key'" }),
    )
    .output(KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectCheckoutKeyFingerprint: t.procedure
    .input(type({ username: 'string', project: 'string', fingerprint: 'string' }))
    .output(KeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectUsernameProjectCheckoutKeyFingerprint: t.procedure
    .input(type({ username: 'string', project: 'string', fingerprint: 'string' }))
    .output(type({ 'message?': "'OK'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectEnvvar: t.procedure
    .input(type({ username: 'string', project: 'string' }))
    .output(EnvvarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectEnvvar: t.procedure
    .input(type({ username: 'string', project: 'string' }))
    .output(EnvvarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectEnvvarName: t.procedure
    .input(type({ username: 'string', project: 'string', name: 'string' }))
    .output(EnvvarSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectUsernameProjectEnvvarName: t.procedure
    .input(type({ username: 'string', project: 'string', name: 'string' }))
    .output(type({ 'message?': "'OK'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectSshKey: t.procedure
    .input(
      type({
        username: 'string',
        project: 'string',
        'hostname?': 'string',
        'private_key?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectTreeBranch: t.procedure
    .input(
      type({
        username: 'string',
        project: 'string',
        branch: 'string',
        'build_parameters?': BuildParametersSchema,
        'parallel?': ParallelSchema,
        'revision?': RevisionSchema,
      }),
    )
    .output(BuildSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectBuildNum: t.procedure
    .input(type({ username: 'string', project: 'string', build_num: 'number.integer' }))
    .output(BuildDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectBuildNumArtifacts: t.procedure
    .input(type({ username: 'string', project: 'string', build_num: 'number.integer' }))
    .output(ArtifactsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectBuildNumCancel: t.procedure
    .input(type({ username: 'string', project: 'string', build_num: 'number.integer' }))
    .output(BuildSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectUsernameProjectBuildNumRetry: t.procedure
    .input(type({ username: 'string', project: 'string', build_num: 'number.integer' }))
    .output(BuildSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectUsernameProjectBuildNumTests: t.procedure
    .input(type({ username: 'string', project: 'string', build_num: 'number.integer' }))
    .output(TestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
