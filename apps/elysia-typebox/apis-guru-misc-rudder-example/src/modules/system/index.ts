import { Elysia, t } from 'elysia'
import { CheckSchema } from '../../components/schemas'
import { SystemModel } from './model'

export const system = new Elysia()
  .model({ Check: CheckSchema })
  .get('/system/archives/:archiveKind', ({ params }) => { throw new Error('Not implemented') }, {
    params: SystemModel.listArchivesParams,
    response: { 200: SystemModel.listArchivesResponse200 },
    detail: {
      tags: ['System'],
      summary: 'List archives',
      description: 'List configuration archives',
      operationId: 'listArchives',
    },
  })
  .post('/system/archives/:archiveKind', ({ params }) => { throw new Error('Not implemented') }, {
    params: SystemModel.createArchiveParams,
    response: { 200: SystemModel.createArchiveResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Create an archive',
      description: 'Create new archive of the given kind',
      operationId: 'createArchive',
    },
  })
  .post('/system/archives/:archiveKind/restore/:archiveRestoreKind', ({ params }) => { throw new Error('Not implemented') }, {
    params: SystemModel.restoreArchiveParams,
    response: { 200: SystemModel.restoreArchiveResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Restore an archive',
      description: 'Restore an archive of the given kind for the given moment',
      operationId: 'restoreArchive',
    },
  })
  .get('/system/archives/:archiveKind/zip/:commitId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SystemModel.getZipArchiveParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Get an archive as a ZIP',
      description: 'Get an archive of the given kind as a zip',
      operationId: 'getZipArchive',
    },
  })
  .get('/system/healthcheck', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.getHealthcheckResultResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Get healthcheck',
      description: 'Run and get the result of all checks',
      operationId: 'getHealthcheckResult',
    },
  })
  .get('/system/info', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.getSystemInfoResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Get server information',
      description: 'Get information about the server version',
      operationId: 'getSystemInfo',
    },
  })
  .post('/system/maintenance/purgeSoftware', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.purgeSoftwareResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Trigger batch for cleaning unreferenced software',
      description: 'Start the software cleaning batch asynchronously.',
      operationId: 'purgeSoftware',
    },
  })
  .post('/system/regenerate/policies', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.regeneratePoliciesResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Trigger a new policy generation',
      description: 'Trigger a full policy generation',
      operationId: 'regeneratePolicies',
    },
  })
  .post('/system/reload', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.reloadAllResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Reload both techniques and dynamic groups',
      description: 'Reload both techniques and dynamic groups',
      operationId: 'reloadAll',
    },
  })
  .post('/system/reload/groups', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.reloadGroupsResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Reload dynamic groups',
      description: 'Reload dynamic groups',
      operationId: 'reloadGroups',
    },
  })
  .post('/system/reload/techniques', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.reloadTechniquesResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Reload techniques',
      description: 'Reload techniques from local technique library',
      operationId: 'reloadTechniques',
    },
  })
  .get('/system/status', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.getStatusResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Get server status',
      description: 'Get information about current server status',
      operationId: 'getStatus',
    },
  })
  .post('/system/update/policies', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.updatePoliciesResponse200 },
    detail: {
      tags: ['System'],
      summary: 'Trigger update of policies',
      description: 'Update configuration policies if needed',
      operationId: 'updatePolicies',
    },
  })
