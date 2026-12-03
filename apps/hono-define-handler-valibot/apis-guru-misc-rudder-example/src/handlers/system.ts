import { Hono } from 'hono'
import {
  getSystemArchivesArchiveKindHandler,
  postSystemArchivesArchiveKindHandler,
  postSystemArchivesArchiveKindRestoreArchiveRestoreKindHandler,
  getSystemArchivesArchiveKindZipCommitIdHandler,
  getSystemHealthcheckHandler,
  getSystemInfoHandler,
  postSystemMaintenancePurgeSoftwareHandler,
  postSystemRegeneratePoliciesHandler,
  postSystemReloadHandler,
  postSystemReloadGroupsHandler,
  postSystemReloadTechniquesHandler,
  getSystemStatusHandler,
  postSystemUpdatePoliciesHandler,
} from '../routes'

export const systemHandler = new Hono()
  .get(
    '/system/archives/:archiveKind',
    getSystemArchivesArchiveKindHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/system/archives/:archiveKind',
    postSystemArchivesArchiveKindHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/system/archives/:archiveKind/restore/:archiveRestoreKind',
    postSystemArchivesArchiveKindRestoreArchiveRestoreKindHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/archives/:archiveKind/zip/:commitId',
    getSystemArchivesArchiveKindZipCommitIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/healthcheck',
    getSystemHealthcheckHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/info',
    getSystemInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/system/maintenance/purgeSoftware',
    postSystemMaintenancePurgeSoftwareHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/system/regenerate/policies',
    postSystemRegeneratePoliciesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/system/reload',
    postSystemReloadHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/system/reload/groups',
    postSystemReloadGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/system/reload/techniques',
    postSystemReloadTechniquesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/status',
    getSystemStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/system/update/policies',
    postSystemUpdatePoliciesHandler(async (c) => { throw new Error('Not implemented') }),
  )
