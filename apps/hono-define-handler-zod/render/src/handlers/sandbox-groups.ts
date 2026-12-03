import { Hono } from 'hono'
import {
  getSandboxGroupsHandler,
  postSandboxGroupsHandler,
  getSandboxGroupsSandboxGroupIdHandler,
  patchSandboxGroupsSandboxGroupIdHandler,
  getSandboxGroupsSandboxGroupIdCredentialsHandler,
  postSandboxGroupsSandboxGroupIdCredentialsHandler,
  getSandboxGroupsSandboxGroupIdCredentialsCredentialIdHandler,
  deleteSandboxGroupsSandboxGroupIdCredentialsCredentialIdHandler,
  patchSandboxGroupsSandboxGroupIdCredentialsCredentialIdHandler,
  getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsHandler,
  postSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestoreHandler,
  getSandboxGroupsSandboxGroupIdBuildsHandler,
  postSandboxGroupsSandboxGroupIdBuildsHandler,
  getSandboxGroupsSandboxGroupIdBuildsBuildIdHandler,
  deleteSandboxGroupsSandboxGroupIdBuildsBuildIdHandler,
  getSandboxGroupsSandboxGroupIdSnapshotsHandler,
  getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdHandler,
  deleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdHandler,
} from '../routes'

export const sandboxGroupsHandler = new Hono()
  .get(
    '/sandbox-groups',
    getSandboxGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox-groups',
    postSandboxGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox-groups/:sandboxGroupId',
    getSandboxGroupsSandboxGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sandbox-groups/:sandboxGroupId',
    patchSandboxGroupsSandboxGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/credentials',
    getSandboxGroupsSandboxGroupIdCredentialsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox-groups/:sandboxGroupId/credentials',
    postSandboxGroupsSandboxGroupIdCredentialsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId',
    getSandboxGroupsSandboxGroupIdCredentialsCredentialIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId',
    deleteSandboxGroupsSandboxGroupIdCredentialsCredentialIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId',
    patchSandboxGroupsSandboxGroupIdCredentialsCredentialIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId/versions',
    getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId/restore',
    postSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestoreHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/builds',
    getSandboxGroupsSandboxGroupIdBuildsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox-groups/:sandboxGroupId/builds',
    postSandboxGroupsSandboxGroupIdBuildsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/builds/:buildId',
    getSandboxGroupsSandboxGroupIdBuildsBuildIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sandbox-groups/:sandboxGroupId/builds/:buildId',
    deleteSandboxGroupsSandboxGroupIdBuildsBuildIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/snapshots',
    getSandboxGroupsSandboxGroupIdSnapshotsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/snapshots/:snapshotId',
    getSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sandbox-groups/:sandboxGroupId/snapshots/:snapshotId',
    deleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
