import { Elysia, t } from 'elysia'
import {
  ArtifactTypeInfoSchema,
  AuthErrorSchema,
  ConfigurationPropertySchema,
  DownloadRefSchema,
  ErrorSchema,
  RoleMappingSchema,
  RoleTypeSchema,
  RuleSchema,
  RuleTypeSchema,
  UpdateConfigurationPropertySchema,
  UpdateRoleSchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({
    ArtifactTypeInfo: ArtifactTypeInfoSchema,
    AuthError: AuthErrorSchema,
    ConfigurationProperty: ConfigurationPropertySchema,
    DownloadRef: DownloadRefSchema,
    Error: ErrorSchema,
    RoleMapping: RoleMappingSchema,
    RoleType: RoleTypeSchema,
    Rule: RuleSchema,
    RuleType: RuleTypeSchema,
    UpdateConfigurationProperty: UpdateConfigurationPropertySchema,
    UpdateRole: UpdateRoleSchema,
  })
  .get('/admin/artifactTypes', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.listArtifactTypesResponse200,
      401: 'AuthError',
      403: 'AuthError',
      500: 'Error',
    },
    detail: {
      tags: ['Artifact Type', 'Admin'],
      summary: 'List artifact types',
      description:
        'Gets a list of all the configured artifact types.\n\nThis operation can fail for the following reasons:\n\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'listArtifactTypes',
    },
  })
  .get('/admin/rules', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.listGlobalRulesResponse200,
      401: 'AuthError',
      403: 'AuthError',
      500: 'Error',
    },
    detail: {
      tags: ['Global rules', 'Admin'],
      summary: 'List global rules',
      description:
        'Gets a list of all the currently configured global rules (if any).\n\nThis operation can fail for the following reasons:\n\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'listGlobalRules',
    },
  })
  .post('/admin/rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Rule',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'AuthError',
      403: 'AuthError',
      409: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Global rules', 'Admin'],
      summary: 'Create global rule',
      description:
        'Adds a rule to the list of globally configured rules.\n\nThis operation can fail for the following reasons:\n\n* The rule type is unknown (HTTP error `400`)\n* The rule already exists (HTTP error `409`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'createGlobalRule',
    },
  })
  .delete('/admin/rules', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: 'AuthError', 403: 'AuthError', 500: 'Error' },
    detail: {
      tags: ['Global rules', 'Admin'],
      summary: 'Delete all global rules',
      description:
        'Deletes all globally configured rules.\n\nThis operation can fail for the following reasons:\n\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'deleteAllGlobalRules',
    },
  })
  .get('/admin/rules/:rule', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getGlobalRuleConfigParams,
    response: { 200: 'Rule', 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Global rules', 'Admin'],
      summary: 'Get global rule configuration',
      description:
        'Returns information about the named globally configured rule.\n\nThis operation can fail for the following reasons:\n\n* Invalid rule name/type (HTTP error `400`)\n* No rule with name/type `rule` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'getGlobalRuleConfig',
    },
  })
  .put('/admin/rules/:rule', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.updateGlobalRuleConfigParams,
    body: 'Rule',
    response: { 200: 'Rule', 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Global rules', 'Admin'],
      summary: 'Update global rule configuration',
      description:
        'Updates the configuration for a globally configured rule.\n\nThis operation can fail for the following reasons:\n\n* Invalid rule name/type (HTTP error `400`)\n* No rule with name/type `rule` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'updateGlobalRuleConfig',
    },
  })
  .delete('/admin/rules/:rule', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteGlobalRuleParams,
    response: { 204: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Global rules', 'Admin'],
      summary: 'Delete global rule',
      description:
        'Deletes a single global rule.  If this is the only rule configured, this is the same\nas deleting **all** rules.\n\nThis operation can fail for the following reasons:\n\n* Invalid rule name/type (HTTP error `400`)\n* No rule with name/type `rule` exists (HTTP error `404`)\n* Rule cannot be deleted (HTTP error `409`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'deleteGlobalRule',
    },
  })
  .get('/admin/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.exportDataQuery,
    response: { 200: 'DownloadRef', 401: 'AuthError', 403: 'AuthError', 500: 'Error' },
    detail: {
      tags: ['Admin'],
      summary: 'Export registry data',
      description: 'Exports registry data as a ZIP archive.',
      operationId: 'exportData',
    },
  })
  .post('/admin/import', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AdminModel.importDataHeaders,
    response: { 201: t.Void(), 401: 'AuthError', 403: 'AuthError', 500: 'Error' },
    detail: {
      tags: ['Admin'],
      summary: 'Import registry data',
      description:
        'Imports registry data that was previously exported using the `/admin/export` operation.',
      operationId: 'importData',
    },
  })
  .get('/admin/roleMappings/:principalId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getRoleMappingParams,
    response: {
      200: 'RoleMapping',
      401: 'AuthError',
      403: 'AuthError',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Admin'],
      summary: 'Return a single role mapping',
      description:
        'Gets the details of a single role mapping (by `principalId`).\n\nThis operation can fail for the following reasons:\n\n* No role mapping for the `principalId` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'getRoleMapping',
    },
  })
  .put('/admin/roleMappings/:principalId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.updateRoleMappingParams,
    body: 'UpdateRole',
    response: { 204: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Admin'],
      summary: 'Update a role mapping',
      description:
        'Updates a single role mapping for one user/principal.\n\nThis operation can fail for the following reasons:\n\n* No role mapping for the principalId exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'updateRoleMapping',
    },
  })
  .delete('/admin/roleMappings/:principalId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteRoleMappingParams,
    response: { 204: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Admin'],
      summary: 'Delete a role mapping',
      description:
        'Deletes a single role mapping, effectively denying access to a user/principal.\n\nThis operation can fail for the following reasons:\n\n* No role mapping for the principalId exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'deleteRoleMapping',
    },
  })
  .get('/admin/roleMappings', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.listRoleMappingsResponse200,
      401: 'AuthError',
      403: 'AuthError',
      500: 'Error',
    },
    detail: {
      tags: ['Admin'],
      summary: 'List all role mappings',
      description:
        'Gets a list of all role mappings configured in the registry (if any).\n\nThis operation can fail for the following reasons:\n\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'listRoleMappings',
    },
  })
  .post('/admin/roleMappings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RoleMapping',
    response: { 204: t.Void(), 401: 'AuthError', 403: 'AuthError', 500: 'Error' },
    detail: {
      tags: ['Admin'],
      summary: 'Create a new role mapping',
      description:
        'Creates a new mapping between a user/principal and a role.\n\nThis operation can fail for the following reasons:\n\n* A server error occurred (HTTP error `500`)\n\n',
      operationId: 'createRoleMapping',
    },
  })
  .get('/admin/config/properties', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.listConfigPropertiesResponse200,
      401: 'AuthError',
      403: 'AuthError',
      500: 'Error',
    },
    detail: {
      tags: ['Admin'],
      summary: 'List all configuration properties',
      description:
        'Returns a list of all configuration properties that have been set.  The list is not paged.\n\nThis operation may fail for one of the following reasons:\n\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'listConfigProperties',
    },
  })
  .get('/admin/config/properties/:propertyName', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getConfigPropertyParams,
    response: {
      200: 'ConfigurationProperty',
      401: 'AuthError',
      403: 'AuthError',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Admin'],
      summary: 'Get configuration property value',
      description:
        'Returns the value of a single configuration property.\n\nThis operation may fail for one of the following reasons:\n\n* Property not found or not configured (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'getConfigProperty',
    },
  })
  .put('/admin/config/properties/:propertyName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.updateConfigPropertyParams,
    body: 'UpdateConfigurationProperty',
    response: { 204: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Admin'],
      summary: 'Update a configuration property',
      description:
        'Updates the value of a single configuration property.\n\nThis operation may fail for one of the following reasons:\n\n* Property not found or not configured (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'updateConfigProperty',
    },
  })
  .delete('/admin/config/properties/:propertyName', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.resetConfigPropertyParams,
    response: { 204: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Admin'],
      summary: 'Reset a configuration property',
      description:
        'Resets the value of a single configuration property.  This will return the property to\nits default value (see external documentation for supported properties and their default\nvalues).\n\nThis operation may fail for one of the following reasons:\n\n* Property not found or not configured (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'resetConfigProperty',
    },
  })
