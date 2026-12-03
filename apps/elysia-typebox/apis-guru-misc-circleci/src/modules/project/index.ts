import { Elysia } from 'elysia'
import {
  ArtifactSchema,
  ArtifactsSchema,
  BuildSchema,
  BuildDetailSchema,
  BuildParametersSchema,
  BuildSummarySchema,
  BuildsSchema,
  CommitDetailSchema,
  CommitDetailsSchema,
  EnvvarSchema,
  EnvvarsSchema,
  KeySchema,
  KeysSchema,
  LifecycleSchema,
  OutcomeSchema,
  ParallelSchema,
  PreviousBuildSchema,
  RevisionSchema,
  Sha1Schema,
  StatusSchema,
  TagSchema,
  TestsSchema,
  UserSchema,
} from '../../components/schemas'
import { ProjectModel } from './model'

export const project = new Elysia()
  .model({
    Artifact: ArtifactSchema,
    Artifacts: ArtifactsSchema,
    Build: BuildSchema,
    BuildDetail: BuildDetailSchema,
    BuildParameters: BuildParametersSchema,
    BuildSummary: BuildSummarySchema,
    Builds: BuildsSchema,
    CommitDetail: CommitDetailSchema,
    CommitDetails: CommitDetailsSchema,
    Envvar: EnvvarSchema,
    Envvars: EnvvarsSchema,
    Key: KeySchema,
    Keys: KeysSchema,
    Lifecycle: LifecycleSchema,
    Outcome: OutcomeSchema,
    Parallel: ParallelSchema,
    PreviousBuild: PreviousBuildSchema,
    Revision: RevisionSchema,
    Sha1: Sha1Schema,
    Status: StatusSchema,
    Tag: TagSchema,
    Tests: TestsSchema,
    User: UserSchema,
  })
  .get('/project/:username/:project', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.getProjectByUsernameByProjectParams,
    query: ProjectModel.getProjectByUsernameByProjectQuery,
    response: { 200: 'Builds' },
    detail: {
      tags: [],
      description: 'Build summary for each of the last 30 builds for a single git repo.\n',
      operationId: 'getProjectByUsernameByProject',
    },
  })
  .post('/project/:username/:project', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.postProjectByUsernameByProjectParams,
    body: ProjectModel.postProjectByUsernameByProjectBody,
    response: { 201: 'BuildSummary' },
    detail: {
      tags: [],
      description: 'Triggers a new build, returns a summary of the build.\n',
      operationId: 'postProjectByUsernameByProject',
    },
  })
  .delete('/project/:username/:project/build-cache', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.deleteProjectByUsernameByProjectBuildCacheParams,
    response: { 200: ProjectModel.deleteProjectByUsernameByProjectBuildCacheResponse200 },
    detail: {
      tags: [],
      description: 'Clears the cache for a project.\n',
      operationId: 'deleteProjectByUsernameByProjectBuildCache',
    },
  })
  .get('/project/:username/:project/checkout-key', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.getProjectByUsernameByProjectCheckoutKeyParams,
    response: { 200: 'Keys' },
    detail: {
      tags: [],
      description: 'Lists checkout keys.\n',
      operationId: 'getProjectByUsernameByProjectCheckoutKey',
    },
  })
  .post('/project/:username/:project/checkout-key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.postProjectByUsernameByProjectCheckoutKeyParams,
    body: ProjectModel.postProjectByUsernameByProjectCheckoutKeyBody,
    response: { 200: 'Key' },
    detail: {
      tags: [],
      description: 'Creates a new checkout key.\nOnly usable with a user API token.\n',
      operationId: 'postProjectByUsernameByProjectCheckoutKey',
    },
  })
  .get('/project/:username/:project/checkout-key/:fingerprint', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.getProjectByUsernameByProjectCheckoutKeyByFingerprintParams,
    response: { 200: 'Key' },
    detail: {
      tags: [],
      description: 'Get a checkout key.\n',
      operationId: 'getProjectByUsernameByProjectCheckoutKeyByFingerprint',
    },
  })
  .delete('/project/:username/:project/checkout-key/:fingerprint', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.deleteProjectByUsernameByProjectCheckoutKeyByFingerprintParams,
    response: {
      200: ProjectModel.deleteProjectByUsernameByProjectCheckoutKeyByFingerprintResponse200,
    },
    detail: {
      tags: [],
      description: 'Delete a checkout key.\n',
      operationId: 'deleteProjectByUsernameByProjectCheckoutKeyByFingerprint',
    },
  })
  .get('/project/:username/:project/envvar', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.getProjectByUsernameByProjectEnvvarParams,
    response: { 200: 'Envvars' },
    detail: {
      tags: [],
      description: 'Lists the environment variables for :project\n',
      operationId: 'getProjectByUsernameByProjectEnvvar',
    },
  })
  .post('/project/:username/:project/envvar', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.postProjectByUsernameByProjectEnvvarParams,
    response: { 200: 'Envvar' },
    detail: {
      tags: [],
      description: 'Creates a new environment variable\n',
      operationId: 'postProjectByUsernameByProjectEnvvar',
    },
  })
  .get('/project/:username/:project/envvar/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.getProjectByUsernameByProjectEnvvarByNameParams,
    response: { 200: 'Envvar' },
    detail: {
      tags: [],
      description: 'Gets the hidden value of environment variable :name\n',
      operationId: 'getProjectByUsernameByProjectEnvvarByName',
    },
  })
  .delete('/project/:username/:project/envvar/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.deleteProjectByUsernameByProjectEnvvarByNameParams,
    response: { 200: ProjectModel.deleteProjectByUsernameByProjectEnvvarByNameResponse200 },
    detail: {
      tags: [],
      description: "Deletes the environment variable named ':name'\n",
      operationId: 'deleteProjectByUsernameByProjectEnvvarByName',
    },
  })
  .post('/project/:username/:project/ssh-key', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.postProjectByUsernameByProjectSshKeyParams,
    headers: ProjectModel.postProjectByUsernameByProjectSshKeyHeaders,
    body: ProjectModel.postProjectByUsernameByProjectSshKeyBody,
    response: { default: ProjectModel.postProjectByUsernameByProjectSshKeyResponsedefault },
    detail: {
      tags: [],
      description:
        'Create an ssh key used to access external systems that require SSH key-based authentication\n',
      operationId: 'postProjectByUsernameByProjectSshKey',
    },
  })
  .post('/project/:username/:project/tree/:branch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.postProjectByUsernameByProjectTreeByBranchParams,
    body: ProjectModel.postProjectByUsernameByProjectTreeByBranchBody,
    response: { 201: 'Build' },
    detail: {
      tags: [],
      description:
        'Triggers a new build, returns a summary of the build.\nOptional build parameters can be set using an experimental API.\n\nNote: For more about build parameters, read about [using parameterized builds](https://circleci.com/docs/parameterized-builds/)\n',
      operationId: 'postProjectByUsernameByProjectTreeByBranch',
    },
  })
  .get('/project/:username/:project/:build_num', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.getProjectByUsernameByProjectByBuild_numParams,
    response: { 200: 'BuildDetail' },
    detail: {
      tags: [],
      description:
        "Full details for a single build. The response includes all of the fields from the build summary.\nThis is also the payload for the [notification webhooks](/docs/configuration/#notify), in which case this object is the value to a key named 'payload'.\n",
      operationId: 'getProjectByUsernameByProjectByBuild_num',
    },
  })
  .get('/project/:username/:project/:build_num/artifacts', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.getProjectByUsernameByProjectByBuild_numArtifactsParams,
    response: { 200: 'Artifacts' },
    detail: {
      tags: [],
      description: 'List the artifacts produced by a given build.\n',
      operationId: 'getProjectByUsernameByProjectByBuild_numArtifacts',
    },
  })
  .post('/project/:username/:project/:build_num/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.postProjectByUsernameByProjectByBuild_numCancelParams,
    response: { 200: 'Build' },
    detail: {
      tags: [],
      description: 'Cancels the build, returns a summary of the build.\n',
      operationId: 'postProjectByUsernameByProjectByBuild_numCancel',
    },
  })
  .post('/project/:username/:project/:build_num/retry', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.postProjectByUsernameByProjectByBuild_numRetryParams,
    response: { 200: 'Build' },
    detail: {
      tags: [],
      description: 'Retries the build, returns a summary of the new build.\n',
      operationId: 'postProjectByUsernameByProjectByBuild_numRetry',
    },
  })
  .get('/project/:username/:project/:build_num/tests', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectModel.getProjectByUsernameByProjectByBuild_numTestsParams,
    response: { 200: 'Tests' },
    detail: {
      tags: [],
      description:
        'Provides test metadata for a build\nNote: [Learn how to set up your builds to collect test metadata](https://circleci.com/docs/test-metadata/)\n',
      operationId: 'getProjectByUsernameByProjectByBuild_numTests',
    },
  })
