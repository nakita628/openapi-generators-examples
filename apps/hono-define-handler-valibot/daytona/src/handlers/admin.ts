import { Hono } from 'hono'
import {
  getAdminRunnersHandler,
  postAdminRunnersHandler,
  getAdminRunnersIdHandler,
  deleteAdminRunnersIdHandler,
  patchAdminRunnersIdSchedulingHandler,
  postAdminSandboxSandboxIdRecoverHandler,
  getAdminUsersHandler,
  postAdminUsersHandler,
  postAdminUsersIdRegenerateKeyPairHandler,
  getAdminUsersIdHandler,
  postAdminWebhooksOrganizationsOrganizationIdSendHandler,
  getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsHandler,
  getAdminWebhooksStatusHandler,
  postAdminWebhooksOrganizationsOrganizationIdInitializeHandler,
  postAdminDockerRegistryIdSetDefaultHandler,
  getAdminSnapshotsCanCleanupImageHandler,
  patchAdminSnapshotsIdGeneralHandler,
  getAdminAuditHandler,
  postAdminOrganizationsOrganizationIdQuotaRegionIdHandler,
  patchAdminOrganizationsOrganizationIdQuotaRegionIdHandler,
  getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassHandler,
  deleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassHandler,
} from '../routes'

export const adminHandler = new Hono()
  .get(
    '/admin/runners',
    getAdminRunnersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/runners',
    postAdminRunnersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/runners/:id',
    getAdminRunnersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/runners/:id',
    deleteAdminRunnersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/runners/:id/scheduling',
    patchAdminRunnersIdSchedulingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/sandbox/:sandboxId/recover',
    postAdminSandboxSandboxIdRecoverHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users',
    getAdminUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/users',
    postAdminUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/users/:id/regenerate-key-pair',
    postAdminUsersIdRegenerateKeyPairHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users/:id',
    getAdminUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/webhooks/organizations/:organizationId/send',
    postAdminWebhooksOrganizationsOrganizationIdSendHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/webhooks/organizations/:organizationId/messages/:messageId/attempts',
    getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/admin/webhooks/status',
    getAdminWebhooksStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/webhooks/organizations/:organizationId/initialize',
    postAdminWebhooksOrganizationsOrganizationIdInitializeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/docker-registry/:id/set-default',
    postAdminDockerRegistryIdSetDefaultHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/snapshots/can-cleanup-image',
    getAdminSnapshotsCanCleanupImageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/snapshots/:id/general',
    patchAdminSnapshotsIdGeneralHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/audit',
    getAdminAuditHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/organizations/:organizationId/quota/:regionId',
    postAdminOrganizationsOrganizationIdQuotaRegionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/organizations/:organizationId/quota/:regionId',
    patchAdminOrganizationsOrganizationIdQuotaRegionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/organizations/:organizationId/quota/:regionId/:sandboxClass',
    getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/organizations/:organizationId/quota/:regionId/:sandboxClass',
    deleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
