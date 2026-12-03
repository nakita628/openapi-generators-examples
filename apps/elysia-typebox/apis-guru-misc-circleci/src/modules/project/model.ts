import { t, type UnwrapSchema } from 'elysia'
import {
  BuildParametersSchema,
  ParallelSchema,
  RevisionSchema,
  TagSchema,
} from '../../components/schemas'

export const ProjectModel = {
  getProjectByUsernameByProjectParams: t.Object({ username: t.String(), project: t.String() }),
  getProjectByUsernameByProjectQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 100, default: 30 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(
      t.UnionEnum(['completed', 'successful', 'failed', 'running'], { default: undefined }),
    ),
  }),
  postProjectByUsernameByProjectParams: t.Object({ username: t.String(), project: t.String() }),
  postProjectByUsernameByProjectBody: t.Object({
    build_parameters: t.Optional(BuildParametersSchema),
    parallel: t.Optional(ParallelSchema),
    revision: t.Optional(RevisionSchema),
    tag: t.Optional(TagSchema),
  }),
  deleteProjectByUsernameByProjectBuildCacheParams: t.Object({
    username: t.String(),
    project: t.String(),
  }),
  deleteProjectByUsernameByProjectBuildCacheResponse200: t.Object({
    status: t.Optional(t.String()),
  }),
  getProjectByUsernameByProjectCheckoutKeyParams: t.Object({
    username: t.String(),
    project: t.String(),
  }),
  postProjectByUsernameByProjectCheckoutKeyParams: t.Object({
    username: t.String(),
    project: t.String(),
  }),
  postProjectByUsernameByProjectCheckoutKeyBody: t.UnionEnum(['deploy-key', 'github-user-key'], {
    default: undefined,
  }),
  getProjectByUsernameByProjectCheckoutKeyByFingerprintParams: t.Object({
    username: t.String(),
    project: t.String(),
    fingerprint: t.String(),
  }),
  deleteProjectByUsernameByProjectCheckoutKeyByFingerprintParams: t.Object({
    username: t.String(),
    project: t.String(),
    fingerprint: t.String(),
  }),
  deleteProjectByUsernameByProjectCheckoutKeyByFingerprintResponse200: t.Object({
    message: t.Optional(t.Literal('OK')),
  }),
  getProjectByUsernameByProjectEnvvarParams: t.Object({
    username: t.String(),
    project: t.String(),
  }),
  postProjectByUsernameByProjectEnvvarParams: t.Object({
    username: t.String(),
    project: t.String(),
  }),
  getProjectByUsernameByProjectEnvvarByNameParams: t.Object({
    username: t.String(),
    project: t.String(),
    name: t.String(),
  }),
  deleteProjectByUsernameByProjectEnvvarByNameParams: t.Object({
    username: t.String(),
    project: t.String(),
    name: t.String(),
  }),
  deleteProjectByUsernameByProjectEnvvarByNameResponse200: t.Object({
    message: t.Optional(t.Literal('OK')),
  }),
  postProjectByUsernameByProjectSshKeyParams: t.Object({
    username: t.String(),
    project: t.String(),
  }),
  postProjectByUsernameByProjectSshKeyHeaders: t.Object({
    'content-type': t.Literal('application/json'),
  }),
  postProjectByUsernameByProjectSshKeyBody: t.Object({
    hostname: t.Optional(t.String()),
    private_key: t.Optional(t.String()),
  }),
  postProjectByUsernameByProjectSshKeyResponsedefault: t.Object({
    message: t.Optional(t.String()),
  }),
  postProjectByUsernameByProjectTreeByBranchParams: t.Object({
    username: t.String(),
    project: t.String(),
    branch: t.String(),
  }),
  postProjectByUsernameByProjectTreeByBranchBody: t.Object({
    build_parameters: t.Optional(BuildParametersSchema),
    parallel: t.Optional(ParallelSchema),
    revision: t.Optional(RevisionSchema),
  }),
  getProjectByUsernameByProjectByBuild_numParams: t.Object({
    username: t.String(),
    project: t.String(),
    build_num: t.Integer({ maximum: 9007199254740991 }),
  }),
  getProjectByUsernameByProjectByBuild_numArtifactsParams: t.Object({
    username: t.String(),
    project: t.String(),
    build_num: t.Integer({ maximum: 9007199254740991 }),
  }),
  postProjectByUsernameByProjectByBuild_numCancelParams: t.Object({
    username: t.String(),
    project: t.String(),
    build_num: t.Integer({ maximum: 9007199254740991 }),
  }),
  postProjectByUsernameByProjectByBuild_numRetryParams: t.Object({
    username: t.String(),
    project: t.String(),
    build_num: t.Integer({ maximum: 9007199254740991 }),
  }),
  getProjectByUsernameByProjectByBuild_numTestsParams: t.Object({
    username: t.String(),
    project: t.String(),
    build_num: t.Integer({ maximum: 9007199254740991 }),
  }),
} as const

export type ProjectModel = {
  [k in keyof typeof ProjectModel]: UnwrapSchema<(typeof ProjectModel)[k]>
}
