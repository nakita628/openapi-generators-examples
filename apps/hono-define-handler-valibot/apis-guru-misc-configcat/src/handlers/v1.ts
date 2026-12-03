import { Hono } from 'hono'
import {
  postV1CodeReferencesHandler,
  postV1CodeReferencesDeleteReportsHandler,
  getV1ConfigsConfigIdHandler,
  putV1ConfigsConfigIdHandler,
  deleteV1ConfigsConfigIdHandler,
  getV1ConfigsConfigIdDeletedSettingsHandler,
  getV1ConfigsConfigIdEnvironmentsEnvironmentIdHandler,
  getV1ConfigsConfigIdEnvironmentsEnvironmentIdValuesHandler,
  getV1ConfigsConfigIdSettingsHandler,
  postV1ConfigsConfigIdSettingsHandler,
  getV1EnvironmentsEnvironmentIdHandler,
  putV1EnvironmentsEnvironmentIdHandler,
  deleteV1EnvironmentsEnvironmentIdHandler,
  postV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyHandler,
  deleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyHandler,
  getV1EnvironmentsEnvironmentIdSettingsSettingIdValueHandler,
  putV1EnvironmentsEnvironmentIdSettingsSettingIdValueHandler,
  patchV1EnvironmentsEnvironmentIdSettingsSettingIdValueHandler,
  getV1IntegrationLinkIntegrationLinkTypeKeyDetailsHandler,
  postV1JiraConnectHandler,
  postV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKeyHandler,
  getV1MeHandler,
  getV1OrganizationsHandler,
  getV1OrganizationsOrganizationIdAuditlogsHandler,
  getV1OrganizationsOrganizationIdMembersHandler,
  postV1OrganizationsOrganizationIdMembersUserIdHandler,
  deleteV1OrganizationsOrganizationIdMembersUserIdHandler,
  postV1OrganizationsOrganizationIdProductsHandler,
  getV1PermissionsPermissionGroupIdHandler,
  putV1PermissionsPermissionGroupIdHandler,
  deleteV1PermissionsPermissionGroupIdHandler,
  getV1ProductsHandler,
  getV1ProductsProductIdHandler,
  putV1ProductsProductIdHandler,
  deleteV1ProductsProductIdHandler,
  getV1ProductsProductIdAuditlogsHandler,
  getV1ProductsProductIdConfigsHandler,
  postV1ProductsProductIdConfigsHandler,
  getV1ProductsProductIdEnvironmentsHandler,
  postV1ProductsProductIdEnvironmentsHandler,
  getV1ProductsProductIdMembersHandler,
  postV1ProductsProductIdMembersInviteHandler,
  deleteV1ProductsProductIdMembersUserIdHandler,
  getV1ProductsProductIdPermissionsHandler,
  postV1ProductsProductIdPermissionsHandler,
  getV1ProductsProductIdSegmentsHandler,
  postV1ProductsProductIdSegmentsHandler,
  getV1ProductsProductIdTagsHandler,
  postV1ProductsProductIdTagsHandler,
  getV1SegmentsSegmentIdHandler,
  putV1SegmentsSegmentIdHandler,
  deleteV1SegmentsSegmentIdHandler,
  getV1SettingsSettingIdHandler,
  deleteV1SettingsSettingIdHandler,
  patchV1SettingsSettingIdHandler,
  getV1SettingsSettingKeyOrIdValueHandler,
  putV1SettingsSettingKeyOrIdValueHandler,
  patchV1SettingsSettingKeyOrIdValueHandler,
  getV1TagsTagIdHandler,
  putV1TagsTagIdHandler,
  deleteV1TagsTagIdHandler,
  getV1TagsTagIdSettingsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/code-references',
    postV1CodeReferencesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/code-references/delete-reports',
    postV1CodeReferencesDeleteReportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configs/:configId',
    getV1ConfigsConfigIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/configs/:configId',
    putV1ConfigsConfigIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/configs/:configId',
    deleteV1ConfigsConfigIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configs/:configId/deleted-settings',
    getV1ConfigsConfigIdDeletedSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configs/:configId/environments/:environmentId',
    getV1ConfigsConfigIdEnvironmentsEnvironmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configs/:configId/environments/:environmentId/values',
    getV1ConfigsConfigIdEnvironmentsEnvironmentIdValuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/configs/:configId/settings',
    getV1ConfigsConfigIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/configs/:configId/settings',
    postV1ConfigsConfigIdSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/environments/:environmentId',
    getV1EnvironmentsEnvironmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/environments/:environmentId',
    putV1EnvironmentsEnvironmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/environments/:environmentId',
    deleteV1EnvironmentsEnvironmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/environments/:environmentId/settings/:settingId/integrationLinks/:integrationLinkType/:key',
    postV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/environments/:environmentId/settings/:settingId/integrationLinks/:integrationLinkType/:key',
    deleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/environments/:environmentId/settings/:settingId/value',
    getV1EnvironmentsEnvironmentIdSettingsSettingIdValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/environments/:environmentId/settings/:settingId/value',
    putV1EnvironmentsEnvironmentIdSettingsSettingIdValueHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/environments/:environmentId/settings/:settingId/value',
    patchV1EnvironmentsEnvironmentIdSettingsSettingIdValueHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/integrationLink/:integrationLinkType/:key/details',
    getV1IntegrationLinkIntegrationLinkTypeKeyDetailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jira/Connect',
    postV1JiraConnectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jira/environments/:environmentId/settings/:settingId/integrationLinks/:key',
    postV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/me',
    getV1MeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations',
    getV1OrganizationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/auditlogs',
    getV1OrganizationsOrganizationIdAuditlogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/members',
    getV1OrganizationsOrganizationIdMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/:organizationId/members/:userId',
    postV1OrganizationsOrganizationIdMembersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/organizations/:organizationId/members/:userId',
    deleteV1OrganizationsOrganizationIdMembersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/:organizationId/products',
    postV1OrganizationsOrganizationIdProductsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/permissions/:permissionGroupId',
    getV1PermissionsPermissionGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/permissions/:permissionGroupId',
    putV1PermissionsPermissionGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/permissions/:permissionGroupId',
    deleteV1PermissionsPermissionGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/products',
    getV1ProductsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/products/:productId',
    getV1ProductsProductIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/products/:productId',
    putV1ProductsProductIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/products/:productId',
    deleteV1ProductsProductIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/products/:productId/auditlogs',
    getV1ProductsProductIdAuditlogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/products/:productId/configs',
    getV1ProductsProductIdConfigsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/products/:productId/configs',
    postV1ProductsProductIdConfigsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/products/:productId/environments',
    getV1ProductsProductIdEnvironmentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/products/:productId/environments',
    postV1ProductsProductIdEnvironmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/products/:productId/members',
    getV1ProductsProductIdMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/products/:productId/members/invite',
    postV1ProductsProductIdMembersInviteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/products/:productId/members/:userId',
    deleteV1ProductsProductIdMembersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/products/:productId/permissions',
    getV1ProductsProductIdPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/products/:productId/permissions',
    postV1ProductsProductIdPermissionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/products/:productId/segments',
    getV1ProductsProductIdSegmentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/products/:productId/segments',
    postV1ProductsProductIdSegmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/products/:productId/tags',
    getV1ProductsProductIdTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/products/:productId/tags',
    postV1ProductsProductIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/segments/:segmentId',
    getV1SegmentsSegmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/segments/:segmentId',
    putV1SegmentsSegmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/segments/:segmentId',
    deleteV1SegmentsSegmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/settings/:settingId',
    getV1SettingsSettingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/settings/:settingId',
    deleteV1SettingsSettingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/settings/:settingId',
    patchV1SettingsSettingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/settings/:settingKeyOrId/value',
    getV1SettingsSettingKeyOrIdValueHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/settings/:settingKeyOrId/value',
    putV1SettingsSettingKeyOrIdValueHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/settings/:settingKeyOrId/value',
    patchV1SettingsSettingKeyOrIdValueHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tags/:tagId',
    getV1TagsTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/tags/:tagId',
    putV1TagsTagIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/tags/:tagId',
    deleteV1TagsTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tags/:tagId/settings',
    getV1TagsTagIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
