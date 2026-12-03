import { Elysia, t } from 'elysia'
import { OrganizationsModel } from './model'

export const organizations = new Elysia()
  .get('/organizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrganizationsModel.getOrganizationsQuery,
    response: { 200: OrganizationsModel.getOrganizationsResponse200 },
    detail: {
      tags: ['organizations', 'configure'],
      summary: 'List the organizations that the user has privileges on',
      description: 'List the organizations that the user has privileges on',
      operationId: 'getOrganizations',
    },
  })
  .post('/organizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: OrganizationsModel.createOrganizationBody,
    response: { 201: OrganizationsModel.createOrganizationResponse201 },
    detail: {
      tags: ['organizations', 'configure'],
      summary: 'Create a new organization',
      description: 'Create a new organization',
      operationId: 'createOrganization',
    },
  })
  .get('/organizations/:organizationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationParams,
    response: { 200: OrganizationsModel.getOrganizationResponse200 },
    detail: {
      tags: ['organizations', 'configure'],
      summary: 'Return an organization',
      description: 'Return an organization',
      operationId: 'getOrganization',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/organizations/:organizationId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationParams,
    body: OrganizationsModel.updateOrganizationBody,
    response: { 200: OrganizationsModel.updateOrganizationResponse200 },
    detail: {
      tags: ['organizations', 'configure'],
      summary: 'Update an organization',
      description: 'Update an organization',
      operationId: 'updateOrganization',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .delete('/organizations/:organizationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations', 'configure'],
      summary: 'Delete an organization',
      description: 'Delete an organization',
      operationId: 'deleteOrganization',
    },
  })
  .get('/organizations/:organizationId/actionBatches', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationActionBatchesParams,
    query: OrganizationsModel.getOrganizationActionBatchesQuery,
    response: { 200: OrganizationsModel.getOrganizationActionBatchesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'actionBatches'],
      summary: 'Return the list of action batches in the organization',
      description: 'Return the list of action batches in the organization',
      operationId: 'getOrganizationActionBatches',
    },
  })
  .post('/organizations/:organizationId/actionBatches', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationActionBatchParams,
    body: OrganizationsModel.createOrganizationActionBatchBody,
    response: { 201: OrganizationsModel.createOrganizationActionBatchResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'actionBatches'],
      summary: 'Create an action batch',
      description: 'Create an action batch',
      operationId: 'createOrganizationActionBatch',
      callbacks: {
        actionBatch: {
          '{$request.body#/callback/url}': {
            post: {
              requestBody: {
                required: true,
                description: 'Callback payload',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        organization: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        network: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        sentAt: { type: 'string' },
                        callbackId: { type: 'string' },
                        message: {
                          type: 'object',
                          properties: {
                            id: {
                              type: 'string',
                              description:
                                'ID of the action batch. Can be used to check the status of the action batch at /organizations/{organizationId}/actionBatches/{actionBatchId}',
                            },
                            organizationId: {
                              type: 'string',
                              description: 'ID of the organization this action batch belongs to',
                            },
                            confirmed: {
                              type: 'boolean',
                              description:
                                'Flag describing whether the action should be previewed before executing or not',
                            },
                            synchronous: {
                              type: 'boolean',
                              description:
                                'Flag describing whether actions should run synchronously or asynchronously',
                            },
                            status: {
                              type: 'object',
                              properties: {
                                completed: {
                                  type: 'boolean',
                                  description:
                                    'Flag describing whether all actions in the action batch have completed',
                                },
                                failed: {
                                  type: 'boolean',
                                  description:
                                    'Flag describing whether any actions in the action batch failed',
                                },
                                errors: {
                                  type: 'array',
                                  items: { type: 'string' },
                                  description:
                                    'List of errors encountered when running actions in the action batch',
                                },
                                createdResources: {
                                  type: 'array',
                                  items: {
                                    type: 'object',
                                    properties: {
                                      id: {
                                        type: 'string',
                                        description: 'ID of the created resource',
                                      },
                                      uri: {
                                        type: 'string',
                                        description:
                                          'URI, not including base, of the created resource',
                                      },
                                    },
                                  },
                                  description: 'Resources created as a result of this action batch',
                                },
                              },
                              required: ['createdResources'],
                              description: 'Status of action batch',
                            },
                            actions: {
                              type: 'array',
                              items: {
                                type: 'object',
                                properties: {
                                  resource: {
                                    type: 'string',
                                    description:
                                      'Unique identifier for the resource to be acted on',
                                  },
                                  operation: {
                                    type: 'string',
                                    description: 'The operation to be used by this action',
                                  },
                                  body: {
                                    type: 'object',
                                    additionalProperties: true,
                                    description:
                                      'Data provided in the body of the Action. Contents depend on the Action type',
                                  },
                                },
                                required: ['resource', 'operation'],
                              },
                              description:
                                "A set of changes made as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
                            },
                          },
                          required: ['actions'],
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                '2XX': { description: 'Your server return this code if it accepts the callback' },
              },
            },
          },
        },
      },
    },
  })
  .get('/organizations/:organizationId/actionBatches/:actionBatchId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationActionBatchParams,
    response: { 200: OrganizationsModel.getOrganizationActionBatchResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'actionBatches'],
      summary: 'Return an action batch',
      description: 'Return an action batch',
      operationId: 'getOrganizationActionBatch',
    },
  })
  .put('/organizations/:organizationId/actionBatches/:actionBatchId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationActionBatchParams,
    body: OrganizationsModel.updateOrganizationActionBatchBody,
    response: { 200: OrganizationsModel.updateOrganizationActionBatchResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'actionBatches'],
      summary: 'Update an action batch',
      description: 'Update an action batch',
      operationId: 'updateOrganizationActionBatch',
    },
  })
  .delete('/organizations/:organizationId/actionBatches/:actionBatchId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationActionBatchParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations', 'configure', 'actionBatches'],
      summary: 'Delete an action batch',
      description: 'Delete an action batch',
      operationId: 'deleteOrganizationActionBatch',
    },
  })
  .get('/organizations/:organizationId/adaptivePolicy/acls', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationAdaptivePolicyAclsParams,
    response: { 200: OrganizationsModel.getOrganizationAdaptivePolicyAclsResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'adaptivePolicy', 'acls'],
      summary: 'List adaptive policy ACLs in a organization',
      description: 'List adaptive policy ACLs in a organization',
      operationId: 'getOrganizationAdaptivePolicyAcls',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/adaptivePolicy/acls', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationAdaptivePolicyAclParams,
    body: OrganizationsModel.createOrganizationAdaptivePolicyAclBody,
    response: { 200: OrganizationsModel.createOrganizationAdaptivePolicyAclResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'adaptivePolicy', 'acls'],
      summary: 'Creates new adaptive policy ACL',
      description: 'Creates new adaptive policy ACL',
      operationId: 'createOrganizationAdaptivePolicyAcl',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/adaptivePolicy/acls/:aclId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationAdaptivePolicyAclParams,
    response: { 200: OrganizationsModel.getOrganizationAdaptivePolicyAclResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'adaptivePolicy', 'acls'],
      summary: 'Returns the adaptive policy ACL information',
      description: 'Returns the adaptive policy ACL information',
      operationId: 'getOrganizationAdaptivePolicyAcl',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/organizations/:organizationId/adaptivePolicy/acls/:aclId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationAdaptivePolicyAclParams,
    body: OrganizationsModel.updateOrganizationAdaptivePolicyAclBody,
    response: { 200: OrganizationsModel.updateOrganizationAdaptivePolicyAclResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'adaptivePolicy', 'acls'],
      summary: 'Updates an adaptive policy ACL',
      description: 'Updates an adaptive policy ACL',
      operationId: 'updateOrganizationAdaptivePolicyAcl',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .delete('/organizations/:organizationId/adaptivePolicy/acls/:aclId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationAdaptivePolicyAclParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations', 'configure', 'adaptivePolicy', 'acls'],
      summary: 'Deletes the specified adaptive policy ACL',
      description:
        'Deletes the specified adaptive policy ACL. Note this adaptive policy ACL will also be removed from policies using it.',
      operationId: 'deleteOrganizationAdaptivePolicyAcl',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/adaptivePolicy/groups', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationAdaptivePolicyGroupsParams,
    response: { 200: OrganizationsModel.getOrganizationAdaptivePolicyGroupsResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'adaptivePolicy', 'groups'],
      summary: 'List adaptive policy groups in a organization',
      description: 'List adaptive policy groups in a organization',
      operationId: 'getOrganizationAdaptivePolicyGroups',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/adaptivePolicy/groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationAdaptivePolicyGroupParams,
    body: OrganizationsModel.createOrganizationAdaptivePolicyGroupBody,
    response: { 201: OrganizationsModel.createOrganizationAdaptivePolicyGroupResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'adaptivePolicy', 'groups'],
      summary: 'Creates a new adaptive policy group',
      description: 'Creates a new adaptive policy group',
      operationId: 'createOrganizationAdaptivePolicyGroup',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/adaptivePolicy/groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationAdaptivePolicyGroupParams,
    response: { 200: OrganizationsModel.getOrganizationAdaptivePolicyGroupResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'adaptivePolicy', 'groups'],
      summary: 'Returns an adaptive policy group',
      description: 'Returns an adaptive policy group',
      operationId: 'getOrganizationAdaptivePolicyGroup',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/organizations/:organizationId/adaptivePolicy/groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationAdaptivePolicyGroupParams,
    body: OrganizationsModel.updateOrganizationAdaptivePolicyGroupBody,
    response: { 200: OrganizationsModel.updateOrganizationAdaptivePolicyGroupResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'adaptivePolicy', 'groups'],
      summary: 'Updates an adaptive policy group',
      description:
        'Updates an adaptive policy group. If updating "Infrastructure", only the SGT is allowed. Cannot update "Unknown".',
      operationId: 'updateOrganizationAdaptivePolicyGroup',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .delete('/organizations/:organizationId/adaptivePolicy/groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationAdaptivePolicyGroupParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations', 'configure', 'adaptivePolicy', 'groups'],
      summary:
        'Deletes the specified adaptive policy group and any associated policies and references',
      description:
        'Deletes the specified adaptive policy group and any associated policies and references',
      operationId: 'deleteOrganizationAdaptivePolicyGroup',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/adaptivePolicy/overview', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationAdaptivePolicyOverviewParams,
    response: { 200: OrganizationsModel.getOrganizationAdaptivePolicyOverviewResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'adaptivePolicy', 'overview'],
      summary: 'Returns adaptive policy aggregate statistics for an organization',
      description: 'Returns adaptive policy aggregate statistics for an organization',
      operationId: 'getOrganizationAdaptivePolicyOverview',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .get('/organizations/:organizationId/adaptivePolicy/policies', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationAdaptivePolicyPoliciesParams,
    response: { 200: OrganizationsModel.getOrganizationAdaptivePolicyPoliciesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'adaptivePolicy', 'policies'],
      summary: 'List adaptive policies in an organization',
      description: 'List adaptive policies in an organization',
      operationId: 'getOrganizationAdaptivePolicyPolicies',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/adaptivePolicy/policies', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationAdaptivePolicyPolicyParams,
    body: OrganizationsModel.createOrganizationAdaptivePolicyPolicyBody,
    response: { 201: OrganizationsModel.createOrganizationAdaptivePolicyPolicyResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'adaptivePolicy', 'policies'],
      summary: 'Add an Adaptive Policy',
      description: 'Add an Adaptive Policy',
      operationId: 'createOrganizationAdaptivePolicyPolicy',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/adaptivePolicy/policies/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationAdaptivePolicyPolicyParams,
    response: { 200: OrganizationsModel.getOrganizationAdaptivePolicyPolicyResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'adaptivePolicy', 'policies'],
      summary: 'Return an adaptive policy',
      description: 'Return an adaptive policy',
      operationId: 'getOrganizationAdaptivePolicyPolicy',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/organizations/:organizationId/adaptivePolicy/policies/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationAdaptivePolicyPolicyParams,
    body: OrganizationsModel.updateOrganizationAdaptivePolicyPolicyBody,
    response: { 200: OrganizationsModel.updateOrganizationAdaptivePolicyPolicyResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'adaptivePolicy', 'policies'],
      summary: 'Update an Adaptive Policy',
      description: 'Update an Adaptive Policy',
      operationId: 'updateOrganizationAdaptivePolicyPolicy',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .delete('/organizations/:organizationId/adaptivePolicy/policies/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationAdaptivePolicyPolicyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations', 'configure', 'adaptivePolicy', 'policies'],
      summary: 'Delete an Adaptive Policy',
      description: 'Delete an Adaptive Policy',
      operationId: 'deleteOrganizationAdaptivePolicyPolicy',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/adaptivePolicy/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationAdaptivePolicySettingsParams,
    response: { 200: OrganizationsModel.getOrganizationAdaptivePolicySettingsResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'adaptivePolicy', 'settings'],
      summary: 'Returns global adaptive policy settings in an organization',
      description: 'Returns global adaptive policy settings in an organization',
      operationId: 'getOrganizationAdaptivePolicySettings',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/organizations/:organizationId/adaptivePolicy/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationAdaptivePolicySettingsParams,
    body: OrganizationsModel.updateOrganizationAdaptivePolicySettingsBody,
    response: { 200: OrganizationsModel.updateOrganizationAdaptivePolicySettingsResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'adaptivePolicy', 'settings'],
      summary: 'Update global adaptive policy settings',
      description: 'Update global adaptive policy settings',
      operationId: 'updateOrganizationAdaptivePolicySettings',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/admins', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationAdminsParams,
    query: OrganizationsModel.getOrganizationAdminsQuery,
    response: { 200: OrganizationsModel.getOrganizationAdminsResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'admins'],
      summary: 'List the dashboard administrators in this organization',
      description: 'List the dashboard administrators in this organization',
      operationId: 'getOrganizationAdmins',
      security: [{ oauth2: ['dashboard:iam:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/admins', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationAdminParams,
    body: OrganizationsModel.createOrganizationAdminBody,
    response: { 201: OrganizationsModel.createOrganizationAdminResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'admins'],
      summary: 'Create a new dashboard administrator',
      description: 'Create a new dashboard administrator',
      operationId: 'createOrganizationAdmin',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .put('/organizations/:organizationId/admins/:adminId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationAdminParams,
    body: OrganizationsModel.updateOrganizationAdminBody,
    response: { 200: OrganizationsModel.updateOrganizationAdminResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'admins'],
      summary: 'Update an administrator',
      description: 'Update an administrator',
      operationId: 'updateOrganizationAdmin',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .delete('/organizations/:organizationId/admins/:adminId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationAdminParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations', 'configure', 'admins'],
      summary: 'Revoke all access for a dashboard administrator within this organization',
      description: 'Revoke all access for a dashboard administrator within this organization',
      operationId: 'deleteOrganizationAdmin',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/alerts/profiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationAlertsProfilesParams,
    response: { 200: OrganizationsModel.getOrganizationAlertsProfilesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'alerts', 'profiles'],
      summary: 'List all organization-wide alert configurations',
      description: 'List all organization-wide alert configurations',
      operationId: 'getOrganizationAlertsProfiles',
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
    },
  })
  .post('/organizations/:organizationId/alerts/profiles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationAlertsProfileParams,
    body: OrganizationsModel.createOrganizationAlertsProfileBody,
    response: { 201: OrganizationsModel.createOrganizationAlertsProfileResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'alerts', 'profiles'],
      summary: 'Create an organization-wide alert configuration',
      description: 'Create an organization-wide alert configuration',
      operationId: 'createOrganizationAlertsProfile',
      security: [{ oauth2: ['sdwan:telemetry:write'] }],
    },
  })
  .put('/organizations/:organizationId/alerts/profiles/:alertConfigId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationAlertsProfileParams,
    body: OrganizationsModel.updateOrganizationAlertsProfileBody,
    response: { 200: OrganizationsModel.updateOrganizationAlertsProfileResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'alerts', 'profiles'],
      summary: 'Update an organization-wide alert config',
      description: 'Update an organization-wide alert config',
      operationId: 'updateOrganizationAlertsProfile',
      security: [{ oauth2: ['sdwan:telemetry:write'] }],
    },
  })
  .delete('/organizations/:organizationId/alerts/profiles/:alertConfigId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationAlertsProfileParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations', 'configure', 'alerts', 'profiles'],
      summary: 'Removes an organization-wide alert config',
      description: 'Removes an organization-wide alert config',
      operationId: 'deleteOrganizationAlertsProfile',
      security: [{ oauth2: ['sdwan:telemetry:write'] }],
    },
  })
  .get(
    '/organizations/:organizationId/api/rest/provisioning/pipelines',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApiRestProvisioningPipelinesParams,
      query: OrganizationsModel.getOrganizationApiRestProvisioningPipelinesQuery,
      response: { 200: OrganizationsModel.getOrganizationApiRestProvisioningPipelinesResponse200 },
      detail: {
        tags: ['organizations', 'configure', 'api', 'rest', 'provisioning', 'pipelines'],
        summary: 'List pipelines with operation and status metadata, sorted by pipeline ID',
        description:
          'List pipelines with operation and status metadata, sorted by pipeline ID. Pipeline IDs are assigned in creation order, so newer pipelines are returned first by default; sortOrder controls that ID order. Optional status and timespan filtering can limit the result set.',
        operationId: 'getOrganizationApiRestProvisioningPipelines',
      },
    },
  )
  .get(
    '/organizations/:organizationId/api/rest/provisioning/pipelines/jobs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApiRestProvisioningPipelinesJobsParams,
      query: OrganizationsModel.getOrganizationApiRestProvisioningPipelinesJobsQuery,
      response: {
        200: OrganizationsModel.getOrganizationApiRestProvisioningPipelinesJobsResponse200,
      },
      detail: {
        tags: ['organizations', 'configure', 'api', 'rest', 'provisioning', 'pipelines', 'jobs'],
        summary: 'List pipeline jobs, with optional status filtering',
        description: 'List pipeline jobs, with optional status filtering',
        operationId: 'getOrganizationApiRestProvisioningPipelinesJobs',
      },
    },
  )
  .get(
    '/organizations/:organizationId/api/rest/provisioning/pipelines/jobs/overviews/byPipeline',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationApiRestProvisioningPipelinesJobsOverviewsByPipelineParams,
      query:
        OrganizationsModel.getOrganizationApiRestProvisioningPipelinesJobsOverviewsByPipelineQuery,
      response: {
        200: OrganizationsModel.getOrganizationApiRestProvisioningPipelinesJobsOverviewsByPipelineResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'configure',
          'api',
          'rest',
          'provisioning',
          'pipelines',
          'jobs',
          'overviews',
          'byPipeline',
        ],
        summary: 'Retrieves pipeline overviews with aggregated job status counts',
        description: 'Retrieves pipeline overviews with aggregated job status counts',
        operationId: 'getOrganizationApiRestProvisioningPipelinesJobsOverviewsByPipeline',
      },
    },
  )
  .get('/organizations/:organizationId/apiRequests', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationApiRequestsParams,
    query: OrganizationsModel.getOrganizationApiRequestsQuery,
    response: { 200: OrganizationsModel.getOrganizationApiRequestsResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'apiRequests'],
      summary: 'List the API requests made by an organization',
      description: 'List the API requests made by an organization',
      operationId: 'getOrganizationApiRequests',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/organizations/:organizationId/apiRequests/overview', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationApiRequestsOverviewParams,
    query: OrganizationsModel.getOrganizationApiRequestsOverviewQuery,
    response: { 200: OrganizationsModel.getOrganizationApiRequestsOverviewResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'apiRequests', 'overview'],
      summary: 'Return an aggregated overview of API requests data',
      description: 'Return an aggregated overview of API requests data',
      operationId: 'getOrganizationApiRequestsOverview',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/apiRequests/overview/responseCodes/byInterval',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApiRequestsOverviewResponseCodesByIntervalParams,
      query: OrganizationsModel.getOrganizationApiRequestsOverviewResponseCodesByIntervalQuery,
      response: {
        200: OrganizationsModel.getOrganizationApiRequestsOverviewResponseCodesByIntervalResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'monitor',
          'apiRequests',
          'overview',
          'responseCodes',
          'byInterval',
        ],
        summary: "Tracks organizations' API requests by response code across a given time period",
        description:
          "Tracks organizations' API requests by response code across a given time period",
        operationId: 'getOrganizationApiRequestsOverviewResponseCodesByInterval',
        security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/interfaces/l3',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceDevicesInterfacesL3Params,
      query: OrganizationsModel.getOrganizationApplianceDevicesInterfacesL3Query,
      response: { 200: OrganizationsModel.getOrganizationApplianceDevicesInterfacesL3Response200 },
      detail: {
        tags: ['appliance', 'configure', 'devices', 'interfaces', 'l3'],
        summary: 'List L3 interfaces across networks for the organization',
        description: 'List L3 interfaces across networks for the organization',
        operationId: 'getOrganizationApplianceDevicesInterfacesL3',
      },
    },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/interfaces/ports/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceDevicesInterfacesPortsByDeviceParams,
      query: OrganizationsModel.getOrganizationApplianceDevicesInterfacesPortsByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceDevicesInterfacesPortsByDeviceResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'devices', 'interfaces', 'ports', 'byDevice'],
        summary: 'Returns port configurations for appliances in a given organization',
        description: 'Returns port configurations for appliances in a given organization',
        operationId: 'getOrganizationApplianceDevicesInterfacesPortsByDevice',
      },
    },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/interfaces/ports/profiles/assignments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationApplianceDevicesInterfacesPortsProfilesAssignmentsParams,
      query:
        OrganizationsModel.getOrganizationApplianceDevicesInterfacesPortsProfilesAssignmentsQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceDevicesInterfacesPortsProfilesAssignmentsResponse200,
      },
      detail: {
        tags: [
          'appliance',
          'configure',
          'devices',
          'interfaces',
          'ports',
          'profiles',
          'assignments',
        ],
        summary: 'Returns MX port profile assignments',
        description:
          'Returns MX port profile assignments. Port profiles are for reusable LAN configuration and they can be assigned on the org-wide port profiles page.',
        operationId: 'getOrganizationApplianceDevicesInterfacesPortsProfilesAssignments',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/ports/transceivers/readings/history/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationApplianceDevicesPortsTransceiversReadingsHistoryByDeviceParams,
      query:
        OrganizationsModel.getOrganizationApplianceDevicesPortsTransceiversReadingsHistoryByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceDevicesPortsTransceiversReadingsHistoryByDeviceResponse200,
      },
      detail: {
        tags: [
          'appliance',
          'monitor',
          'devices',
          'ports',
          'transceivers',
          'readings',
          'history',
          'byDevice',
        ],
        summary:
          'Return time-series digital optical monitoring (DOM) readings for ports on each DOM-enabled Catalyst appliance in an organization.',
        description:
          'Return time-series digital optical monitoring (DOM) readings for ports on each DOM-enabled Catalyst appliance in an organization.',
        operationId: 'getOrganizationApplianceDevicesPortsTransceiversReadingsHistoryByDevice',
        security: [{ oauth2: ['sdwan:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/redundancy/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceDevicesRedundancyByNetworkParams,
      query: OrganizationsModel.getOrganizationApplianceDevicesRedundancyByNetworkQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceDevicesRedundancyByNetworkResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'devices', 'redundancy', 'byNetwork'],
        summary: 'Return MX warm spare settings',
        description: 'Return MX warm spare settings',
        operationId: 'getOrganizationApplianceDevicesRedundancyByNetwork',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/appliance/dns/local/profiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationApplianceDnsLocalProfilesParams,
    query: OrganizationsModel.getOrganizationApplianceDnsLocalProfilesQuery,
    response: { 200: OrganizationsModel.getOrganizationApplianceDnsLocalProfilesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'dns', 'local', 'profiles'],
      summary: 'Fetch the local DNS profiles used in the organization',
      description: 'Fetch the local DNS profiles used in the organization',
      operationId: 'getOrganizationApplianceDnsLocalProfiles',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/appliance/dns/local/profiles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationApplianceDnsLocalProfileParams,
    body: OrganizationsModel.createOrganizationApplianceDnsLocalProfileBody,
    response: { 201: OrganizationsModel.createOrganizationApplianceDnsLocalProfileResponse201 },
    detail: {
      tags: ['appliance', 'configure', 'dns', 'local', 'profiles'],
      summary: 'Create a new local DNS profile',
      description: 'Create a new local DNS profile',
      operationId: 'createOrganizationApplianceDnsLocalProfile',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get(
    '/organizations/:organizationId/appliance/dns/local/profiles/assignments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceDnsLocalProfilesAssignmentsParams,
      query: OrganizationsModel.getOrganizationApplianceDnsLocalProfilesAssignmentsQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceDnsLocalProfilesAssignmentsResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'dns', 'local', 'profiles', 'assignments'],
        summary: 'Fetch the local DNS profile assignments in the organization',
        description: 'Fetch the local DNS profile assignments in the organization',
        operationId: 'getOrganizationApplianceDnsLocalProfilesAssignments',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/profiles/assignments/bulkCreate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.bulkOrganizationApplianceDnsLocalProfilesAssignmentsCreateParams,
      body: OrganizationsModel.bulkOrganizationApplianceDnsLocalProfilesAssignmentsCreateBody,
      response: {
        200: OrganizationsModel.bulkOrganizationApplianceDnsLocalProfilesAssignmentsCreateResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'dns', 'local', 'profiles', 'assignments'],
        summary: 'Assign the local DNS profile to networks in the organization',
        description: 'Assign the local DNS profile to networks in the organization',
        operationId: 'bulkOrganizationApplianceDnsLocalProfilesAssignmentsCreate',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/profiles/assignments/bulkDelete',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.createOrganizationApplianceDnsLocalProfilesAssignmentsBulkDeleteParams,
      body: OrganizationsModel.createOrganizationApplianceDnsLocalProfilesAssignmentsBulkDeleteBody,
      response: {
        200: OrganizationsModel.createOrganizationApplianceDnsLocalProfilesAssignmentsBulkDeleteResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'dns', 'local', 'profiles', 'assignments', 'bulkDelete'],
        summary: 'Unassign the local DNS profile to networks in the organization',
        description: 'Unassign the local DNS profile to networks in the organization',
        operationId: 'createOrganizationApplianceDnsLocalProfilesAssignmentsBulkDelete',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .put(
    '/organizations/:organizationId/appliance/dns/local/profiles/:profileId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationApplianceDnsLocalProfileParams,
      body: OrganizationsModel.updateOrganizationApplianceDnsLocalProfileBody,
      response: { 200: OrganizationsModel.updateOrganizationApplianceDnsLocalProfileResponse200 },
      detail: {
        tags: ['appliance', 'configure', 'dns', 'local', 'profiles'],
        summary: 'Update a local DNS profile',
        description: 'Update a local DNS profile',
        operationId: 'updateOrganizationApplianceDnsLocalProfile',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/appliance/dns/local/profiles/:profileId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationApplianceDnsLocalProfileParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['appliance', 'configure', 'dns', 'local', 'profiles'],
        summary: 'Deletes a local DNS profile',
        description: 'Deletes a local DNS profile',
        operationId: 'deleteOrganizationApplianceDnsLocalProfile',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .get('/organizations/:organizationId/appliance/dns/local/records', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationApplianceDnsLocalRecordsParams,
    query: OrganizationsModel.getOrganizationApplianceDnsLocalRecordsQuery,
    response: { 200: OrganizationsModel.getOrganizationApplianceDnsLocalRecordsResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'dns', 'local', 'records'],
      summary: 'Fetch the DNS records used in local DNS profiles',
      description: 'Fetch the DNS records used in local DNS profiles',
      operationId: 'getOrganizationApplianceDnsLocalRecords',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/appliance/dns/local/records', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationApplianceDnsLocalRecordParams,
    body: OrganizationsModel.createOrganizationApplianceDnsLocalRecordBody,
    response: { 201: OrganizationsModel.createOrganizationApplianceDnsLocalRecordResponse201 },
    detail: {
      tags: ['appliance', 'configure', 'dns', 'local', 'records'],
      summary: 'Create a new local DNS record',
      description: 'Create a new local DNS record',
      operationId: 'createOrganizationApplianceDnsLocalRecord',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .put(
    '/organizations/:organizationId/appliance/dns/local/records/:recordId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationApplianceDnsLocalRecordParams,
      body: OrganizationsModel.updateOrganizationApplianceDnsLocalRecordBody,
      response: { 200: OrganizationsModel.updateOrganizationApplianceDnsLocalRecordResponse200 },
      detail: {
        tags: ['appliance', 'configure', 'dns', 'local', 'records'],
        summary: 'Updates a local DNS record',
        description: 'Updates a local DNS record',
        operationId: 'updateOrganizationApplianceDnsLocalRecord',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/appliance/dns/local/records/:recordId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationApplianceDnsLocalRecordParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['appliance', 'configure', 'dns', 'local', 'records'],
        summary: 'Deletes a local DNS record',
        description: 'Deletes a local DNS record',
        operationId: 'deleteOrganizationApplianceDnsLocalRecord',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .get('/organizations/:organizationId/appliance/dns/split/profiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationApplianceDnsSplitProfilesParams,
    query: OrganizationsModel.getOrganizationApplianceDnsSplitProfilesQuery,
    response: { 200: OrganizationsModel.getOrganizationApplianceDnsSplitProfilesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'dns', 'split', 'profiles'],
      summary: 'Fetch the split DNS profiles used in the organization',
      description: 'Fetch the split DNS profiles used in the organization',
      operationId: 'getOrganizationApplianceDnsSplitProfiles',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/appliance/dns/split/profiles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationApplianceDnsSplitProfileParams,
    body: OrganizationsModel.createOrganizationApplianceDnsSplitProfileBody,
    response: { 201: OrganizationsModel.createOrganizationApplianceDnsSplitProfileResponse201 },
    detail: {
      tags: ['appliance', 'configure', 'dns', 'split', 'profiles'],
      summary: 'Create a new split DNS profile',
      description: 'Create a new split DNS profile',
      operationId: 'createOrganizationApplianceDnsSplitProfile',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get(
    '/organizations/:organizationId/appliance/dns/split/profiles/assignments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceDnsSplitProfilesAssignmentsParams,
      query: OrganizationsModel.getOrganizationApplianceDnsSplitProfilesAssignmentsQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceDnsSplitProfilesAssignmentsResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'dns', 'split', 'profiles', 'assignments'],
        summary: 'Fetch the split DNS profile assignments in the organization',
        description: 'Fetch the split DNS profile assignments in the organization',
        operationId: 'getOrganizationApplianceDnsSplitProfilesAssignments',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/split/profiles/assignments/bulkCreate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.createOrganizationApplianceDnsSplitProfilesAssignmentsBulkCreateParams,
      body: OrganizationsModel.createOrganizationApplianceDnsSplitProfilesAssignmentsBulkCreateBody,
      response: {
        200: OrganizationsModel.createOrganizationApplianceDnsSplitProfilesAssignmentsBulkCreateResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'dns', 'split', 'profiles', 'assignments', 'bulkCreate'],
        summary: 'Assign the split DNS profile to networks in the organization',
        description: 'Assign the split DNS profile to networks in the organization',
        operationId: 'createOrganizationApplianceDnsSplitProfilesAssignmentsBulkCreate',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/split/profiles/assignments/bulkDelete',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.createOrganizationApplianceDnsSplitProfilesAssignmentsBulkDeleteParams,
      body: OrganizationsModel.createOrganizationApplianceDnsSplitProfilesAssignmentsBulkDeleteBody,
      response: {
        200: OrganizationsModel.createOrganizationApplianceDnsSplitProfilesAssignmentsBulkDeleteResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'dns', 'split', 'profiles', 'assignments', 'bulkDelete'],
        summary: 'Unassign the split DNS profile to networks in the organization',
        description: 'Unassign the split DNS profile to networks in the organization',
        operationId: 'createOrganizationApplianceDnsSplitProfilesAssignmentsBulkDelete',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .put(
    '/organizations/:organizationId/appliance/dns/split/profiles/:profileId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationApplianceDnsSplitProfileParams,
      body: OrganizationsModel.updateOrganizationApplianceDnsSplitProfileBody,
      response: { 200: OrganizationsModel.updateOrganizationApplianceDnsSplitProfileResponse200 },
      detail: {
        tags: ['appliance', 'configure', 'dns', 'split', 'profiles'],
        summary: 'Update a split DNS profile',
        description: 'Update a split DNS profile',
        operationId: 'updateOrganizationApplianceDnsSplitProfile',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/appliance/dns/split/profiles/:profileId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationApplianceDnsSplitProfileParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['appliance', 'configure', 'dns', 'split', 'profiles'],
        summary: 'Deletes a split DNS profile',
        description: 'Deletes a split DNS profile',
        operationId: 'deleteOrganizationApplianceDnsSplitProfile',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/appliance/firewall/multicastForwarding/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceFirewallMulticastForwardingByNetworkParams,
      query: OrganizationsModel.getOrganizationApplianceFirewallMulticastForwardingByNetworkQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceFirewallMulticastForwardingByNetworkResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'firewall', 'multicastForwarding', 'byNetwork'],
        summary: 'List Static Multicasting forwarding settings for MX networks',
        description: 'List Static Multicasting forwarding settings for MX networks',
        operationId: 'getOrganizationApplianceFirewallMulticastForwardingByNetwork',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/appliance/interfaces/packets/overviews/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceInterfacesPacketsOverviewsByDeviceParams,
      query: OrganizationsModel.getOrganizationApplianceInterfacesPacketsOverviewsByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceInterfacesPacketsOverviewsByDeviceResponse200,
      },
      detail: {
        tags: ['appliance', 'monitor', 'interfaces', 'packets', 'overviews', 'byDevice'],
        summary:
          'Returns packet counter overviews for all interfaces on Secure Routers in the organization, including totals and average rates by packet type over the requested timespan.',
        description:
          'Returns packet counter overviews for all interfaces on Secure Routers in the organization, including totals and average rates by packet type over the requested timespan.',
        operationId: 'getOrganizationApplianceInterfacesPacketsOverviewsByDevice',
        security: [{ oauth2: ['sdwan:telemetry:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/appliance/routing/vrfs/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationApplianceRoutingVrfsSettingsParams,
    response: { 200: OrganizationsModel.getOrganizationApplianceRoutingVrfsSettingsResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'routing', 'vrfs', 'settings'],
      summary: 'Return the VRF setting for an organization.',
      description: 'Return the VRF setting for an organization.',
      operationId: 'getOrganizationApplianceRoutingVrfsSettings',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/organizations/:organizationId/appliance/routing/vrfs/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationApplianceRoutingVrfsSettingsParams,
    body: OrganizationsModel.updateOrganizationApplianceRoutingVrfsSettingsBody,
    response: { 200: OrganizationsModel.updateOrganizationApplianceRoutingVrfsSettingsResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'routing', 'vrfs', 'settings'],
      summary: 'Update the VRF setting for an organization.',
      description: 'Update the VRF setting for an organization.',
      operationId: 'updateOrganizationApplianceRoutingVrfsSettings',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/appliance/security/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationApplianceSecurityEventsParams,
    query: OrganizationsModel.getOrganizationApplianceSecurityEventsQuery,
    response: { 200: OrganizationsModel.getOrganizationApplianceSecurityEventsResponse200 },
    detail: {
      tags: ['appliance', 'monitor', 'security', 'events'],
      summary: 'List the security events for an organization',
      description: 'List the security events for an organization',
      operationId: 'getOrganizationApplianceSecurityEvents',
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/appliance/security/httpsInspection/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceSecurityHttpsInspectionByNetworkParams,
      query: OrganizationsModel.getOrganizationApplianceSecurityHttpsInspectionByNetworkQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceSecurityHttpsInspectionByNetworkResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'security', 'httpsInspection', 'byNetwork'],
        summary:
          'List HTTPS inspection status and configuration for appliances in the organization.',
        description:
          'List HTTPS inspection status and configuration for appliances in the organization.',
        operationId: 'getOrganizationApplianceSecurityHttpsInspectionByNetwork',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/appliance/security/httpsi', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.httpsiOrganizationApplianceSecurityParams,
    response: { 200: OrganizationsModel.httpsiOrganizationApplianceSecurityResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'security'],
      summary:
        'Retrieve the HTTPS Inspection state for all security appliances in an organization.',
      description:
        'Retrieve the HTTPS Inspection state for all security appliances in an organization.',
      operationId: 'httpsiOrganizationApplianceSecurity',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .post(
    '/organizations/:organizationId/appliance/security/httpsi/certificates',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.certificatesOrganizationApplianceSecurityHttpsiParams,
      body: OrganizationsModel.certificatesOrganizationApplianceSecurityHttpsiBody,
      response: {
        200: OrganizationsModel.certificatesOrganizationApplianceSecurityHttpsiResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'security', 'httpsi'],
        summary: 'Upload an HTTPS Inspection certificate to MX devices in the same organization',
        description:
          'Upload an HTTPS Inspection certificate to MX devices in the same organization. HTTPS Inspection must be supported.',
        operationId: 'certificatesOrganizationApplianceSecurityHttpsi',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .get('/organizations/:organizationId/appliance/security/intrusion', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationApplianceSecurityIntrusionParams,
    response: { 200: OrganizationsModel.getOrganizationApplianceSecurityIntrusionResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'security', 'intrusion'],
      summary: 'Returns all supported intrusion settings for an organization',
      description: 'Returns all supported intrusion settings for an organization',
      operationId: 'getOrganizationApplianceSecurityIntrusion',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/organizations/:organizationId/appliance/security/intrusion', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationApplianceSecurityIntrusionParams,
    body: OrganizationsModel.updateOrganizationApplianceSecurityIntrusionBody,
    response: { 200: OrganizationsModel.updateOrganizationApplianceSecurityIntrusionResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'security', 'intrusion'],
      summary: 'Sets supported intrusion settings for an organization',
      description: 'Sets supported intrusion settings for an organization',
      operationId: 'updateOrganizationApplianceSecurityIntrusion',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/policies',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceSecurityIntrusionPoliciesParams,
      query: OrganizationsModel.getOrganizationApplianceSecurityIntrusionPoliciesQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceSecurityIntrusionPoliciesResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'security', 'intrusion', 'policies'],
        summary:
          'List the intrusion policies configured for an organization along with base policies.',
        description:
          'List the intrusion policies configured for an organization along with base policies.',
        operationId: 'getOrganizationApplianceSecurityIntrusionPolicies',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.createOrganizationApplianceSecurityIntrusionPolicyParams,
      body: OrganizationsModel.createOrganizationApplianceSecurityIntrusionPolicyBody,
      response: {
        201: OrganizationsModel.createOrganizationApplianceSecurityIntrusionPolicyResponse201,
      },
      detail: {
        tags: ['appliance', 'configure', 'security', 'intrusion', 'policies'],
        summary: 'Create a new intrusion policy for the organization.',
        description: 'Create a new intrusion policy for the organization.',
        operationId: 'createOrganizationApplianceSecurityIntrusionPolicy',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/policies/overviews',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceSecurityIntrusionPoliciesOverviewsParams,
      query: OrganizationsModel.getOrganizationApplianceSecurityIntrusionPoliciesOverviewsQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceSecurityIntrusionPoliciesOverviewsResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'security', 'intrusion', 'policies', 'overviews'],
        summary: 'List counts for the intrusion and base policies configured for an organization.',
        description:
          'List counts for the intrusion and base policies configured for an organization.',
        operationId: 'getOrganizationApplianceSecurityIntrusionPoliciesOverviews',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationApplianceSecurityIntrusionPolicyParams,
      body: OrganizationsModel.updateOrganizationApplianceSecurityIntrusionPolicyBody,
      response: {
        200: OrganizationsModel.updateOrganizationApplianceSecurityIntrusionPolicyResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'security', 'intrusion', 'policies'],
        summary: 'Update a single intrusion policy for the organization.',
        description: 'Update a single intrusion policy for the organization.',
        operationId: 'updateOrganizationApplianceSecurityIntrusionPolicy',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationApplianceSecurityIntrusionPolicyParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['appliance', 'configure', 'security', 'intrusion', 'policies'],
        summary: 'Delete a single intrusion policy for the organization.',
        description: 'Delete a single intrusion policy for the organization.',
        operationId: 'deleteOrganizationApplianceSecurityIntrusionPolicy',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/ruleGroups/overrides/declare',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.declareOrganizationApplianceSecurityIntrusionPolicyRuleGroupsOverridesParams,
      body: OrganizationsModel.declareOrganizationApplianceSecurityIntrusionPolicyRuleGroupsOverridesBody,
      response: {
        200: OrganizationsModel.declareOrganizationApplianceSecurityIntrusionPolicyRuleGroupsOverridesResponse200,
      },
      detail: {
        tags: [
          'appliance',
          'configure',
          'security',
          'intrusion',
          'policies',
          'ruleGroups',
          'overrides',
        ],
        summary: 'Declare the desired rule group overrides for an intrusion policy.',
        description: 'Declare the desired rule group overrides for an intrusion policy.',
        operationId: 'declareOrganizationApplianceSecurityIntrusionPolicyRuleGroupsOverrides',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/ruleGroups/:ruleGroupId/override',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.updateOrganizationApplianceSecurityIntrusionPolicyRuleGroupOverrideParams,
      body: OrganizationsModel.updateOrganizationApplianceSecurityIntrusionPolicyRuleGroupOverrideBody,
      response: {
        200: OrganizationsModel.updateOrganizationApplianceSecurityIntrusionPolicyRuleGroupOverrideResponse200,
      },
      detail: {
        tags: [
          'appliance',
          'configure',
          'security',
          'intrusion',
          'policies',
          'ruleGroups',
          'override',
        ],
        summary: 'Update a rule group override for an intrusion policy.',
        description: 'Update a rule group override for an intrusion policy.',
        operationId: 'updateOrganizationApplianceSecurityIntrusionPolicyRuleGroupOverride',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/ruleGroups/:ruleGroupId/override',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.createOrganizationApplianceSecurityIntrusionPolicyRuleGroupOverrideParams,
      body: OrganizationsModel.createOrganizationApplianceSecurityIntrusionPolicyRuleGroupOverrideBody,
      response: {
        201: OrganizationsModel.createOrganizationApplianceSecurityIntrusionPolicyRuleGroupOverrideResponse201,
      },
      detail: {
        tags: [
          'appliance',
          'configure',
          'security',
          'intrusion',
          'policies',
          'ruleGroups',
          'override',
        ],
        summary: 'Create a rule group override for an intrusion policy.',
        description: 'Create a rule group override for an intrusion policy.',
        operationId: 'createOrganizationApplianceSecurityIntrusionPolicyRuleGroupOverride',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/rules/overrides/declare',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.declareOrganizationApplianceSecurityIntrusionPolicyRulesOverridesParams,
      body: OrganizationsModel.declareOrganizationApplianceSecurityIntrusionPolicyRulesOverridesBody,
      response: {
        200: OrganizationsModel.declareOrganizationApplianceSecurityIntrusionPolicyRulesOverridesResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'security', 'intrusion', 'policies', 'rules', 'overrides'],
        summary: 'Declare the desired rule overrides for an intrusion policy.',
        description: 'Declare the desired rule overrides for an intrusion policy.',
        operationId: 'declareOrganizationApplianceSecurityIntrusionPolicyRulesOverrides',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/rules/:ruleId/override',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.updateOrganizationApplianceSecurityIntrusionPolicyRuleOverrideParams,
      body: OrganizationsModel.updateOrganizationApplianceSecurityIntrusionPolicyRuleOverrideBody,
      response: {
        200: OrganizationsModel.updateOrganizationApplianceSecurityIntrusionPolicyRuleOverrideResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'security', 'intrusion', 'policies', 'rules', 'override'],
        summary: 'Update a rule override for an intrusion policy.',
        description: 'Update a rule override for an intrusion policy.',
        operationId: 'updateOrganizationApplianceSecurityIntrusionPolicyRuleOverride',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/rules/:ruleId/override',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.createOrganizationApplianceSecurityIntrusionPolicyRuleOverrideParams,
      body: OrganizationsModel.createOrganizationApplianceSecurityIntrusionPolicyRuleOverrideBody,
      response: {
        201: OrganizationsModel.createOrganizationApplianceSecurityIntrusionPolicyRuleOverrideResponse201,
      },
      detail: {
        tags: ['appliance', 'configure', 'security', 'intrusion', 'policies', 'rules', 'override'],
        summary: 'Create a rule override for an intrusion policy.',
        description: 'Create a rule override for an intrusion policy.',
        operationId: 'createOrganizationApplianceSecurityIntrusionPolicyRuleOverride',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceSecurityIntrusionRuleGroupsParams,
      query: OrganizationsModel.getOrganizationApplianceSecurityIntrusionRuleGroupsQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceSecurityIntrusionRuleGroupsResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'security', 'intrusion', 'ruleGroups'],
        summary: 'List the rule groups that belong to a security policy.',
        description: 'List the rule groups that belong to a security policy.',
        operationId: 'getOrganizationApplianceSecurityIntrusionRuleGroups',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups/overrides',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceSecurityIntrusionRuleGroupsOverridesParams,
      query: OrganizationsModel.getOrganizationApplianceSecurityIntrusionRuleGroupsOverridesQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceSecurityIntrusionRuleGroupsOverridesResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'security', 'intrusion', 'ruleGroups', 'overrides'],
        summary: 'List the rule group overrides configured for an intrusion policy.',
        description: 'List the rule group overrides configured for an intrusion policy.',
        operationId: 'getOrganizationApplianceSecurityIntrusionRuleGroupsOverrides',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups/overrides/:overrideId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.deleteOrganizationApplianceSecurityIntrusionRuleGroupsOverrideParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['appliance', 'configure', 'security', 'intrusion', 'ruleGroups', 'overrides'],
        summary: 'Delete a rule group override for an intrusion policy.',
        description: 'Delete a rule group override for an intrusion policy.',
        operationId: 'deleteOrganizationApplianceSecurityIntrusionRuleGroupsOverride',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups/overviews',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceSecurityIntrusionRuleGroupsOverviewsParams,
      query: OrganizationsModel.getOrganizationApplianceSecurityIntrusionRuleGroupsOverviewsQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceSecurityIntrusionRuleGroupsOverviewsResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'security', 'intrusion', 'ruleGroups', 'overviews'],
        summary:
          'List counts for the child rule groups and rules for each rule group in a security policy.',
        description:
          'List counts for the child rule groups and rules for each rule group in a security policy.',
        operationId: 'getOrganizationApplianceSecurityIntrusionRuleGroupsOverviews',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceSecurityIntrusionRulesParams,
      query: OrganizationsModel.getOrganizationApplianceSecurityIntrusionRulesQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceSecurityIntrusionRulesResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'security', 'intrusion', 'rules'],
        summary: 'List the rules that belong to a security policy.',
        description: 'List the rules that belong to a security policy.',
        operationId: 'getOrganizationApplianceSecurityIntrusionRules',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/rules/overrides',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceSecurityIntrusionRulesOverridesParams,
      query: OrganizationsModel.getOrganizationApplianceSecurityIntrusionRulesOverridesQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceSecurityIntrusionRulesOverridesResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'security', 'intrusion', 'rules', 'overrides'],
        summary: 'List the rule overrides configured for an intrusion policy.',
        description: 'List the rule overrides configured for an intrusion policy.',
        operationId: 'getOrganizationApplianceSecurityIntrusionRulesOverrides',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/appliance/security/intrusion/rules/overrides/:overrideId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationApplianceSecurityIntrusionRulesOverrideParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['appliance', 'configure', 'security', 'intrusion', 'rules', 'overrides'],
        summary: 'Delete a rule override for an intrusion policy.',
        description: 'Delete a rule override for an intrusion policy.',
        operationId: 'deleteOrganizationApplianceSecurityIntrusionRulesOverride',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/appliance/trafficShaping/vpnExclusions/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceTrafficShapingVpnExclusionsByNetworkParams,
      query: OrganizationsModel.getOrganizationApplianceTrafficShapingVpnExclusionsByNetworkQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceTrafficShapingVpnExclusionsByNetworkResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'trafficShaping', 'vpnExclusions', 'byNetwork'],
        summary: 'Display VPN exclusion rules for MX networks.',
        description: 'Display VPN exclusion rules for MX networks.',
        operationId: 'getOrganizationApplianceTrafficShapingVpnExclusionsByNetwork',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/appliance/uplink/statuses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationApplianceUplinkStatusesParams,
    query: OrganizationsModel.getOrganizationApplianceUplinkStatusesQuery,
    response: { 200: OrganizationsModel.getOrganizationApplianceUplinkStatusesResponse200 },
    detail: {
      tags: ['appliance', 'monitor', 'uplinks', 'statuses'],
      summary:
        'List the uplink status of every Meraki MX appliance, Z series appliance, and Secure Router in the organization',
      description:
        'List the uplink status of every Meraki MX appliance, Z series appliance, and Secure Router in the organization',
      operationId: 'getOrganizationApplianceUplinkStatuses',
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/appliance/uplinks/nat/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceUplinksNatByNetworkParams,
      query: OrganizationsModel.getOrganizationApplianceUplinksNatByNetworkQuery,
      response: { 200: OrganizationsModel.getOrganizationApplianceUplinksNatByNetworkResponse200 },
      detail: {
        tags: ['appliance', 'configure', 'uplinks', 'nat', 'byNetwork'],
        summary: 'Fetch uplink NAT settings of each network in the organization',
        description: 'Fetch uplink NAT settings of each network in the organization',
        operationId: 'getOrganizationApplianceUplinksNatByNetwork',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/appliance/uplinks/statuses/overview',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceUplinksStatusesOverviewParams,
      query: OrganizationsModel.getOrganizationApplianceUplinksStatusesOverviewQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceUplinksStatusesOverviewResponse200,
      },
      detail: {
        tags: ['appliance', 'monitor', 'uplinks', 'statuses', 'overview'],
        summary: 'Returns an overview of uplink statuses',
        description: 'Returns an overview of uplink statuses',
        operationId: 'getOrganizationApplianceUplinksStatusesOverview',
        security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/appliance/uplinks/usage/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceUplinksUsageByNetworkParams,
      query: OrganizationsModel.getOrganizationApplianceUplinksUsageByNetworkQuery,
      response: {
        200: OrganizationsModel.getOrganizationApplianceUplinksUsageByNetworkResponse200,
      },
      detail: {
        tags: ['appliance', 'monitor', 'uplinks', 'usage', 'byNetwork'],
        summary:
          'Get the sent and received bytes for each uplink of all MX and Z networks within an organization',
        description:
          'Get the sent and received bytes for each uplink of all MX and Z networks within an organization. If more than one device was active during the specified timespan, then the sent and received bytes will be aggregated by interface.',
        operationId: 'getOrganizationApplianceUplinksUsageByNetwork',
        security: [{ oauth2: ['sdwan:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/siteToSite/ipsec/peers/slas',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationApplianceVpnSiteToSiteIpsecPeersSlasParams,
      response: {
        200: OrganizationsModel.getOrganizationApplianceVpnSiteToSiteIpsecPeersSlasResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'vpn', 'siteToSite', 'ipsec', 'peers', 'slas'],
        summary: 'Get the list of available IPsec SLA policies for an organization',
        description: 'Get the list of available IPsec SLA policies for an organization',
        operationId: 'getOrganizationApplianceVpnSiteToSiteIpsecPeersSlas',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .put(
    '/organizations/:organizationId/appliance/vpn/siteToSite/ipsec/peers/slas',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationApplianceVpnSiteToSiteIpsecPeersSlasParams,
      body: OrganizationsModel.updateOrganizationApplianceVpnSiteToSiteIpsecPeersSlasBody,
      response: {
        200: OrganizationsModel.updateOrganizationApplianceVpnSiteToSiteIpsecPeersSlasResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'vpn', 'siteToSite', 'ipsec', 'peers', 'slas'],
        summary: 'Update the IPsec SLA policies for an organization',
        description: 'Update the IPsec SLA policies for an organization',
        operationId: 'updateOrganizationApplianceVpnSiteToSiteIpsecPeersSlas',
      },
    },
  )
  .get('/organizations/:organizationId/appliance/vpn/stats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationApplianceVpnStatsParams,
    query: OrganizationsModel.getOrganizationApplianceVpnStatsQuery,
    response: { 200: OrganizationsModel.getOrganizationApplianceVpnStatsResponse200 },
    detail: {
      tags: ['appliance', 'monitor', 'vpn', 'stats'],
      summary: 'Show VPN history stats for networks in an organization',
      description:
        'Show VPN history stats for networks in an organization. The usageSummary values are derived from 20-minute aggregate data. For accurate usageSummary values, use query windows of at least 20 minutes. Shorter or very recent windows may return 0 until aggregate data is available.',
      operationId: 'getOrganizationApplianceVpnStats',
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
    },
  })
  .get('/organizations/:organizationId/appliance/vpn/statuses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationApplianceVpnStatusesParams,
    query: OrganizationsModel.getOrganizationApplianceVpnStatusesQuery,
    response: { 200: OrganizationsModel.getOrganizationApplianceVpnStatusesResponse200 },
    detail: {
      tags: ['appliance', 'monitor', 'vpn', 'statuses'],
      summary: 'Show VPN status for networks in an organization',
      description: 'Show VPN status for networks in an organization',
      operationId: 'getOrganizationApplianceVpnStatuses',
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
    },
  })
  .get('/organizations/:organizationId/appliance/vpn/thirdPartyVPNPeers', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationApplianceVpnThirdPartyVPNPeersParams,
    response: { 200: OrganizationsModel.getOrganizationApplianceVpnThirdPartyVPNPeersResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'vpn', 'thirdPartyVPNPeers'],
      summary: 'Return the configured third-party VPN peers for an organization.',
      description: 'Return the configured third-party VPN peers for an organization.',
      operationId: 'getOrganizationApplianceVpnThirdPartyVPNPeers',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put(
    '/organizations/:organizationId/appliance/vpn/thirdPartyVPNPeers',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationApplianceVpnThirdPartyVPNPeersParams,
      body: OrganizationsModel.updateOrganizationApplianceVpnThirdPartyVPNPeersBody,
      response: {
        200: OrganizationsModel.updateOrganizationApplianceVpnThirdPartyVPNPeersResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'vpn', 'thirdPartyVPNPeers'],
        summary: 'Update the third party VPN peers for an organization',
        description:
          "Update the third party VPN peers for an organization.\n\nSubnet overlap warning: Unlike the Dashboard UI, updateOrganizationApplianceVpnThirdPartyVPNPeers does not run the org-wide subnet-overlap validation before saving changes. Requests with overlapping VPN subnets will succeed through the API, but the resulting configuration may be blocked from further edits in Dashboard until the overlaps are resolved manually. Use this endpoint only when you've already confirmed the advertised subnets are unique across the organization.\n",
        operationId: 'updateOrganizationApplianceVpnThirdPartyVPNPeers',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .get('/organizations/:organizationId/appliance/vpn/vpnFirewallRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationApplianceVpnVpnFirewallRulesParams,
    response: { 200: OrganizationsModel.getOrganizationApplianceVpnVpnFirewallRulesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'vpn', 'vpnFirewallRules'],
      summary: "Return the firewall rules for an organization's site-to-site VPN",
      description: "Return the firewall rules for an organization's site-to-site VPN",
      operationId: 'getOrganizationApplianceVpnVpnFirewallRules',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/organizations/:organizationId/appliance/vpn/vpnFirewallRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationApplianceVpnVpnFirewallRulesParams,
    body: OrganizationsModel.updateOrganizationApplianceVpnVpnFirewallRulesBody,
    response: { 200: OrganizationsModel.updateOrganizationApplianceVpnVpnFirewallRulesResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'vpn', 'vpnFirewallRules'],
      summary: "Update the firewall rules of an organization's site-to-site VPN",
      description: "Update the firewall rules of an organization's site-to-site VPN",
      operationId: 'updateOrganizationApplianceVpnVpnFirewallRules',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/assurance/alerts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationAssuranceAlertsParams,
    query: OrganizationsModel.getOrganizationAssuranceAlertsQuery,
    response: { 200: OrganizationsModel.getOrganizationAssuranceAlertsResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'alerts'],
      summary: 'Return all health alerts for an organization',
      description: 'Return all health alerts for an organization',
      operationId: 'getOrganizationAssuranceAlerts',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .post('/organizations/:organizationId/assurance/alerts/dismiss', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.dismissOrganizationAssuranceAlertsParams,
    body: OrganizationsModel.dismissOrganizationAssuranceAlertsBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations', 'monitor', 'alerts'],
      summary: 'Dismiss health alerts',
      description: 'Dismiss health alerts',
      operationId: 'dismissOrganizationAssuranceAlerts',
    },
  })
  .get('/organizations/:organizationId/assurance/alerts/overview', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationAssuranceAlertsOverviewParams,
    query: OrganizationsModel.getOrganizationAssuranceAlertsOverviewQuery,
    response: { 200: OrganizationsModel.getOrganizationAssuranceAlertsOverviewResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'alerts', 'overview'],
      summary: 'Return overview of active health alerts for an organization',
      description: 'Return overview of active health alerts for an organization',
      operationId: 'getOrganizationAssuranceAlertsOverview',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/assurance/alerts/overview/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationAssuranceAlertsOverviewByNetworkParams,
      query: OrganizationsModel.getOrganizationAssuranceAlertsOverviewByNetworkQuery,
      response: {
        200: OrganizationsModel.getOrganizationAssuranceAlertsOverviewByNetworkResponse200,
      },
      detail: {
        tags: ['organizations', 'monitor', 'alerts', 'overview', 'byNetwork'],
        summary: 'Return a Summary of Alerts grouped by network and severity',
        description: 'Return a Summary of Alerts grouped by network and severity',
        operationId: 'getOrganizationAssuranceAlertsOverviewByNetwork',
        security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview/byType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationAssuranceAlertsOverviewByTypeParams,
      query: OrganizationsModel.getOrganizationAssuranceAlertsOverviewByTypeQuery,
      response: { 200: OrganizationsModel.getOrganizationAssuranceAlertsOverviewByTypeResponse200 },
      detail: {
        tags: ['organizations', 'monitor', 'alerts', 'overview', 'byType'],
        summary: 'Return a Summary of Alerts grouped by type and severity',
        description: 'Return a Summary of Alerts grouped by type and severity',
        operationId: 'getOrganizationAssuranceAlertsOverviewByType',
        security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview/historical',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationAssuranceAlertsOverviewHistoricalParams,
      query: OrganizationsModel.getOrganizationAssuranceAlertsOverviewHistoricalQuery,
      response: {
        200: OrganizationsModel.getOrganizationAssuranceAlertsOverviewHistoricalResponse200,
      },
      detail: {
        tags: ['organizations', 'monitor', 'alerts', 'overview', 'historical'],
        summary: 'Returns historical health alert overviews',
        description: 'Returns historical health alert overviews',
        operationId: 'getOrganizationAssuranceAlertsOverviewHistorical',
      },
    },
  )
  .get('/organizations/:organizationId/assurance/alerts/profiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationAssuranceAlertsProfilesParams,
    response: { 200: OrganizationsModel.getOrganizationAssuranceAlertsProfilesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'alerts', 'profiles'],
      summary: 'List the alert profiles for this organization',
      description: 'List the alert profiles for this organization',
      operationId: 'getOrganizationAssuranceAlertsProfiles',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/assurance/alerts/profiles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationAssuranceAlertsProfileParams,
    body: OrganizationsModel.createOrganizationAssuranceAlertsProfileBody,
    response: { 201: OrganizationsModel.createOrganizationAssuranceAlertsProfileResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'alerts', 'profiles'],
      summary: 'Create an alert profile',
      description: 'Create an alert profile',
      operationId: 'createOrganizationAssuranceAlertsProfile',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .put(
    '/organizations/:organizationId/assurance/alerts/profiles/:profileId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationAssuranceAlertsProfileParams,
      body: OrganizationsModel.updateOrganizationAssuranceAlertsProfileBody,
      response: { 200: OrganizationsModel.updateOrganizationAssuranceAlertsProfileResponse200 },
      detail: {
        tags: ['organizations', 'configure', 'alerts', 'profiles'],
        summary: 'Update an alert profile',
        description: 'Update an alert profile',
        operationId: 'updateOrganizationAssuranceAlertsProfile',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/assurance/alerts/profiles/:profileId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationAssuranceAlertsProfileParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['organizations', 'configure', 'alerts', 'profiles'],
        summary: 'Delete an alert profile for this organization',
        description: 'Delete an alert profile for this organization',
        operationId: 'deleteOrganizationAssuranceAlertsProfile',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .post('/organizations/:organizationId/assurance/alerts/restore', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.restoreOrganizationAssuranceAlertsParams,
    body: OrganizationsModel.restoreOrganizationAssuranceAlertsBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations', 'monitor', 'alerts'],
      summary: 'Restore health alerts from dismissed',
      description: 'Restore health alerts from dismissed',
      operationId: 'restoreOrganizationAssuranceAlerts',
    },
  })
  .get('/organizations/:organizationId/assurance/alerts/taxonomy/categories', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationAssuranceAlertsTaxonomyCategoriesParams,
    response: {
      200: OrganizationsModel.getOrganizationAssuranceAlertsTaxonomyCategoriesResponse200,
    },
    detail: {
      tags: ['organizations', 'monitor', 'alerts', 'taxonomy', 'categories'],
      summary: 'Return a list of Category Types',
      description: 'Return a list of Category Types',
      operationId: 'getOrganizationAssuranceAlertsTaxonomyCategories',
    },
  })
  .get('/organizations/:organizationId/assurance/alerts/taxonomy/types', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationAssuranceAlertsTaxonomyTypesParams,
    response: { 200: OrganizationsModel.getOrganizationAssuranceAlertsTaxonomyTypesResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'alerts', 'taxonomy', 'types'],
      summary: 'Return a list of alert types',
      description: 'Return a list of alert types',
      operationId: 'getOrganizationAssuranceAlertsTaxonomyTypes',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/organizations/:organizationId/assurance/alerts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationAssuranceAlertParams,
    response: { 200: OrganizationsModel.getOrganizationAssuranceAlertResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'alerts'],
      summary: 'Return a singular Health Alert by its id',
      description: 'Return a singular Health Alert by its id',
      operationId: 'getOrganizationAssuranceAlert',
    },
  })
  .get(
    '/organizations/:organizationId/assurance/impactedDevice/wireless/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationAssuranceImpactedDeviceWirelessByNetworkParams,
      query: OrganizationsModel.getOrganizationAssuranceImpactedDeviceWirelessByNetworkQuery,
      response: {
        200: OrganizationsModel.getOrganizationAssuranceImpactedDeviceWirelessByNetworkResponse200,
      },
      detail: {
        tags: ['wireless', 'monitor', 'impactedDevice', 'byNetwork'],
        summary:
          'Returns count of impacted wireless devices per network on a given organization and time range.',
        description:
          'Returns count of impacted wireless devices per network on a given organization and time range.',
        operationId: 'getOrganizationAssuranceImpactedDeviceWirelessByNetwork',
      },
    },
  )
  .get(
    '/organizations/:organizationId/assurance/wireless/experience/successfulConnections/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationAssuranceWirelessExperienceSuccessfulConnectionsByNetworkParams,
      query:
        OrganizationsModel.getOrganizationAssuranceWirelessExperienceSuccessfulConnectionsByNetworkQuery,
      response: {
        200: OrganizationsModel.getOrganizationAssuranceWirelessExperienceSuccessfulConnectionsByNetworkResponse200,
      },
      detail: {
        tags: ['wireless', 'monitor', 'experience', 'successfulConnections', 'byNetwork'],
        summary: 'Summarize wireless connection counts by network',
        description:
          'Returns connection and client counts aggregated by network for the requested time window. This operation returns one aggregate per network for the requested window. Use the byInterval operation for time buckets. Use either timespan or t0/t1 to set the window. The default is 2 hours, the minimum timespan is 15 minutes, and the maximum lookback is 14 days. Results use cursor pagination by network ID. The perPage value is between 3 and 100, with a default of 100 networks. Breakdowns return up to 5 contributors, 10 sub-contributors per contributor, and 100 reasons per sub-contributor.',
        operationId: 'getOrganizationAssuranceWirelessExperienceSuccessfulConnectionsByNetwork',
        security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/brandingPolicies', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationBrandingPoliciesParams,
    response: { 200: OrganizationsModel.getOrganizationBrandingPoliciesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'brandingPolicies'],
      summary: 'List the branding policies of an organization',
      description: 'List the branding policies of an organization',
      operationId: 'getOrganizationBrandingPolicies',
      security: [{ oauth2: ['dashboard:iam:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/brandingPolicies', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationBrandingPolicyParams,
    body: OrganizationsModel.createOrganizationBrandingPolicyBody,
    response: { 201: OrganizationsModel.createOrganizationBrandingPolicyResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'brandingPolicies'],
      summary: 'Add a new branding policy to an organization',
      description: 'Add a new branding policy to an organization',
      operationId: 'createOrganizationBrandingPolicy',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/brandingPolicies/priorities', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationBrandingPoliciesPrioritiesParams,
    response: { 200: OrganizationsModel.getOrganizationBrandingPoliciesPrioritiesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'brandingPolicies', 'priorities'],
      summary: 'Return the branding policy IDs of an organization in priority order',
      description:
        'Return the branding policy IDs of an organization in priority order. IDs are ordered in ascending order of priority (IDs later in the array have higher priority).',
      operationId: 'getOrganizationBrandingPoliciesPriorities',
      security: [{ oauth2: ['dashboard:iam:config:read'] }],
    },
  })
  .put('/organizations/:organizationId/brandingPolicies/priorities', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationBrandingPoliciesPrioritiesParams,
    body: OrganizationsModel.updateOrganizationBrandingPoliciesPrioritiesBody,
    response: { 200: OrganizationsModel.updateOrganizationBrandingPoliciesPrioritiesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'brandingPolicies', 'priorities'],
      summary: "Update the priority ordering of an organization's branding policies.",
      description: "Update the priority ordering of an organization's branding policies.",
      operationId: 'updateOrganizationBrandingPoliciesPriorities',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/brandingPolicies/:brandingPolicyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationBrandingPolicyParams,
    response: { 200: OrganizationsModel.getOrganizationBrandingPolicyResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'brandingPolicies'],
      summary: 'Return a branding policy',
      description: 'Return a branding policy',
      operationId: 'getOrganizationBrandingPolicy',
      security: [{ oauth2: ['dashboard:iam:config:read'] }],
    },
  })
  .put(
    '/organizations/:organizationId/brandingPolicies/:brandingPolicyId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationBrandingPolicyParams,
      body: OrganizationsModel.updateOrganizationBrandingPolicyBody,
      response: { 200: OrganizationsModel.updateOrganizationBrandingPolicyResponse200 },
      detail: {
        tags: ['organizations', 'configure', 'brandingPolicies'],
        summary: 'Update a branding policy',
        description: 'Update a branding policy',
        operationId: 'updateOrganizationBrandingPolicy',
        security: [{ oauth2: ['dashboard:iam:config:write'] }],
      },
    },
  )
  .delete('/organizations/:organizationId/brandingPolicies/:brandingPolicyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationBrandingPolicyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations', 'configure', 'brandingPolicies'],
      summary: 'Delete a branding policy',
      description: 'Delete a branding policy',
      operationId: 'deleteOrganizationBrandingPolicy',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .get(
    '/organizations/:organizationId/camera/boundaries/areas/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationCameraBoundariesAreasByDeviceParams,
      query: OrganizationsModel.getOrganizationCameraBoundariesAreasByDeviceQuery,
      response: { 200: OrganizationsModel.getOrganizationCameraBoundariesAreasByDeviceResponse200 },
      detail: {
        tags: ['camera', 'configure', 'boundaries', 'areas', 'byDevice'],
        summary: 'Returns all configured area boundaries of cameras',
        description: 'Returns all configured area boundaries of cameras',
        operationId: 'getOrganizationCameraBoundariesAreasByDevice',
        security: [{ oauth2: ['camera:config:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/camera/boundaries/lines/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationCameraBoundariesLinesByDeviceParams,
      query: OrganizationsModel.getOrganizationCameraBoundariesLinesByDeviceQuery,
      response: { 200: OrganizationsModel.getOrganizationCameraBoundariesLinesByDeviceResponse200 },
      detail: {
        tags: ['camera', 'configure', 'boundaries', 'lines', 'byDevice'],
        summary: 'Returns all configured crossingline boundaries of cameras',
        description: 'Returns all configured crossingline boundaries of cameras',
        operationId: 'getOrganizationCameraBoundariesLinesByDevice',
        security: [{ oauth2: ['camera:config:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/camera/customAnalytics/artifacts', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationCameraCustomAnalyticsArtifactsParams,
    response: { 200: OrganizationsModel.getOrganizationCameraCustomAnalyticsArtifactsResponse200 },
    detail: {
      tags: ['camera', 'configure', 'customAnalytics', 'artifacts'],
      summary: 'List Custom Analytics Artifacts',
      description: 'List Custom Analytics Artifacts',
      operationId: 'getOrganizationCameraCustomAnalyticsArtifacts',
      security: [{ oauth2: ['camera:config:read'] }],
    },
  })
  .post(
    '/organizations/:organizationId/camera/customAnalytics/artifacts',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.createOrganizationCameraCustomAnalyticsArtifactParams,
      body: OrganizationsModel.createOrganizationCameraCustomAnalyticsArtifactBody,
      response: {
        201: OrganizationsModel.createOrganizationCameraCustomAnalyticsArtifactResponse201,
      },
      detail: {
        tags: ['camera', 'configure', 'customAnalytics', 'artifacts'],
        summary: 'Create custom analytics artifact',
        description:
          'Create custom analytics artifact. Returns an artifact upload URL with expiry time. Upload the artifact file with a put request to the returned upload URL before its expiry.',
        operationId: 'createOrganizationCameraCustomAnalyticsArtifact',
        security: [{ oauth2: ['camera:config:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/camera/customAnalytics/artifacts/:artifactId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationCameraCustomAnalyticsArtifactParams,
      response: { 200: OrganizationsModel.getOrganizationCameraCustomAnalyticsArtifactResponse200 },
      detail: {
        tags: ['camera', 'configure', 'customAnalytics', 'artifacts'],
        summary: 'Get Custom Analytics Artifact',
        description: 'Get Custom Analytics Artifact',
        operationId: 'getOrganizationCameraCustomAnalyticsArtifact',
        security: [{ oauth2: ['camera:config:read'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/camera/customAnalytics/artifacts/:artifactId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationCameraCustomAnalyticsArtifactParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['camera', 'configure', 'customAnalytics', 'artifacts'],
        summary: 'Delete Custom Analytics Artifact',
        description: 'Delete Custom Analytics Artifact',
        operationId: 'deleteOrganizationCameraCustomAnalyticsArtifact',
        security: [{ oauth2: ['camera:config:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/camera/detections/history/byBoundary/byInterval',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationCameraDetectionsHistoryByBoundaryByIntervalParams,
      query: OrganizationsModel.getOrganizationCameraDetectionsHistoryByBoundaryByIntervalQuery,
      response: {
        200: OrganizationsModel.getOrganizationCameraDetectionsHistoryByBoundaryByIntervalResponse200,
      },
      detail: {
        tags: ['camera', 'configure', 'detections', 'history', 'byBoundary', 'byInterval'],
        summary: 'Returns analytics data for timespans',
        description: 'Returns analytics data for timespans',
        operationId: 'getOrganizationCameraDetectionsHistoryByBoundaryByInterval',
        security: [{ oauth2: ['camera:config:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/camera/onboarding/statuses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationCameraOnboardingStatusesParams,
    query: OrganizationsModel.getOrganizationCameraOnboardingStatusesQuery,
    response: { 200: OrganizationsModel.getOrganizationCameraOnboardingStatusesResponse200 },
    detail: {
      tags: ['camera', 'configure', 'onboarding', 'statuses'],
      summary: 'Fetch onboarding status of cameras',
      description: 'Fetch onboarding status of cameras',
      operationId: 'getOrganizationCameraOnboardingStatuses',
      security: [{ oauth2: ['camera:telemetry:read'] }],
    },
  })
  .put('/organizations/:organizationId/camera/onboarding/statuses', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationCameraOnboardingStatusesParams,
    body: OrganizationsModel.updateOrganizationCameraOnboardingStatusesBody,
    response: { 200: OrganizationsModel.updateOrganizationCameraOnboardingStatusesResponse200 },
    detail: {
      tags: ['camera', 'configure', 'onboarding', 'statuses'],
      summary: 'Notify that credential handoff to camera has completed',
      description: 'Notify that credential handoff to camera has completed',
      operationId: 'updateOrganizationCameraOnboardingStatuses',
      security: [{ oauth2: ['camera:telemetry:write'] }],
    },
  })
  .get('/organizations/:organizationId/camera/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationCameraPermissionsParams,
    response: { 200: OrganizationsModel.getOrganizationCameraPermissionsResponse200 },
    detail: {
      tags: ['camera', 'configure', 'permissions'],
      summary: 'List the permissions scopes for this organization',
      description: 'List the permissions scopes for this organization',
      operationId: 'getOrganizationCameraPermissions',
      security: [{ oauth2: ['camera:config:read'] }],
    },
  })
  .get('/organizations/:organizationId/camera/permissions/:permissionScopeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationCameraPermissionParams,
    response: { 200: OrganizationsModel.getOrganizationCameraPermissionResponse200 },
    detail: {
      tags: ['camera', 'configure', 'permissions'],
      summary: 'Retrieve a single permission scope',
      description: 'Retrieve a single permission scope',
      operationId: 'getOrganizationCameraPermission',
      security: [{ oauth2: ['camera:config:read'] }],
    },
  })
  .get('/organizations/:organizationId/camera/roles', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationCameraRolesParams,
    response: { 200: OrganizationsModel.getOrganizationCameraRolesResponse200 },
    detail: {
      tags: ['camera', 'configure', 'roles'],
      summary: 'List all the roles in this organization',
      description: 'List all the roles in this organization',
      operationId: 'getOrganizationCameraRoles',
      security: [{ oauth2: ['camera:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/camera/roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationCameraRoleParams,
    body: OrganizationsModel.createOrganizationCameraRoleBody,
    response: { 201: OrganizationsModel.createOrganizationCameraRoleResponse201 },
    detail: {
      tags: ['camera', 'configure', 'roles'],
      summary: 'Creates new role for this organization.',
      description: 'Creates new role for this organization.',
      operationId: 'createOrganizationCameraRole',
      security: [{ oauth2: ['camera:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/camera/roles/:roleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationCameraRoleParams,
    response: { 200: OrganizationsModel.getOrganizationCameraRoleResponse200 },
    detail: {
      tags: ['camera', 'configure', 'roles'],
      summary: 'Retrieve a single role.',
      description: 'Retrieve a single role.',
      operationId: 'getOrganizationCameraRole',
      security: [{ oauth2: ['camera:config:read'] }],
    },
  })
  .put('/organizations/:organizationId/camera/roles/:roleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationCameraRoleParams,
    body: OrganizationsModel.updateOrganizationCameraRoleBody,
    response: { 200: OrganizationsModel.updateOrganizationCameraRoleResponse200 },
    detail: {
      tags: ['camera', 'configure', 'roles'],
      summary: 'Update an existing role in this organization.',
      description: 'Update an existing role in this organization.',
      operationId: 'updateOrganizationCameraRole',
      security: [{ oauth2: ['camera:config:write'] }],
    },
  })
  .delete('/organizations/:organizationId/camera/roles/:roleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationCameraRoleParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['camera', 'configure', 'roles'],
      summary: 'Delete an existing role for this organization.',
      description: 'Delete an existing role for this organization.',
      operationId: 'deleteOrganizationCameraRole',
      security: [{ oauth2: ['camera:config:write'] }],
    },
  })
  .get(
    '/organizations/:organizationId/campusGateway/clients/usage/byNetwork/byCluster',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationCampusGatewayClientsUsageByNetworkByClusterParams,
      query: OrganizationsModel.getOrganizationCampusGatewayClientsUsageByNetworkByClusterQuery,
      response: {
        200: OrganizationsModel.getOrganizationCampusGatewayClientsUsageByNetworkByClusterResponse200,
      },
      detail: {
        tags: ['campusGateway', 'monitor', 'clients', 'usage', 'byNetwork', 'byCluster'],
        summary: 'Returns client usage details for campus gateway clusters within an organization.',
        description:
          'Returns client usage details for campus gateway clusters within an organization.',
        operationId: 'getOrganizationCampusGatewayClientsUsageByNetworkByCluster',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/campusGateway/clusters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationCampusGatewayClustersParams,
    query: OrganizationsModel.getOrganizationCampusGatewayClustersQuery,
    response: { 200: OrganizationsModel.getOrganizationCampusGatewayClustersResponse200 },
    detail: {
      tags: ['campusGateway', 'configure', 'clusters'],
      summary: 'Get the details of campus gateway clusters',
      description: 'Get the details of campus gateway clusters',
      operationId: 'getOrganizationCampusGatewayClusters',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/campusGateway/clusters/failover/targets',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationCampusGatewayClustersFailoverTargetsParams,
      query: OrganizationsModel.getOrganizationCampusGatewayClustersFailoverTargetsQuery,
      response: {
        200: OrganizationsModel.getOrganizationCampusGatewayClustersFailoverTargetsResponse200,
      },
      detail: {
        tags: ['campusGateway', 'configure', 'clusters', 'failover', 'targets'],
        summary: 'List the details of a Failover Targets for a Campus Gateway cluster',
        description: 'List the details of a Failover Targets for a Campus Gateway cluster',
        operationId: 'getOrganizationCampusGatewayClustersFailoverTargets',
      },
    },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/failover/targets/byCluster',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationCampusGatewayClustersFailoverTargetsByClusterParams,
      query: OrganizationsModel.getOrganizationCampusGatewayClustersFailoverTargetsByClusterQuery,
      response: {
        200: OrganizationsModel.getOrganizationCampusGatewayClustersFailoverTargetsByClusterResponse200,
      },
      detail: {
        tags: ['campusGateway', 'configure', 'clusters', 'failover', 'targets', 'byCluster'],
        summary: 'Get available backup cluster targets for campus gateway failover configuration',
        description:
          'Get available backup cluster targets for campus gateway failover configuration',
        operationId: 'getOrganizationCampusGatewayClustersFailoverTargetsByCluster',
      },
    },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/networks/overviews',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationCampusGatewayClustersNetworksOverviewsParams,
      query: OrganizationsModel.getOrganizationCampusGatewayClustersNetworksOverviewsQuery,
      response: {
        200: OrganizationsModel.getOrganizationCampusGatewayClustersNetworksOverviewsResponse200,
      },
      detail: {
        tags: ['campusGateway', 'configure', 'clusters', 'networks', 'overviews'],
        summary:
          'List networks tunneling through Campus Gateway clusters with their AP, ssids and client counts',
        description:
          'List networks tunneling through Campus Gateway clusters with their AP, ssids and client counts',
        operationId: 'getOrganizationCampusGatewayClustersNetworksOverviews',
      },
    },
  )
  .post(
    '/organizations/:organizationId/campusGateway/clusters/provision',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.provisionOrganizationCampusGatewayClustersParams,
      body: OrganizationsModel.provisionOrganizationCampusGatewayClustersBody,
      response: { 202: OrganizationsModel.provisionOrganizationCampusGatewayClustersResponse202 },
      detail: {
        tags: ['campusGateway', 'configure', 'clusters'],
        summary:
          'Provisions a cluster,adds campus gateways to it and associate/dissociate failover targets.',
        description:
          'Provisions a cluster,adds campus gateways to it and associate/dissociate failover targets.',
        operationId: 'provisionOrganizationCampusGatewayClusters',
      },
    },
  )
  .get('/organizations/:organizationId/campusGateway/clusters/ssids', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationCampusGatewayClustersSsidsParams,
    query: OrganizationsModel.getOrganizationCampusGatewayClustersSsidsQuery,
    response: { 200: OrganizationsModel.getOrganizationCampusGatewayClustersSsidsResponse200 },
    detail: {
      tags: ['campusGateway', 'configure', 'clusters', 'ssids'],
      summary: 'List SSIDs tunneling through Campus Gateway clusters',
      description: 'List SSIDs tunneling through Campus Gateway clusters',
      operationId: 'getOrganizationCampusGatewayClustersSsids',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/campusGateway/clusters/tunnelable',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationCampusGatewayClustersTunnelableParams,
      query: OrganizationsModel.getOrganizationCampusGatewayClustersTunnelableQuery,
      response: {
        200: OrganizationsModel.getOrganizationCampusGatewayClustersTunnelableResponse200,
      },
      detail: {
        tags: ['campusGateway', 'configure', 'clusters', 'tunnelable'],
        summary:
          'List available campus gateway clusters that can be used for wireless network tunneling',
        description:
          'List available campus gateway clusters that can be used for wireless network tunneling',
        operationId: 'getOrganizationCampusGatewayClustersTunnelable',
        security: [{ oauth2: ['wireless:config:read'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/campusGateway/clusters/tunneling/batchUpdate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.batchOrganizationCampusGatewayClustersTunnelingUpdateParams,
      body: OrganizationsModel.batchOrganizationCampusGatewayClustersTunnelingUpdateBody,
      response: {
        200: OrganizationsModel.batchOrganizationCampusGatewayClustersTunnelingUpdateResponse200,
      },
      detail: {
        tags: ['campusGateway', 'configure', 'clusters', 'tunneling'],
        summary: 'Update MCG cluster-network tunnel settings for multiple networks',
        description: 'Update MCG cluster-network tunnel settings for multiple networks',
        operationId: 'batchOrganizationCampusGatewayClustersTunnelingUpdate',
      },
    },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/tunneling/byCluster/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationCampusGatewayClustersTunnelingByClusterByNetworkParams,
      query:
        OrganizationsModel.getOrganizationCampusGatewayClustersTunnelingByClusterByNetworkQuery,
      response: {
        200: OrganizationsModel.getOrganizationCampusGatewayClustersTunnelingByClusterByNetworkResponse200,
      },
      detail: {
        tags: ['campusGateway', 'configure', 'clusters', 'tunneling', 'byCluster', 'byNetwork'],
        summary: 'List all the MCG cluster-network tunnel settings',
        description: 'List all the MCG cluster-network tunnel settings',
        operationId: 'getOrganizationCampusGatewayClustersTunnelingByClusterByNetwork',
        security: [{ oauth2: ['wireless:config:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/campusGateway/connections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationCampusGatewayConnectionsParams,
    query: OrganizationsModel.getOrganizationCampusGatewayConnectionsQuery,
    response: { 200: OrganizationsModel.getOrganizationCampusGatewayConnectionsResponse200 },
    detail: {
      tags: ['campusGateway', 'configure', 'connections'],
      summary: 'List the details of APs tunneling through the Campus Gateway clusters',
      description: 'List the details of APs tunneling through the Campus Gateway clusters',
      operationId: 'getOrganizationCampusGatewayConnections',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/campusGateway/connections/overview',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationCampusGatewayConnectionsOverviewParams,
      query: OrganizationsModel.getOrganizationCampusGatewayConnectionsOverviewQuery,
      response: {
        200: OrganizationsModel.getOrganizationCampusGatewayConnectionsOverviewResponse200,
      },
      detail: {
        tags: ['campusGateway', 'configure', 'connections', 'overview'],
        summary:
          'List the count of connections(APs) with tunneling status up and down through the Campus Gateway clusters',
        description:
          'List the count of connections(APs) with tunneling status up and down through the Campus Gateway clusters',
        operationId: 'getOrganizationCampusGatewayConnectionsOverview',
      },
    },
  )
  .get(
    '/organizations/:organizationId/campusGateway/devices/system/cpu/load',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationCampusGatewayDevicesSystemCpuLoadParams,
      query: OrganizationsModel.getOrganizationCampusGatewayDevicesSystemCpuLoadQuery,
      response: {
        200: OrganizationsModel.getOrganizationCampusGatewayDevicesSystemCpuLoadResponse200,
      },
      detail: {
        tags: ['campusGateway', 'monitor', 'devices', 'system', 'cpu', 'load'],
        summary: 'Return the latest CPU load averages reported by Campus Gateway devices.',
        description: 'Return the latest CPU load averages reported by Campus Gateway devices.',
        operationId: 'getOrganizationCampusGatewayDevicesSystemCpuLoad',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/campusGateway/devices/uplinks/localOverrides/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationCampusGatewayDevicesUplinksLocalOverridesByDeviceParams,
      query:
        OrganizationsModel.getOrganizationCampusGatewayDevicesUplinksLocalOverridesByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationCampusGatewayDevicesUplinksLocalOverridesByDeviceResponse200,
      },
      detail: {
        tags: ['campusGateway', 'configure', 'devices', 'uplinks', 'localOverrides', 'byDevice'],
        summary:
          'Uplink overrides configured locally on Campus Gateway devices in an organization.',
        description:
          'Uplink overrides configured locally on Campus Gateway devices in an organization.',
        operationId: 'getOrganizationCampusGatewayDevicesUplinksLocalOverridesByDevice',
      },
    },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/inventory',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationCellularGatewayEsimsInventoryParams,
      query: OrganizationsModel.getOrganizationCellularGatewayEsimsInventoryQuery,
      response: { 200: OrganizationsModel.getOrganizationCellularGatewayEsimsInventoryResponse200 },
      detail: {
        tags: ['cellularGateway', 'configure', 'esims', 'inventory'],
        summary: 'The eSIM inventory of a given organization.',
        description: 'The eSIM inventory of a given organization.',
        operationId: 'getOrganizationCellularGatewayEsimsInventory',
      },
    },
  )
  .put(
    '/organizations/:organizationId/cellularGateway/esims/inventory/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationCellularGatewayEsimsInventoryParams,
      body: OrganizationsModel.updateOrganizationCellularGatewayEsimsInventoryBody,
      response: {
        200: OrganizationsModel.updateOrganizationCellularGatewayEsimsInventoryResponse200,
      },
      detail: {
        tags: ['cellularGateway', 'configure', 'esims', 'inventory'],
        summary: 'Toggle the status of an eSIM',
        description: 'Toggle the status of an eSIM',
        operationId: 'updateOrganizationCellularGatewayEsimsInventory',
      },
    },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationCellularGatewayEsimsServiceProvidersParams,
      response: {
        200: OrganizationsModel.getOrganizationCellularGatewayEsimsServiceProvidersResponse200,
      },
      detail: {
        tags: ['cellularGateway', 'configure', 'esims', 'serviceProviders'],
        summary: 'Service providers customers can add accounts for.',
        description: 'Service providers customers can add accounts for.',
        operationId: 'getOrganizationCellularGatewayEsimsServiceProviders',
      },
    },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationCellularGatewayEsimsServiceProvidersAccountsParams,
      query: OrganizationsModel.getOrganizationCellularGatewayEsimsServiceProvidersAccountsQuery,
      response: {
        200: OrganizationsModel.getOrganizationCellularGatewayEsimsServiceProvidersAccountsResponse200,
      },
      detail: {
        tags: ['cellularGateway', 'configure', 'esims', 'serviceProviders', 'accounts'],
        summary: 'Inventory of service provider accounts tied to the organization.',
        description: 'Inventory of service provider accounts tied to the organization.',
        operationId: 'getOrganizationCellularGatewayEsimsServiceProvidersAccounts',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.createOrganizationCellularGatewayEsimsServiceProvidersAccountParams,
      body: OrganizationsModel.createOrganizationCellularGatewayEsimsServiceProvidersAccountBody,
      response: {
        200: OrganizationsModel.createOrganizationCellularGatewayEsimsServiceProvidersAccountResponse200,
      },
      detail: {
        tags: ['cellularGateway', 'configure', 'esims', 'serviceProviders', 'accounts'],
        summary: 'Add a service provider account.',
        description: 'Add a service provider account.',
        operationId: 'createOrganizationCellularGatewayEsimsServiceProvidersAccount',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/communicationPlans',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationCellularGatewayEsimsServiceProvidersAccountsCommunicationPlansParams,
      query:
        OrganizationsModel.getOrganizationCellularGatewayEsimsServiceProvidersAccountsCommunicationPlansQuery,
      response: {
        200: OrganizationsModel.getOrganizationCellularGatewayEsimsServiceProvidersAccountsCommunicationPlansResponse200,
      },
      detail: {
        tags: [
          'cellularGateway',
          'configure',
          'esims',
          'serviceProviders',
          'accounts',
          'communicationPlans',
        ],
        summary: 'The communication plans available for a given provider.',
        description: 'The communication plans available for a given provider.',
        operationId:
          'getOrganizationCellularGatewayEsimsServiceProvidersAccountsCommunicationPlans',
      },
    },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/ratePlans',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationCellularGatewayEsimsServiceProvidersAccountsRatePlansParams,
      query:
        OrganizationsModel.getOrganizationCellularGatewayEsimsServiceProvidersAccountsRatePlansQuery,
      response: {
        200: OrganizationsModel.getOrganizationCellularGatewayEsimsServiceProvidersAccountsRatePlansResponse200,
      },
      detail: {
        tags: [
          'cellularGateway',
          'configure',
          'esims',
          'serviceProviders',
          'accounts',
          'ratePlans',
        ],
        summary: 'The rate plans available for a given provider.',
        description: 'The rate plans available for a given provider.',
        operationId: 'getOrganizationCellularGatewayEsimsServiceProvidersAccountsRatePlans',
      },
    },
  )
  .put(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/:accountId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.updateOrganizationCellularGatewayEsimsServiceProvidersAccountParams,
      body: OrganizationsModel.updateOrganizationCellularGatewayEsimsServiceProvidersAccountBody,
      response: {
        200: OrganizationsModel.updateOrganizationCellularGatewayEsimsServiceProvidersAccountResponse200,
      },
      detail: {
        tags: ['cellularGateway', 'configure', 'esims', 'serviceProviders', 'accounts'],
        summary: "Edit service provider account info stored in Meraki's database.",
        description: "Edit service provider account info stored in Meraki's database.",
        operationId: 'updateOrganizationCellularGatewayEsimsServiceProvidersAccount',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/:accountId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.deleteOrganizationCellularGatewayEsimsServiceProvidersAccountParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['cellularGateway', 'configure', 'esims', 'serviceProviders', 'accounts'],
        summary: "Remove a service provider account's integration with the Dashboard.",
        description: "Remove a service provider account's integration with the Dashboard.",
        operationId: 'deleteOrganizationCellularGatewayEsimsServiceProvidersAccount',
        security: [{ oauth2: ['sdwan:config:write'] }],
      },
    },
  )
  .post('/organizations/:organizationId/cellularGateway/esims/swap', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationCellularGatewayEsimsSwapParams,
    body: OrganizationsModel.createOrganizationCellularGatewayEsimsSwapBody,
    response: { 200: OrganizationsModel.createOrganizationCellularGatewayEsimsSwapResponse200 },
    detail: {
      tags: ['cellularGateway', 'configure', 'esims', 'swap'],
      summary: 'Swap which profile an eSIM uses.',
      description: 'Swap which profile an eSIM uses.',
      operationId: 'createOrganizationCellularGatewayEsimsSwap',
    },
  })
  .put('/organizations/:organizationId/cellularGateway/esims/swap/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationCellularGatewayEsimsSwapParams,
    response: { 200: OrganizationsModel.updateOrganizationCellularGatewayEsimsSwapResponse200 },
    detail: {
      tags: ['cellularGateway', 'configure', 'esims', 'swap'],
      summary: 'Get the status of a profile swap.',
      description: 'Get the status of a profile swap.',
      operationId: 'updateOrganizationCellularGatewayEsimsSwap',
    },
  })
  .get(
    '/organizations/:organizationId/cellularGateway/uplink/statuses',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationCellularGatewayUplinkStatusesParams,
      query: OrganizationsModel.getOrganizationCellularGatewayUplinkStatusesQuery,
      response: { 200: OrganizationsModel.getOrganizationCellularGatewayUplinkStatusesResponse200 },
      detail: {
        tags: ['cellularGateway', 'monitor', 'uplink', 'statuses'],
        summary: 'List the uplink status of every Meraki MG cellular gateway in the organization',
        description:
          'List the uplink status of every Meraki MG cellular gateway in the organization',
        operationId: 'getOrganizationCellularGatewayUplinkStatuses',
        security: [{ oauth2: ['sdwan:telemetry:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/certificates/authorities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationCertificatesAuthoritiesParams,
    query: OrganizationsModel.getOrganizationCertificatesAuthoritiesQuery,
    response: { 200: OrganizationsModel.getOrganizationCertificatesAuthoritiesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'certificates', 'authorities'],
      summary: 'List certificate authorities for an organization',
      description:
        'List certificate authorities for an organization. Optionally filter by authority IDs and sort results.',
      operationId: 'getOrganizationCertificatesAuthorities',
      security: [{ oauth2: ['dashboard:iam:config:read'] }],
    },
  })
  .put('/organizations/:organizationId/certificates/authorities', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationCertificatesAuthoritiesParams,
    body: OrganizationsModel.updateOrganizationCertificatesAuthoritiesBody,
    response: { 200: OrganizationsModel.updateOrganizationCertificatesAuthoritiesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'certificates', 'authorities'],
      summary:
        'Trust a newly created certificate authority (transition from untrusted to trusted).',
      description:
        'Trust a newly created certificate authority (transition from untrusted to trusted).',
      operationId: 'updateOrganizationCertificatesAuthorities',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .post('/organizations/:organizationId/certificates/authorities', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationCertificatesAuthorityParams,
    body: OrganizationsModel.createOrganizationCertificatesAuthorityBody,
    response: { 202: OrganizationsModel.createOrganizationCertificatesAuthorityResponse202 },
    detail: {
      tags: ['organizations', 'configure', 'certificates', 'authorities'],
      summary: 'Create a certificate authority for an organization',
      description:
        'Create a certificate authority for an organization. The response includes job information for tracking progress.',
      operationId: 'createOrganizationCertificatesAuthority',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .delete('/organizations/:organizationId/certificates/authorities', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationCertificatesAuthoritiesParams,
    body: OrganizationsModel.deleteOrganizationCertificatesAuthoritiesBody,
    response: { 200: OrganizationsModel.deleteOrganizationCertificatesAuthoritiesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'certificates', 'authorities'],
      summary: 'Delete a certificate authority',
      description:
        'Delete a certificate authority. The feature CA must be untrusted or revoked. Deletion takes effect immediately and the response confirms the deleted authority.',
      operationId: 'deleteOrganizationCertificatesAuthorities',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/certificates/authorities/jobs/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationCertificatesAuthoritiesJobParams,
    response: { 200: OrganizationsModel.getOrganizationCertificatesAuthoritiesJobResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'certificates', 'authorities', 'jobs'],
      summary: 'Return the status and result of a certificate authority job.',
      description: 'Return the status and result of a certificate authority job.',
      operationId: 'getOrganizationCertificatesAuthoritiesJob',
      security: [{ oauth2: ['dashboard:iam:config:read'] }],
    },
  })
  .post(
    '/organizations/:organizationId/certificates/authorities/revoke',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.revokeOrganizationCertificatesAuthoritiesParams,
      body: OrganizationsModel.revokeOrganizationCertificatesAuthoritiesBody,
      response: { 200: OrganizationsModel.revokeOrganizationCertificatesAuthoritiesResponse200 },
      detail: {
        tags: ['organizations', 'configure', 'certificates', 'authorities'],
        summary: 'Revoke a trusted feature certificate authority.',
        description: 'Revoke a trusted feature certificate authority.',
        operationId: 'revokeOrganizationCertificatesAuthorities',
        security: [{ oauth2: ['dashboard:iam:config:write'] }],
      },
    },
  )
  .get('/organizations/:organizationId/certificates/revocationLists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationCertificatesRevocationListsParams,
    query: OrganizationsModel.getOrganizationCertificatesRevocationListsQuery,
    response: { 200: OrganizationsModel.getOrganizationCertificatesRevocationListsResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'certificates', 'revocationLists'],
      summary:
        "Return full certificate revocation lists (CRLs) for the organization's certificate authorities",
      description:
        "Return full certificate revocation lists (CRLs) for the organization's certificate authorities. The list may be empty when no CRL data is available.",
      operationId: 'getOrganizationCertificatesRevocationLists',
      security: [{ oauth2: ['dashboard:iam:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/claim', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.claimIntoOrganizationParams,
    body: OrganizationsModel.claimIntoOrganizationBody,
    response: { 200: OrganizationsModel.claimIntoOrganizationResponse200 },
    detail: {
      tags: ['organizations', 'configure'],
      summary: 'Claim a list of devices, licenses, and/or orders into an organization inventory',
      description:
        "Claim a list of devices, licenses, and/or orders into an organization inventory. When claiming by order, all devices and licenses in the order will be claimed; licenses will be added to the organization and devices will be placed in the organization's inventory. This operation can be used up to ten times within a single five minute window.",
      operationId: 'claimIntoOrganization',
      security: [{ oauth2: ['dashboard:licensing:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/clients/bandwidthUsageHistory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationClientsBandwidthUsageHistoryParams,
    query: OrganizationsModel.getOrganizationClientsBandwidthUsageHistoryQuery,
    response: { 200: OrganizationsModel.getOrganizationClientsBandwidthUsageHistoryResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'clients', 'bandwidthUsageHistory'],
      summary:
        'Return data usage (in megabits per second) over time for all clients in the given organization within a given time range.',
      description:
        'Return data usage (in megabits per second) over time for all clients in the given organization within a given time range.',
      operationId: 'getOrganizationClientsBandwidthUsageHistory',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/organizations/:organizationId/clients/overview', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationClientsOverviewParams,
    query: OrganizationsModel.getOrganizationClientsOverviewQuery,
    response: { 200: OrganizationsModel.getOrganizationClientsOverviewResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'clients', 'overview'],
      summary:
        'Return summary information around client data usage in MiB across the given organization.',
      description:
        'Return summary information around client data usage in MiB across the given organization.',
      operationId: 'getOrganizationClientsOverview',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/organizations/:organizationId/clients/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationClientsSearchParams,
    query: OrganizationsModel.getOrganizationClientsSearchQuery,
    response: { 200: OrganizationsModel.getOrganizationClientsSearchResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'clients', 'search'],
      summary: 'Return the client details in an organization',
      description: 'Return the client details in an organization',
      operationId: 'getOrganizationClientsSearch',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .post('/organizations/:organizationId/clone', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.cloneOrganizationParams,
    body: OrganizationsModel.cloneOrganizationBody,
    response: { 201: OrganizationsModel.cloneOrganizationResponse201 },
    detail: {
      tags: ['organizations', 'configure'],
      summary: 'Create a new organization by cloning the addressed organization',
      description: 'Create a new organization by cloning the addressed organization',
      operationId: 'cloneOrganization',
    },
  })
  .get('/organizations/:organizationId/configTemplates', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationConfigTemplatesParams,
    response: { 200: OrganizationsModel.getOrganizationConfigTemplatesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'configTemplates'],
      summary: 'List the configuration templates for this organization',
      description: 'List the configuration templates for this organization',
      operationId: 'getOrganizationConfigTemplates',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/configTemplates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationConfigTemplateParams,
    body: OrganizationsModel.createOrganizationConfigTemplateBody,
    response: { 201: OrganizationsModel.createOrganizationConfigTemplateResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'configTemplates'],
      summary: 'Create a new configuration template',
      description: 'Create a new configuration template',
      operationId: 'createOrganizationConfigTemplate',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/configTemplates/:configTemplateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationConfigTemplateParams,
    response: { 200: OrganizationsModel.getOrganizationConfigTemplateResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'configTemplates'],
      summary: 'Return a single configuration template',
      description: 'Return a single configuration template',
      operationId: 'getOrganizationConfigTemplate',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationConfigTemplateParams,
      body: OrganizationsModel.updateOrganizationConfigTemplateBody,
      response: { 200: OrganizationsModel.updateOrganizationConfigTemplateResponse200 },
      detail: {
        tags: ['organizations', 'configure', 'configTemplates'],
        summary: 'Update a configuration template',
        description: 'Update a configuration template',
        operationId: 'updateOrganizationConfigTemplate',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .delete('/organizations/:organizationId/configTemplates/:configTemplateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationConfigTemplateParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations', 'configure', 'configTemplates'],
      summary: 'Remove a configuration template',
      description: 'Remove a configuration template',
      operationId: 'deleteOrganizationConfigTemplate',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationConfigTemplateSwitchProfilesParams,
      response: { 200: OrganizationsModel.getOrganizationConfigTemplateSwitchProfilesResponse200 },
      detail: {
        tags: ['switch', 'configure', 'configTemplates', 'profiles'],
        summary: 'List the switch templates for your switch template configuration',
        description: 'List the switch templates for your switch template configuration',
        operationId: 'getOrganizationConfigTemplateSwitchProfiles',
        security: [{ oauth2: ['switch:config:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles/:profileId/ports',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationConfigTemplateSwitchProfilePortsParams,
      response: {
        200: OrganizationsModel.getOrganizationConfigTemplateSwitchProfilePortsResponse200,
      },
      detail: {
        tags: ['switch', 'configure', 'configTemplates', 'profiles', 'ports'],
        summary: 'Return all the ports of a switch template',
        description: 'Return all the ports of a switch template',
        operationId: 'getOrganizationConfigTemplateSwitchProfilePorts',
        security: [{ oauth2: ['switch:config:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles/:profileId/ports/:portId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationConfigTemplateSwitchProfilePortParams,
      response: {
        200: OrganizationsModel.getOrganizationConfigTemplateSwitchProfilePortResponse200,
      },
      detail: {
        tags: ['switch', 'configure', 'configTemplates', 'profiles', 'ports'],
        summary: 'Return a switch template port',
        description: 'Return a switch template port',
        operationId: 'getOrganizationConfigTemplateSwitchProfilePort',
        security: [{ oauth2: ['switch:config:read'] }],
      },
    },
  )
  .put(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles/:profileId/ports/:portId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationConfigTemplateSwitchProfilePortParams,
      body: OrganizationsModel.updateOrganizationConfigTemplateSwitchProfilePortBody,
      response: {
        200: OrganizationsModel.updateOrganizationConfigTemplateSwitchProfilePortResponse200,
      },
      detail: {
        tags: ['switch', 'configure', 'configTemplates', 'profiles', 'ports'],
        summary: 'Update a switch template port',
        description: 'Update a switch template port',
        operationId: 'updateOrganizationConfigTemplateSwitchProfilePort',
        security: [{ oauth2: ['switch:config:write'] }],
      },
    },
  )
  .get('/organizations/:organizationId/configurationChanges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationConfigurationChangesParams,
    query: OrganizationsModel.getOrganizationConfigurationChangesQuery,
    response: { 200: OrganizationsModel.getOrganizationConfigurationChangesResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'configurationChanges'],
      summary: 'View the Change Log for your organization',
      description: 'View the Change Log for your organization',
      operationId: 'getOrganizationConfigurationChanges',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .get('/organizations/:organizationId/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationDevicesParams,
    query: OrganizationsModel.getOrganizationDevicesQuery,
    response: { 200: OrganizationsModel.getOrganizationDevicesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'devices'],
      summary: 'List the devices in an organization that have been assigned to a network.',
      description: 'List the devices in an organization that have been assigned to a network.',
      operationId: 'getOrganizationDevices',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .get('/organizations/:organizationId/devices/availabilities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationDevicesAvailabilitiesParams,
    query: OrganizationsModel.getOrganizationDevicesAvailabilitiesQuery,
    response: { 200: OrganizationsModel.getOrganizationDevicesAvailabilitiesResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'devices', 'availabilities'],
      summary: 'List the availability information for devices in an organization',
      description:
        'List the availability information for devices in an organization. The data returned by this endpoint is updated every 5 minutes.',
      operationId: 'getOrganizationDevicesAvailabilities',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/devices/availabilities/changeHistory',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationDevicesAvailabilitiesChangeHistoryParams,
      query: OrganizationsModel.getOrganizationDevicesAvailabilitiesChangeHistoryQuery,
      response: {
        200: OrganizationsModel.getOrganizationDevicesAvailabilitiesChangeHistoryResponse200,
      },
      detail: {
        tags: ['organizations', 'monitor', 'devices', 'availabilities', 'changeHistory'],
        summary: 'List the availability history information for devices in an organization.',
        description: 'List the availability history information for devices in an organization.',
        operationId: 'getOrganizationDevicesAvailabilitiesChangeHistory',
        security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/devices/cellular/data/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationDevicesCellularDataDevicesParams,
    query: OrganizationsModel.getOrganizationDevicesCellularDataDevicesQuery,
    response: { 200: OrganizationsModel.getOrganizationDevicesCellularDataDevicesResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'devices', 'cellular', 'data'],
      summary:
        'List devices eligible for Cellular Data Management profile assignment in this organization',
      description:
        'List devices eligible for Cellular Data Management profile assignment in this organization. Returns paginated device assignment candidates with current profile, software version, modem, and SIM details. Supports filtering by device serials, profile IDs, device types, and supported SIM slots.',
      operationId: 'getOrganizationDevicesCellularDataDevices',
    },
  })
  .get('/organizations/:organizationId/devices/cellular/data/profiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationDevicesCellularDataProfilesParams,
    query: OrganizationsModel.getOrganizationDevicesCellularDataProfilesQuery,
    response: { 200: OrganizationsModel.getOrganizationDevicesCellularDataProfilesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'devices', 'cellular', 'data', 'profiles'],
      summary: 'List cellular data management profiles in this organization',
      description:
        'List cellular data management profiles in this organization. Returns each configured cellular data management profile in this organization, including its rules and assigned-device summary counts. Supports filtering by `profileIds` and `serials` and uses cursor pagination.',
      operationId: 'getOrganizationDevicesCellularDataProfiles',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/devices/cellular/data/profiles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationDevicesCellularDataProfileParams,
    body: OrganizationsModel.createOrganizationDevicesCellularDataProfileBody,
    response: { 200: OrganizationsModel.createOrganizationDevicesCellularDataProfileResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'devices', 'cellular', 'data', 'profiles'],
      summary: 'Add a cellular data management profile to this organization',
      description:
        'Add a cellular data management profile to this organization. Creates a cellular data management profile in this organization and returns the created profile, including its rules and actions.',
      operationId: 'createOrganizationDevicesCellularDataProfile',
    },
  })
  .get(
    '/organizations/:organizationId/devices/cellular/data/profiles/assignments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationDevicesCellularDataProfilesAssignmentsParams,
      query: OrganizationsModel.getOrganizationDevicesCellularDataProfilesAssignmentsQuery,
      response: {
        200: OrganizationsModel.getOrganizationDevicesCellularDataProfilesAssignmentsResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'configure',
          'devices',
          'cellular',
          'data',
          'profiles',
          'assignments',
        ],
        summary: 'List Cellular Data Management Profile assignments in this organization',
        description:
          'List Cellular Data Management Profile assignments in this organization. Returns paginated device-to-profile assignments and supports filtering by profile IDs and device serials.',
        operationId: 'getOrganizationDevicesCellularDataProfilesAssignments',
        security: [{ oauth2: ['sdwan:config:read'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/devices/cellular/data/profiles/assignments/batchCreate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.batchOrganizationDevicesCellularDataProfilesAssignmentsCreateParams,
      body: OrganizationsModel.batchOrganizationDevicesCellularDataProfilesAssignmentsCreateBody,
      response: {
        200: OrganizationsModel.batchOrganizationDevicesCellularDataProfilesAssignmentsCreateResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'configure',
          'devices',
          'cellular',
          'data',
          'profiles',
          'assignments',
        ],
        summary: 'Assign devices to a Cellular Data Management Profile in batch',
        description:
          'Assign devices to a Cellular Data Management Profile in batch. Creates up to 100 device-to-profile assignments and returns the created assignment IDs.',
        operationId: 'batchOrganizationDevicesCellularDataProfilesAssignmentsCreate',
      },
    },
  )
  .post(
    '/organizations/:organizationId/devices/cellular/data/profiles/assignments/bulkDelete',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.bulkOrganizationDevicesCellularDataProfilesAssignmentsDeleteParams,
      body: OrganizationsModel.bulkOrganizationDevicesCellularDataProfilesAssignmentsDeleteBody,
      response: { 204: t.Void() },
      detail: {
        tags: [
          'organizations',
          'configure',
          'devices',
          'cellular',
          'data',
          'profiles',
          'assignments',
        ],
        summary: 'Unassign devices from a Cellular Data Management Profile in batch',
        description:
          'Unassign devices from a Cellular Data Management Profile in batch. Removes up to 100 device-to-profile assignments and returns no response body on success.',
        operationId: 'bulkOrganizationDevicesCellularDataProfilesAssignmentsDelete',
      },
    },
  )
  .put(
    '/organizations/:organizationId/devices/cellular/data/profiles/:profileId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationDevicesCellularDataProfileParams,
      body: OrganizationsModel.updateOrganizationDevicesCellularDataProfileBody,
      response: { 200: OrganizationsModel.updateOrganizationDevicesCellularDataProfileResponse200 },
      detail: {
        tags: ['organizations', 'configure', 'devices', 'cellular', 'data', 'profiles'],
        summary: 'Update a Cellular Data Management Profile',
        description:
          'Update a Cellular Data Management Profile. Note that changes made to this endpoint will overwrite existing settings for the profile so the entire profile, rules and actions should be sent when making an update.',
        operationId: 'updateOrganizationDevicesCellularDataProfile',
      },
    },
  )
  .delete(
    '/organizations/:organizationId/devices/cellular/data/profiles/:profileId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationDevicesCellularDataProfileParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['organizations', 'configure', 'devices', 'cellular', 'data', 'profiles'],
        summary: 'Delete a cellular data management profile from this organization',
        description:
          'Delete a cellular data management profile from this organization. Removes the profile, including its associated rules and node assignments, and notifies affected devices of the resulting configuration change.',
        operationId: 'deleteOrganizationDevicesCellularDataProfile',
      },
    },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/usage/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationDevicesCellularDataUsageByDeviceParams,
      query: OrganizationsModel.getOrganizationDevicesCellularDataUsageByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationDevicesCellularDataUsageByDeviceResponse200,
      },
      detail: {
        tags: ['organizations', 'monitor', 'devices', 'cellular', 'data', 'usage', 'byDevice'],
        summary: 'List current cellular data usage for devices in this organization',
        description:
          "List current cellular data usage for devices in this organization. Returns a paginated per-device view of current SIM usage in each device's current usage period (as set by the device's configuration). Supports filtering by device serials.",
        operationId: 'getOrganizationDevicesCellularDataUsageByDevice',
      },
    },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/usage/history/byDevice/byInterval',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationDevicesCellularDataUsageHistoryByDeviceByIntervalParams,
      query:
        OrganizationsModel.getOrganizationDevicesCellularDataUsageHistoryByDeviceByIntervalQuery,
      response: {
        200: OrganizationsModel.getOrganizationDevicesCellularDataUsageHistoryByDeviceByIntervalResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'monitor',
          'devices',
          'cellular',
          'data',
          'usage',
          'history',
          'byDevice',
          'byInterval',
        ],
        summary:
          'List historical cellular data usage grouped by device and interval in this organization',
        description:
          'List historical cellular data usage grouped by device and interval in this organization. Returns a paginated per-device time series with per-SIM totals and supports the standard t0, t1, timespan, and interval query parameters.',
        operationId: 'getOrganizationDevicesCellularDataUsageHistoryByDeviceByInterval',
      },
    },
  )
  .get('/organizations/:organizationId/devices/cellular/geolocations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationDevicesCellularGeolocationsParams,
    query: OrganizationsModel.getOrganizationDevicesCellularGeolocationsQuery,
    response: { 200: OrganizationsModel.getOrganizationDevicesCellularGeolocationsResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'devices', 'cellular', 'geolocations'],
      summary: 'List the latest cellular geolocation telemetry for devices in an organization',
      description:
        'List the latest cellular geolocation telemetry for devices in an organization. Data is refreshed at most once every 90 minutes.',
      operationId: 'getOrganizationDevicesCellularGeolocations',
    },
  })
  .get(
    '/organizations/:organizationId/devices/cellular/uplinks/bands/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationDevicesCellularUplinksBandsByDeviceParams,
      query: OrganizationsModel.getOrganizationDevicesCellularUplinksBandsByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationDevicesCellularUplinksBandsByDeviceResponse200,
      },
      detail: {
        tags: ['organizations', 'monitor', 'devices', 'cellular', 'uplinks', 'bands', 'byDevice'],
        summary:
          'List the latest cellular uplink signal information for devices in an organization',
        description:
          'List the latest cellular uplink signal information for devices in an organization. Data is refreshed at most once every 90 minutes.',
        operationId: 'getOrganizationDevicesCellularUplinksBandsByDevice',
      },
    },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/uplinks/towers/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationDevicesCellularUplinksTowersByDeviceParams,
      query: OrganizationsModel.getOrganizationDevicesCellularUplinksTowersByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationDevicesCellularUplinksTowersByDeviceResponse200,
      },
      detail: {
        tags: ['organizations', 'monitor', 'devices', 'cellular', 'uplinks', 'towers', 'byDevice'],
        summary: 'List the latest cellular tower information for devices in an organization',
        description:
          'List the latest cellular tower information for devices in an organization. Data is refreshed at most once every 90 minutes.',
        operationId: 'getOrganizationDevicesCellularUplinksTowersByDevice',
      },
    },
  )
  .get('/organizations/:organizationId/devices/certificates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationDevicesCertificatesParams,
    query: OrganizationsModel.getOrganizationDevicesCertificatesQuery,
    response: { 200: OrganizationsModel.getOrganizationDevicesCertificatesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'devices', 'certificates'],
      summary: 'List device certificates for the organization',
      description:
        'List device certificates for the organization. Optionally filter by device serial numbers and feature types.',
      operationId: 'getOrganizationDevicesCertificates',
      security: [{ oauth2: ['dashboard:iam:config:read'] }],
    },
  })
  .get('/organizations/:organizationId/devices/controller/migrations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationDevicesControllerMigrationsParams,
    query: OrganizationsModel.getOrganizationDevicesControllerMigrationsQuery,
    response: { 200: OrganizationsModel.getOrganizationDevicesControllerMigrationsResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'devices', 'controller', 'migrations'],
      summary: 'Retrieve device migration statuses in an organization',
      description: 'Retrieve device migration statuses in an organization',
      operationId: 'getOrganizationDevicesControllerMigrations',
    },
  })
  .post('/organizations/:organizationId/devices/controller/migrations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationDevicesControllerMigrationParams,
    body: OrganizationsModel.createOrganizationDevicesControllerMigrationBody,
    response: { 201: OrganizationsModel.createOrganizationDevicesControllerMigrationResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'devices', 'controller', 'migrations'],
      summary: 'Migrate devices to another controller or management mode',
      description: 'Migrate devices to another controller or management mode',
      operationId: 'createOrganizationDevicesControllerMigration',
    },
  })
  .post('/organizations/:organizationId/devices/details/bulkUpdate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.bulkUpdateOrganizationDevicesDetailsParams,
    body: OrganizationsModel.bulkUpdateOrganizationDevicesDetailsBody,
    response: { 200: OrganizationsModel.bulkUpdateOrganizationDevicesDetailsResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'devices', 'details', 'bulkUpdate'],
      summary: 'Updating device details (currently only used for Catalyst devices)',
      description: 'Updating device details (currently only used for Catalyst devices)',
      operationId: 'bulkUpdateOrganizationDevicesDetails',
    },
  })
  .get('/organizations/:organizationId/devices/overview/byModel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationDevicesOverviewByModelParams,
    query: OrganizationsModel.getOrganizationDevicesOverviewByModelQuery,
    response: { 200: OrganizationsModel.getOrganizationDevicesOverviewByModelResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'devices', 'overview', 'byModel'],
      summary: 'Lists the count for each device model',
      description: 'Lists the count for each device model',
      operationId: 'getOrganizationDevicesOverviewByModel',
    },
  })
  .get('/organizations/:organizationId/devices/packetCapture/captures', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationDevicesPacketCaptureCapturesParams,
    query: OrganizationsModel.getOrganizationDevicesPacketCaptureCapturesQuery,
    response: { 200: OrganizationsModel.getOrganizationDevicesPacketCaptureCapturesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'devices', 'packetCapture', 'captures'],
      summary: 'List Packet Captures',
      description:
        'List Packet Captures. The current license level allows storage of up to 10 capture files in the cloud. When this limit is reached and a new capture is taken, the oldest capture will be automatically deleted to ensure sufficient space. Additional storage for switches will be available with an advantage license at a future date. These future capabilities will be consistent with what is available today via advantage licensing for access points.',
      operationId: 'getOrganizationDevicesPacketCaptureCaptures',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .post('/organizations/:organizationId/devices/packetCapture/captures', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationDevicesPacketCaptureCaptureParams,
    body: OrganizationsModel.createOrganizationDevicesPacketCaptureCaptureBody,
    response: { 201: OrganizationsModel.createOrganizationDevicesPacketCaptureCaptureResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'devices', 'packetCapture', 'captures'],
      summary: 'Perform a packet capture on a device and store in Meraki Cloud',
      description:
        'Perform a packet capture on a device and store in Meraki Cloud. Only a single switch may be chosen per request, while multiple access points are allowed at once.',
      operationId: 'createOrganizationDevicesPacketCaptureCapture',
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/bulkCreate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.bulkOrganizationDevicesPacketCaptureCapturesCreateParams,
      body: OrganizationsModel.bulkOrganizationDevicesPacketCaptureCapturesCreateBody,
      response: {
        201: OrganizationsModel.bulkOrganizationDevicesPacketCaptureCapturesCreateResponse201,
      },
      detail: {
        tags: ['organizations', 'configure', 'devices', 'packetCapture', 'captures'],
        summary: 'Perform a packet capture on multiple devices and store in Meraki Cloud.',
        description: 'Perform a packet capture on multiple devices and store in Meraki Cloud.',
        operationId: 'bulkOrganizationDevicesPacketCaptureCapturesCreate',
        security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/bulkDelete',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.bulkOrganizationDevicesPacketCaptureCapturesDeleteParams,
      body: OrganizationsModel.bulkOrganizationDevicesPacketCaptureCapturesDeleteBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['organizations', 'configure', 'devices', 'packetCapture', 'captures'],
        summary: 'BulkDelete packet captures from cloud',
        description: 'BulkDelete packet captures from cloud',
        operationId: 'bulkOrganizationDevicesPacketCaptureCapturesDelete',
        security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/devices/packetCapture/captures/:captureId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationDevicesPacketCaptureCaptureParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['organizations', 'configure', 'devices', 'packetCapture', 'captures'],
        summary: 'Delete a single packet capture from cloud using captureId',
        description: 'Delete a single packet capture from cloud using captureId',
        operationId: 'deleteOrganizationDevicesPacketCaptureCapture',
        security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/:captureId/downloadUrl/generate',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.generateOrganizationDevicesPacketCaptureCaptureDownloadUrlParams,
      response: {
        200: OrganizationsModel.generateOrganizationDevicesPacketCaptureCaptureDownloadUrlResponse200,
      },
      detail: {
        tags: ['organizations', 'configure', 'devices', 'packetCapture', 'captures', 'downloadUrl'],
        summary: 'Get presigned download URL for given packet capture id',
        description: 'Get presigned download URL for given packet capture id',
        operationId: 'generateOrganizationDevicesPacketCaptureCaptureDownloadUrl',
        security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/:captureId/stop',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.stopOrganizationDevicesPacketCaptureCaptureParams,
      body: OrganizationsModel.stopOrganizationDevicesPacketCaptureCaptureBody,
      response: { 201: OrganizationsModel.stopOrganizationDevicesPacketCaptureCaptureResponse201 },
      detail: {
        tags: ['organizations', 'configure', 'devices', 'packetCapture', 'captures'],
        summary: 'Stop a specific packet capture (not supported for Catalyst devices)',
        description: 'Stop a specific packet capture (not supported for Catalyst devices)',
        operationId: 'stopOrganizationDevicesPacketCaptureCapture',
        security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/devices/packetCapture/schedules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationDevicesPacketCaptureSchedulesParams,
      query: OrganizationsModel.getOrganizationDevicesPacketCaptureSchedulesQuery,
      response: { 200: OrganizationsModel.getOrganizationDevicesPacketCaptureSchedulesResponse200 },
      detail: {
        tags: ['organizations', 'configure', 'devices', 'packetCapture', 'schedules'],
        summary: 'List the Packet Capture Schedules',
        description: 'List the Packet Capture Schedules',
        operationId: 'getOrganizationDevicesPacketCaptureSchedules',
        security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/schedules',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.createOrganizationDevicesPacketCaptureScheduleParams,
      body: OrganizationsModel.createOrganizationDevicesPacketCaptureScheduleBody,
      response: {
        201: OrganizationsModel.createOrganizationDevicesPacketCaptureScheduleResponse201,
      },
      detail: {
        tags: ['organizations', 'configure', 'devices', 'packetCapture', 'schedules'],
        summary: 'Create a schedule for packet capture',
        description: 'Create a schedule for packet capture',
        operationId: 'createOrganizationDevicesPacketCaptureSchedule',
        security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/schedules/reorder',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.reorderOrganizationDevicesPacketCaptureSchedulesParams,
      body: OrganizationsModel.reorderOrganizationDevicesPacketCaptureSchedulesBody,
      response: {
        200: OrganizationsModel.reorderOrganizationDevicesPacketCaptureSchedulesResponse200,
      },
      detail: {
        tags: ['organizations', 'configure', 'devices', 'packetCapture', 'schedules'],
        summary: 'Bulk update priorities of pcap schedules',
        description: 'Bulk update priorities of pcap schedules',
        operationId: 'reorderOrganizationDevicesPacketCaptureSchedules',
        security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
      },
    },
  )
  .put(
    '/organizations/:organizationId/devices/packetCapture/schedules/:scheduleId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationDevicesPacketCaptureScheduleParams,
      body: OrganizationsModel.updateOrganizationDevicesPacketCaptureScheduleBody,
      response: {
        200: OrganizationsModel.updateOrganizationDevicesPacketCaptureScheduleResponse200,
      },
      detail: {
        tags: ['organizations', 'configure', 'devices', 'packetCapture', 'schedules'],
        summary: 'Update a schedule for packet capture',
        description: 'Update a schedule for packet capture',
        operationId: 'updateOrganizationDevicesPacketCaptureSchedule',
        security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/devices/packetCapture/schedules/:scheduleId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationDevicesPacketCaptureScheduleParams,
      body: OrganizationsModel.deleteOrganizationDevicesPacketCaptureScheduleBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['organizations', 'configure', 'devices', 'packetCapture', 'schedules'],
        summary: 'Delete schedule from cloud',
        description: 'Delete schedule from cloud',
        operationId: 'deleteOrganizationDevicesPacketCaptureSchedule',
        security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/devices/powerModules/statuses/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationDevicesPowerModulesStatusesByDeviceParams,
      query: OrganizationsModel.getOrganizationDevicesPowerModulesStatusesByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationDevicesPowerModulesStatusesByDeviceResponse200,
      },
      detail: {
        tags: ['organizations', 'monitor', 'devices', 'powerModules', 'statuses', 'byDevice'],
        summary:
          'List the most recent status information for power modules in rackmount MX and MS devices that support them',
        description:
          'List the most recent status information for power modules in rackmount MX and MS devices that support them. The data returned by this endpoint is updated every 5 minutes.',
        operationId: 'getOrganizationDevicesPowerModulesStatusesByDevice',
        security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/devices/provisioning/statuses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationDevicesProvisioningStatusesParams,
    query: OrganizationsModel.getOrganizationDevicesProvisioningStatusesQuery,
    response: { 200: OrganizationsModel.getOrganizationDevicesProvisioningStatusesResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'devices', 'provisioning', 'statuses'],
      summary: 'List the provisioning statuses information for devices in an organization.',
      description: 'List the provisioning statuses information for devices in an organization.',
      operationId: 'getOrganizationDevicesProvisioningStatuses',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/organizations/:organizationId/devices/statuses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationDevicesStatusesParams,
    query: OrganizationsModel.getOrganizationDevicesStatusesQuery,
    response: { 200: OrganizationsModel.getOrganizationDevicesStatusesResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'devices', 'statuses'],
      summary: 'List the status of every Meraki device in the organization',
      description: 'List the status of every Meraki device in the organization',
      operationId: 'getOrganizationDevicesStatuses',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/organizations/:organizationId/devices/statuses/overview', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationDevicesStatusesOverviewParams,
    query: OrganizationsModel.getOrganizationDevicesStatusesOverviewQuery,
    response: { 200: OrganizationsModel.getOrganizationDevicesStatusesOverviewResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'devices', 'statuses', 'overview'],
      summary: 'Return an overview of current device statuses',
      description: 'Return an overview of current device statuses',
      operationId: 'getOrganizationDevicesStatusesOverview',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/devices/syslog/servers/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationDevicesSyslogServersByNetworkParams,
      query: OrganizationsModel.getOrganizationDevicesSyslogServersByNetworkQuery,
      response: { 200: OrganizationsModel.getOrganizationDevicesSyslogServersByNetworkResponse200 },
      detail: {
        tags: ['organizations', 'configure', 'devices', 'syslog', 'servers', 'byNetwork'],
        summary: 'Returns syslog servers configured for the networks within an organization.',
        description: 'Returns syslog servers configured for the networks within an organization.',
        operationId: 'getOrganizationDevicesSyslogServersByNetwork',
        security: [{ oauth2: ['dashboard:general:config:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/devices/syslog/servers/roles/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationDevicesSyslogServersRolesByNetworkParams,
      query: OrganizationsModel.getOrganizationDevicesSyslogServersRolesByNetworkQuery,
      response: {
        200: OrganizationsModel.getOrganizationDevicesSyslogServersRolesByNetworkResponse200,
      },
      detail: {
        tags: ['organizations', 'configure', 'devices', 'syslog', 'servers', 'roles', 'byNetwork'],
        summary: 'Returns roles that can be assigned to a syslog server for a given network.',
        description: 'Returns roles that can be assigned to a syslog server for a given network.',
        operationId: 'getOrganizationDevicesSyslogServersRolesByNetwork',
        security: [{ oauth2: ['dashboard:general:config:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/devices/system/memory/usage/history/byInterval',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationDevicesSystemMemoryUsageHistoryByIntervalParams,
      query: OrganizationsModel.getOrganizationDevicesSystemMemoryUsageHistoryByIntervalQuery,
      response: {
        200: OrganizationsModel.getOrganizationDevicesSystemMemoryUsageHistoryByIntervalResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'monitor',
          'devices',
          'system',
          'memory',
          'usage',
          'history',
          'byInterval',
        ],
        summary: 'Return the memory utilization history in kB for devices in the organization.',
        description: 'Return the memory utilization history in kB for devices in the organization.',
        operationId: 'getOrganizationDevicesSystemMemoryUsageHistoryByInterval',
        security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/devices/uplinks/addresses/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationDevicesUplinksAddressesByDeviceParams,
      query: OrganizationsModel.getOrganizationDevicesUplinksAddressesByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationDevicesUplinksAddressesByDeviceResponse200,
      },
      detail: {
        tags: ['organizations', 'monitor', 'devices', 'uplinks', 'addresses', 'byDevice'],
        summary: 'List the current uplink addresses for devices in an organization.',
        description: 'List the current uplink addresses for devices in an organization.',
        operationId: 'getOrganizationDevicesUplinksAddressesByDevice',
        security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/devices/uplinksLossAndLatency', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationDevicesUplinksLossAndLatencyParams,
    query: OrganizationsModel.getOrganizationDevicesUplinksLossAndLatencyQuery,
    response: { 200: OrganizationsModel.getOrganizationDevicesUplinksLossAndLatencyResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'devices', 'uplinks', 'uplinksLossAndLatency'],
      summary:
        'Return the uplink loss and latency for every MX in the organization from at latest 2 minutes ago',
      description:
        'Return the uplink loss and latency for every MX in the organization from at latest 2 minutes ago',
      operationId: 'getOrganizationDevicesUplinksLossAndLatency',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/organizations/:organizationId/earlyAccess/features', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationEarlyAccessFeaturesParams,
    response: { 200: OrganizationsModel.getOrganizationEarlyAccessFeaturesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'earlyAccess', 'features'],
      summary: 'List the available early access features for organization',
      description: 'List the available early access features for organization',
      operationId: 'getOrganizationEarlyAccessFeatures',
      security: [{ oauth2: ['dashboard:iam:config:read'] }],
    },
  })
  .get('/organizations/:organizationId/earlyAccess/features/optIns', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationEarlyAccessFeaturesOptInsParams,
    response: { 200: OrganizationsModel.getOrganizationEarlyAccessFeaturesOptInsResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'earlyAccess', 'features', 'optIns'],
      summary: 'List the early access feature opt-ins for an organization',
      description: 'List the early access feature opt-ins for an organization',
      operationId: 'getOrganizationEarlyAccessFeaturesOptIns',
      security: [{ oauth2: ['dashboard:iam:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/earlyAccess/features/optIns', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationEarlyAccessFeaturesOptInParams,
    body: OrganizationsModel.createOrganizationEarlyAccessFeaturesOptInBody,
    response: { 200: OrganizationsModel.createOrganizationEarlyAccessFeaturesOptInResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'earlyAccess', 'features', 'optIns'],
      summary: 'Create a new early access feature opt-in for an organization',
      description: 'Create a new early access feature opt-in for an organization',
      operationId: 'createOrganizationEarlyAccessFeaturesOptIn',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/earlyAccess/features/optIns/:optInId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationEarlyAccessFeaturesOptInParams,
    response: { 200: OrganizationsModel.getOrganizationEarlyAccessFeaturesOptInResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'earlyAccess', 'features', 'optIns'],
      summary: 'Show an early access feature opt-in for an organization',
      description: 'Show an early access feature opt-in for an organization',
      operationId: 'getOrganizationEarlyAccessFeaturesOptIn',
      security: [{ oauth2: ['dashboard:iam:config:read'] }],
    },
  })
  .put(
    '/organizations/:organizationId/earlyAccess/features/optIns/:optInId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationEarlyAccessFeaturesOptInParams,
      body: OrganizationsModel.updateOrganizationEarlyAccessFeaturesOptInBody,
      response: { 200: OrganizationsModel.updateOrganizationEarlyAccessFeaturesOptInResponse200 },
      detail: {
        tags: ['organizations', 'configure', 'earlyAccess', 'features', 'optIns'],
        summary: 'Update an early access feature opt-in for an organization',
        description: 'Update an early access feature opt-in for an organization',
        operationId: 'updateOrganizationEarlyAccessFeaturesOptIn',
        security: [{ oauth2: ['dashboard:iam:config:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/earlyAccess/features/optIns/:optInId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationEarlyAccessFeaturesOptInParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['organizations', 'configure', 'earlyAccess', 'features', 'optIns'],
        summary: 'Delete an early access feature opt-in',
        description: 'Delete an early access feature opt-in',
        operationId: 'deleteOrganizationEarlyAccessFeaturesOptIn',
        security: [{ oauth2: ['dashboard:iam:config:write'] }],
      },
    },
  )
  .get('/organizations/:organizationId/firmware/upgrades', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationFirmwareUpgradesParams,
    query: OrganizationsModel.getOrganizationFirmwareUpgradesQuery,
    response: { 200: OrganizationsModel.getOrganizationFirmwareUpgradesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'firmware', 'upgrades'],
      summary: 'Get firmware upgrade information for an organization',
      description: 'Get firmware upgrade information for an organization',
      operationId: 'getOrganizationFirmwareUpgrades',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .get('/organizations/:organizationId/firmware/upgrades/byDevice', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationFirmwareUpgradesByDeviceParams,
    query: OrganizationsModel.getOrganizationFirmwareUpgradesByDeviceQuery,
    response: { 200: OrganizationsModel.getOrganizationFirmwareUpgradesByDeviceResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'firmware', 'upgrades', 'byDevice'],
      summary: 'Get firmware upgrade status for the filtered devices',
      description:
        'Get firmware upgrade status for the filtered devices. This endpoint supports Meraki switches, access points, and campus gateways.',
      operationId: 'getOrganizationFirmwareUpgradesByDevice',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/organizations/:organizationId/floorPlans/autoLocate/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationFloorPlansAutoLocateDevicesParams,
    query: OrganizationsModel.getOrganizationFloorPlansAutoLocateDevicesQuery,
    response: { 200: OrganizationsModel.getOrganizationFloorPlansAutoLocateDevicesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'floorPlans', 'autoLocate', 'devices'],
      summary: 'List auto locate details for each device in your organization',
      description: 'List auto locate details for each device in your organization',
      operationId: 'getOrganizationFloorPlansAutoLocateDevices',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .get('/organizations/:organizationId/floorPlans/autoLocate/statuses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationFloorPlansAutoLocateStatusesParams,
    query: OrganizationsModel.getOrganizationFloorPlansAutoLocateStatusesQuery,
    response: { 200: OrganizationsModel.getOrganizationFloorPlansAutoLocateStatusesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'floorPlans', 'autoLocate', 'statuses'],
      summary: 'List the status of auto locate for each floorplan in your organization',
      description: 'List the status of auto locate for each floorplan in your organization',
      operationId: 'getOrganizationFloorPlansAutoLocateStatuses',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .get('/organizations/:organizationId/insight/applications', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationInsightApplicationsParams,
    response: { 200: OrganizationsModel.getOrganizationInsightApplicationsResponse200 },
    detail: {
      tags: ['insight', 'configure', 'applications'],
      summary: 'List all Insight tracked applications',
      description: 'List all Insight tracked applications',
      operationId: 'getOrganizationInsightApplications',
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
    },
  })
  .get('/organizations/:organizationId/insight/monitoredMediaServers', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationInsightMonitoredMediaServersParams,
    response: { 200: OrganizationsModel.getOrganizationInsightMonitoredMediaServersResponse200 },
    detail: {
      tags: ['insight', 'configure', 'monitoredMediaServers'],
      summary: 'List the monitored media servers for this organization',
      description:
        'List the monitored media servers for this organization. Only valid for organizations with Meraki Insight.',
      operationId: 'getOrganizationInsightMonitoredMediaServers',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/insight/monitoredMediaServers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationInsightMonitoredMediaServerParams,
    body: OrganizationsModel.createOrganizationInsightMonitoredMediaServerBody,
    response: { 201: OrganizationsModel.createOrganizationInsightMonitoredMediaServerResponse201 },
    detail: {
      tags: ['insight', 'configure', 'monitoredMediaServers'],
      summary: 'Add a media server to be monitored for this organization',
      description:
        'Add a media server to be monitored for this organization. Only valid for organizations with Meraki Insight.',
      operationId: 'createOrganizationInsightMonitoredMediaServer',
    },
  })
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationInsightMonitoredMediaServerParams,
      response: { 200: OrganizationsModel.getOrganizationInsightMonitoredMediaServerResponse200 },
      detail: {
        tags: ['insight', 'configure', 'monitoredMediaServers'],
        summary: 'Return a monitored media server for this organization',
        description:
          'Return a monitored media server for this organization. Only valid for organizations with Meraki Insight.',
        operationId: 'getOrganizationInsightMonitoredMediaServer',
      },
    },
  )
  .put(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationInsightMonitoredMediaServerParams,
      body: OrganizationsModel.updateOrganizationInsightMonitoredMediaServerBody,
      response: {
        200: OrganizationsModel.updateOrganizationInsightMonitoredMediaServerResponse200,
      },
      detail: {
        tags: ['insight', 'configure', 'monitoredMediaServers'],
        summary: 'Update a monitored media server for this organization',
        description:
          'Update a monitored media server for this organization. Only valid for organizations with Meraki Insight.',
        operationId: 'updateOrganizationInsightMonitoredMediaServer',
      },
    },
  )
  .delete(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationInsightMonitoredMediaServerParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['insight', 'configure', 'monitoredMediaServers'],
        summary: 'Delete a monitored media server from this organization',
        description:
          'Delete a monitored media server from this organization. Only valid for organizations with Meraki Insight.',
        operationId: 'deleteOrganizationInsightMonitoredMediaServer',
      },
    },
  )
  .get('/organizations/:organizationId/integrations/deployable', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationIntegrationsDeployableParams,
    response: { 200: OrganizationsModel.getOrganizationIntegrationsDeployableResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'integrations', 'deployable'],
      summary: 'Provides a list of integrations that can be enabled for an Organization.',
      description: 'Provides a list of integrations that can be enabled for an Organization.',
      operationId: 'getOrganizationIntegrationsDeployable',
    },
  })
  .get('/organizations/:organizationId/integrations/deployed', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationIntegrationsDeployedParams,
    response: { 200: OrganizationsModel.getOrganizationIntegrationsDeployedResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'integrations', 'deployed'],
      summary: 'Provides a list of integrations enabled for an Organization.',
      description: 'Provides a list of integrations enabled for an Organization.',
      operationId: 'getOrganizationIntegrationsDeployed',
    },
  })
  .get('/organizations/:organizationId/integrations/xdr/networks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationIntegrationsXdrNetworksParams,
    query: OrganizationsModel.getOrganizationIntegrationsXdrNetworksQuery,
    response: { 200: OrganizationsModel.getOrganizationIntegrationsXdrNetworksResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'integrations', 'xdr', 'networks'],
      summary: 'Returns the networks in the organization that have XDR enabled',
      description: 'Returns the networks in the organization that have XDR enabled',
      operationId: 'getOrganizationIntegrationsXdrNetworks',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post(
    '/organizations/:organizationId/integrations/xdr/networks/disable',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.disableOrganizationIntegrationsXdrNetworksParams,
      body: OrganizationsModel.disableOrganizationIntegrationsXdrNetworksBody,
      response: { 200: OrganizationsModel.disableOrganizationIntegrationsXdrNetworksResponse200 },
      detail: {
        tags: ['organizations', 'configure', 'integrations', 'xdr', 'networks'],
        summary: 'Disable XDR on networks',
        description: 'Disable XDR on networks',
        operationId: 'disableOrganizationIntegrationsXdrNetworks',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/integrations/xdr/networks/enable',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.enableOrganizationIntegrationsXdrNetworksParams,
      body: OrganizationsModel.enableOrganizationIntegrationsXdrNetworksBody,
      response: { 200: OrganizationsModel.enableOrganizationIntegrationsXdrNetworksResponse200 },
      detail: {
        tags: ['organizations', 'configure', 'integrations', 'xdr', 'networks'],
        summary: 'Enable XDR on networks',
        description: 'Enable XDR on networks',
        operationId: 'enableOrganizationIntegrationsXdrNetworks',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .post('/organizations/:organizationId/inventory/claim', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.claimIntoOrganizationInventoryParams,
    body: OrganizationsModel.claimIntoOrganizationInventoryBody,
    response: { 200: OrganizationsModel.claimIntoOrganizationInventoryResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'inventory'],
      summary: 'Claim a list of devices, licenses, and/or orders into an organization inventory',
      description:
        "Claim a list of devices, licenses, and/or orders into an organization inventory. When claiming by order, all devices and licenses in the order will be claimed; licenses will be added to the organization and devices will be placed in the organization's inventory. This operation can be used up to ten times within a single five minute window.",
      operationId: 'claimIntoOrganizationInventory',
      security: [{ oauth2: ['dashboard:licensing:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/inventory/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationInventoryDevicesParams,
    query: OrganizationsModel.getOrganizationInventoryDevicesQuery,
    response: { 200: OrganizationsModel.getOrganizationInventoryDevicesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'inventory', 'devices'],
      summary: 'Return the device inventory for an organization',
      description: 'Return the device inventory for an organization',
      operationId: 'getOrganizationInventoryDevices',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .get('/organizations/:organizationId/inventory/devices/eox/overview', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationInventoryDevicesEoxOverviewParams,
    response: { 200: OrganizationsModel.getOrganizationInventoryDevicesEoxOverviewResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'inventory', 'devices', 'eox'],
      summary:
        'Fetch the EOX summary for an organization, including counts of devices that are end-of-sale, end-of-support, and end-of-support-soon.',
      description:
        'Fetch the EOX summary for an organization, including counts of devices that are end-of-sale, end-of-support, and end-of-support-soon.',
      operationId: 'getOrganizationInventoryDevicesEoxOverview',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/inventory/devices/swaps/bulk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationInventoryDevicesSwapsBulkParams,
    body: OrganizationsModel.createOrganizationInventoryDevicesSwapsBulkBody,
    response: { 207: OrganizationsModel.createOrganizationInventoryDevicesSwapsBulkResponse207 },
    detail: {
      tags: ['organizations', 'configure', 'inventory', 'devices', 'swaps', 'bulk'],
      summary:
        'Swap the devices identified by devices.old with a devices.new, then perform the :afterAction on the devices.old.',
      description:
        'Swap the devices identified by devices.old with a devices.new, then perform the :afterAction on the devices.old.',
      operationId: 'createOrganizationInventoryDevicesSwapsBulk',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/inventory/devices/swaps/bulk/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationInventoryDevicesSwapsBulkParams,
    response: { 200: OrganizationsModel.getOrganizationInventoryDevicesSwapsBulkResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'inventory', 'devices', 'swaps', 'bulk'],
      summary: 'List of device swaps for a given request ID ({id}).',
      description: 'List of device swaps for a given request ID ({id}).',
      operationId: 'getOrganizationInventoryDevicesSwapsBulk',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .get('/organizations/:organizationId/inventory/devices/:serial', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationInventoryDeviceParams,
    response: { 200: OrganizationsModel.getOrganizationInventoryDeviceResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'inventory', 'devices'],
      summary: 'Return a single device from the inventory of an organization',
      description: 'Return a single device from the inventory of an organization',
      operationId: 'getOrganizationInventoryDevice',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/inventory/orders/claim', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.claimOrganizationInventoryOrdersParams,
    body: OrganizationsModel.claimOrganizationInventoryOrdersBody,
    response: { 200: OrganizationsModel.claimOrganizationInventoryOrdersResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'inventory', 'orders'],
      summary: 'Claim an order by the secure unique order claim number, the order claim id',
      description: 'Claim an order by the secure unique order claim number, the order claim id',
      operationId: 'claimOrganizationInventoryOrders',
    },
  })
  .post('/organizations/:organizationId/inventory/orders/preview', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.previewOrganizationInventoryOrdersParams,
    body: OrganizationsModel.previewOrganizationInventoryOrdersBody,
    response: { 200: OrganizationsModel.previewOrganizationInventoryOrdersResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'inventory', 'orders'],
      summary: 'Preview the results and status of an order claim by the secure order id',
      description: 'Preview the results and status of an order claim by the secure order id',
      operationId: 'previewOrganizationInventoryOrders',
    },
  })
  .post('/organizations/:organizationId/inventory/release', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.releaseFromOrganizationInventoryParams,
    body: OrganizationsModel.releaseFromOrganizationInventoryBody,
    response: { 200: OrganizationsModel.releaseFromOrganizationInventoryResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'inventory'],
      summary: 'Release a list of claimed devices from an organization.',
      description: 'Release a list of claimed devices from an organization.',
      operationId: 'releaseFromOrganizationInventory',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/licenses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationLicensesParams,
    query: OrganizationsModel.getOrganizationLicensesQuery,
    response: { 200: OrganizationsModel.getOrganizationLicensesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'licenses'],
      summary: 'List the licenses for an organization',
      description: 'List the licenses for an organization',
      operationId: 'getOrganizationLicenses',
      security: [{ oauth2: ['dashboard:licensing:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/licenses/assignSeats', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.assignOrganizationLicensesSeatsParams,
    body: OrganizationsModel.assignOrganizationLicensesSeatsBody,
    response: { 200: OrganizationsModel.assignOrganizationLicensesSeatsResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'licenses'],
      summary: 'Assign SM seats to a network',
      description:
        'Assign SM seats to a network. This will increase the managed SM device limit of the network',
      operationId: 'assignOrganizationLicensesSeats',
      security: [{ oauth2: ['dashboard:licensing:config:write'] }],
    },
  })
  .post('/organizations/:organizationId/licenses/move', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.moveOrganizationLicensesParams,
    body: OrganizationsModel.moveOrganizationLicensesBody,
    response: { 200: OrganizationsModel.moveOrganizationLicensesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'licenses'],
      summary: 'Move licenses to another organization',
      description:
        'Move licenses to another organization. This will also move any devices that the licenses are assigned to',
      operationId: 'moveOrganizationLicenses',
      security: [{ oauth2: ['dashboard:licensing:config:write'] }],
    },
  })
  .post('/organizations/:organizationId/licenses/moveSeats', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.moveOrganizationLicensesSeatsParams,
    body: OrganizationsModel.moveOrganizationLicensesSeatsBody,
    response: { 200: OrganizationsModel.moveOrganizationLicensesSeatsResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'licenses'],
      summary: 'Move SM seats to another organization',
      description: 'Move SM seats to another organization',
      operationId: 'moveOrganizationLicensesSeats',
      security: [{ oauth2: ['dashboard:licensing:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/licenses/overview', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationLicensesOverviewParams,
    response: { 200: OrganizationsModel.getOrganizationLicensesOverviewResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'licenses', 'overview'],
      summary: 'Return an overview of the license state for an organization',
      description: 'Return an overview of the license state for an organization',
      operationId: 'getOrganizationLicensesOverview',
      security: [{ oauth2: ['dashboard:licensing:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/licenses/renewSeats', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.renewOrganizationLicensesSeatsParams,
    body: OrganizationsModel.renewOrganizationLicensesSeatsBody,
    response: { 200: OrganizationsModel.renewOrganizationLicensesSeatsResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'licenses'],
      summary: 'Renew SM seats of a license',
      description:
        'Renew SM seats of a license. This will extend the license expiration date of managed SM devices covered by this license',
      operationId: 'renewOrganizationLicensesSeats',
      security: [{ oauth2: ['dashboard:licensing:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/licenses/:licenseId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationLicenseParams,
    response: { 200: OrganizationsModel.getOrganizationLicenseResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'licenses'],
      summary: 'Display a license',
      description: 'Display a license',
      operationId: 'getOrganizationLicense',
      security: [{ oauth2: ['dashboard:licensing:config:read'] }],
    },
  })
  .put('/organizations/:organizationId/licenses/:licenseId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationLicenseParams,
    body: OrganizationsModel.updateOrganizationLicenseBody,
    response: { 200: OrganizationsModel.updateOrganizationLicenseResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'licenses'],
      summary: 'Update a license',
      description: 'Update a license',
      operationId: 'updateOrganizationLicense',
      security: [{ oauth2: ['dashboard:licensing:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/licensing/coterm/licenses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationLicensingCotermLicensesParams,
    query: OrganizationsModel.getOrganizationLicensingCotermLicensesQuery,
    response: { 200: OrganizationsModel.getOrganizationLicensingCotermLicensesResponse200 },
    detail: {
      tags: ['licensing', 'configure', 'coterm', 'licenses'],
      summary: 'List the licenses in a coterm organization',
      description: 'List the licenses in a coterm organization',
      operationId: 'getOrganizationLicensingCotermLicenses',
      security: [{ oauth2: ['dashboard:licensing:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/licensing/coterm/licenses/move', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.moveOrganizationLicensingCotermLicensesParams,
    body: OrganizationsModel.moveOrganizationLicensingCotermLicensesBody,
    response: { 200: OrganizationsModel.moveOrganizationLicensingCotermLicensesResponse200 },
    detail: {
      tags: ['licensing', 'configure', 'coterm', 'licenses'],
      summary: 'Moves a license to a different organization (coterm only)',
      description: 'Moves a license to a different organization (coterm only)',
      operationId: 'moveOrganizationLicensingCotermLicenses',
      security: [{ oauth2: ['dashboard:licensing:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/loginSecurity', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationLoginSecurityParams,
    response: { 200: OrganizationsModel.getOrganizationLoginSecurityResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'loginSecurity'],
      summary: 'Returns the login security settings for an organization.',
      description: 'Returns the login security settings for an organization.',
      operationId: 'getOrganizationLoginSecurity',
      security: [{ oauth2: ['dashboard:iam:config:read'] }],
    },
  })
  .put('/organizations/:organizationId/loginSecurity', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationLoginSecurityParams,
    body: OrganizationsModel.updateOrganizationLoginSecurityBody,
    response: { 200: OrganizationsModel.updateOrganizationLoginSecurityResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'loginSecurity'],
      summary: 'Update the login security settings for an organization',
      description: 'Update the login security settings for an organization',
      operationId: 'updateOrganizationLoginSecurity',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/networks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationNetworksParams,
    query: OrganizationsModel.getOrganizationNetworksQuery,
    response: { 200: OrganizationsModel.getOrganizationNetworksResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'networks'],
      summary: 'List the networks that the user has privileges on in an organization',
      description: 'List the networks that the user has privileges on in an organization',
      operationId: 'getOrganizationNetworks',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/networks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationNetworkParams,
    body: OrganizationsModel.createOrganizationNetworkBody,
    response: { 201: OrganizationsModel.createOrganizationNetworkResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'networks'],
      summary: 'Create a network',
      description: 'Create a network',
      operationId: 'createOrganizationNetwork',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .post('/organizations/:organizationId/networks/combine', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.combineOrganizationNetworksParams,
    body: OrganizationsModel.combineOrganizationNetworksBody,
    response: { 200: OrganizationsModel.combineOrganizationNetworksResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'networks'],
      summary: 'Combine multiple networks into a single network',
      description: 'Combine multiple networks into a single network',
      operationId: 'combineOrganizationNetworks',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/networks/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationNetworksGroupsParams,
    query: OrganizationsModel.getOrganizationNetworksGroupsQuery,
    response: { 200: OrganizationsModel.getOrganizationNetworksGroupsResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'networks', 'groups'],
      summary: 'List the network groups in an organization',
      description: 'List the network groups in an organization',
      operationId: 'getOrganizationNetworksGroups',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/networks/groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationNetworksGroupParams,
    body: OrganizationsModel.createOrganizationNetworksGroupBody,
    response: { 201: OrganizationsModel.createOrganizationNetworksGroupResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'networks', 'groups'],
      summary: 'Create a network group',
      description: 'Create a network group',
      operationId: 'createOrganizationNetworksGroup',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get(
    '/organizations/:organizationId/networks/groups/overview/byGroup',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationNetworksGroupsOverviewByGroupParams,
      query: OrganizationsModel.getOrganizationNetworksGroupsOverviewByGroupQuery,
      response: { 200: OrganizationsModel.getOrganizationNetworksGroupsOverviewByGroupResponse200 },
      detail: {
        tags: ['organizations', 'monitor', 'networks', 'groups', 'overview', 'byGroup'],
        summary:
          'List the client and status overview information for the network groups in an organization',
        description:
          'List the client and status overview information for the network groups in an organization. Usage is measured in kilobytes and from the last seven days.',
        operationId: 'getOrganizationNetworksGroupsOverviewByGroup',
        security: [{ oauth2: ['dashboard:general:config:read'] }],
      },
    },
  )
  .put('/organizations/:organizationId/networks/groups/:groupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationNetworksGroupParams,
    body: OrganizationsModel.updateOrganizationNetworksGroupBody,
    response: { 200: OrganizationsModel.updateOrganizationNetworksGroupResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'networks', 'groups'],
      summary: 'Update a network group',
      description: 'Update a network group',
      operationId: 'updateOrganizationNetworksGroup',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .delete('/organizations/:organizationId/networks/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationNetworksGroupParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations', 'configure', 'networks', 'groups'],
      summary: 'Delete a network group',
      description: 'Delete a network group',
      operationId: 'deleteOrganizationNetworksGroup',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .post(
    '/organizations/:organizationId/networks/groups/:groupId/bulkAssign',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.bulkOrganizationNetworksGroupAssignParams,
      body: OrganizationsModel.bulkOrganizationNetworksGroupAssignBody,
      response: { 200: OrganizationsModel.bulkOrganizationNetworksGroupAssignResponse200 },
      detail: {
        tags: ['organizations', 'configure', 'networks', 'groups'],
        summary: 'Add networks to a network group',
        description: 'Add networks to a network group',
        operationId: 'bulkOrganizationNetworksGroupAssign',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/networks/groups/:groupId/bulkUnassign',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.bulkOrganizationNetworksGroupUnassignParams,
      body: OrganizationsModel.bulkOrganizationNetworksGroupUnassignBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['organizations', 'configure', 'networks', 'groups'],
        summary: 'Remove networks from a network group',
        description: 'Remove networks from a network group',
        operationId: 'bulkOrganizationNetworksGroupUnassign',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .get('/organizations/:organizationId/networks/moves', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getNetworkMovesParams,
    query: OrganizationsModel.getNetworkMovesQuery,
    response: { 200: OrganizationsModel.getNetworkMovesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'networks', 'moves'],
      summary: 'Return a list of network move operations in the organization',
      description: 'Return a list of network move operations in the organization',
      operationId: 'getNetworkMoves',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/networks/moves', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createNetworkMoveParams,
    body: OrganizationsModel.createNetworkMoveBody,
    response: { 201: OrganizationsModel.createNetworkMoveResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'networks'],
      summary: 'Move networks from one organization to another',
      description:
        'Move networks from one organization to another. Cross-shard moves must be enabled for your organization. For more information and caveats around network move limitations see the Network Portability documentation.',
      operationId: 'createNetworkMove',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/openapiSpec', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationOpenapiSpecParams,
    query: OrganizationsModel.getOrganizationOpenapiSpecQuery,
    response: { 200: OrganizationsModel.getOrganizationOpenapiSpecResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'openapiSpec'],
      summary: "Return the OpenAPI Specification of the organization's API documentation in JSON",
      description:
        "Return the OpenAPI Specification of the organization's API documentation in JSON",
      operationId: 'getOrganizationOpenapiSpec',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/organizations/:organizationId/policies/assignments/byClient', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationPoliciesAssignmentsByClientParams,
    query: OrganizationsModel.getOrganizationPoliciesAssignmentsByClientQuery,
    response: { 200: OrganizationsModel.getOrganizationPoliciesAssignmentsByClientResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'policies', 'assignments', 'byClient'],
      summary: 'Get policies for all clients with policies',
      description: 'Get policies for all clients with policies',
      operationId: 'getOrganizationPoliciesAssignmentsByClient',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/policies/global/firewall/applicationCategories',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationPoliciesGlobalFirewallApplicationCategoriesParams,
      response: {
        200: OrganizationsModel.getOrganizationPoliciesGlobalFirewallApplicationCategoriesResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'configure',
          'policies',
          'global',
          'firewall',
          'applicationCategories',
        ],
        summary: 'List application categories with their associated applications',
        description: 'List application categories with their associated applications',
        operationId: 'getOrganizationPoliciesGlobalFirewallApplicationCategories',
      },
    },
  )
  .get(
    '/organizations/:organizationId/policies/global/firewall/rulesets',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationPoliciesGlobalFirewallRulesetsParams,
      query: OrganizationsModel.getOrganizationPoliciesGlobalFirewallRulesetsQuery,
      response: {
        200: OrganizationsModel.getOrganizationPoliciesGlobalFirewallRulesetsResponse200,
      },
      detail: {
        tags: ['organizations', 'configure', 'policies', 'global', 'firewall', 'rulesets'],
        summary: 'List Organization-Wide Policy Firewall Rulesets',
        description: 'List Organization-Wide Policy Firewall Rulesets',
        operationId: 'getOrganizationPoliciesGlobalFirewallRulesets',
        security: [{ oauth2: ['dashboard:general:config:read'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/policies/global/firewall/rulesets',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.createOrganizationPoliciesGlobalFirewallRulesetParams,
      body: OrganizationsModel.createOrganizationPoliciesGlobalFirewallRulesetBody,
      response: {
        201: OrganizationsModel.createOrganizationPoliciesGlobalFirewallRulesetResponse201,
      },
      detail: {
        tags: ['organizations', 'configure', 'policies', 'global', 'firewall', 'rulesets'],
        summary: 'Create an Organization-Wide Policy Firewall Ruleset',
        description: 'Create an Organization-Wide Policy Firewall Ruleset',
        operationId: 'createOrganizationPoliciesGlobalFirewallRuleset',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationPoliciesGlobalFirewallRulesetsRulesParams,
      query: OrganizationsModel.getOrganizationPoliciesGlobalFirewallRulesetsRulesQuery,
      response: {
        200: OrganizationsModel.getOrganizationPoliciesGlobalFirewallRulesetsRulesResponse200,
      },
      detail: {
        tags: ['organizations', 'configure', 'policies', 'global', 'firewall', 'rulesets', 'rules'],
        summary: 'List Organization-Wide Policy Firewall Rules',
        description: 'List Organization-Wide Policy Firewall Rules',
        operationId: 'getOrganizationPoliciesGlobalFirewallRulesetsRules',
        security: [{ oauth2: ['dashboard:general:config:read'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.createOrganizationPoliciesGlobalFirewallRulesetsRuleParams,
      body: OrganizationsModel.createOrganizationPoliciesGlobalFirewallRulesetsRuleBody,
      response: {
        201: OrganizationsModel.createOrganizationPoliciesGlobalFirewallRulesetsRuleResponse201,
      },
      detail: {
        tags: ['organizations', 'configure', 'policies', 'global', 'firewall', 'rulesets', 'rules'],
        summary: 'Create an Organization-Wide Policy Firewall Rule',
        description: 'Create an Organization-Wide Policy Firewall Rule',
        operationId: 'createOrganizationPoliciesGlobalFirewallRulesetsRule',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .put(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules/:ruleId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationPoliciesGlobalFirewallRulesetsRuleParams,
      body: OrganizationsModel.updateOrganizationPoliciesGlobalFirewallRulesetsRuleBody,
      response: {
        200: OrganizationsModel.updateOrganizationPoliciesGlobalFirewallRulesetsRuleResponse200,
      },
      detail: {
        tags: ['organizations', 'configure', 'policies', 'global', 'firewall', 'rulesets', 'rules'],
        summary: 'Update an Organization-Wide Policy Firewall Rule',
        description: 'Update an Organization-Wide Policy Firewall Rule',
        operationId: 'updateOrganizationPoliciesGlobalFirewallRulesetsRule',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules/:ruleId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationPoliciesGlobalFirewallRulesetsRuleParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['organizations', 'configure', 'policies', 'global', 'firewall', 'rulesets', 'rules'],
        summary: 'Delete an Organization-Wide Policy Firewall Rule',
        description: 'Delete an Organization-Wide Policy Firewall Rule',
        operationId: 'deleteOrganizationPoliciesGlobalFirewallRulesetsRule',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .put(
    '/organizations/:organizationId/policies/global/firewall/rulesets/:rulesetId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationPoliciesGlobalFirewallRulesetParams,
      body: OrganizationsModel.updateOrganizationPoliciesGlobalFirewallRulesetBody,
      response: {
        200: OrganizationsModel.updateOrganizationPoliciesGlobalFirewallRulesetResponse200,
      },
      detail: {
        tags: ['organizations', 'configure', 'policies', 'global', 'firewall', 'rulesets'],
        summary: 'Update an Organization-Wide Policy Firewall Ruleset',
        description: 'Update an Organization-Wide Policy Firewall Ruleset',
        operationId: 'updateOrganizationPoliciesGlobalFirewallRuleset',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/policies/global/firewall/rulesets/:rulesetId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationPoliciesGlobalFirewallRulesetParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['organizations', 'configure', 'policies', 'global', 'firewall', 'rulesets'],
        summary: 'Delete an Organization-Wide Policy Firewall Ruleset',
        description: 'Delete an Organization-Wide Policy Firewall Ruleset',
        operationId: 'deleteOrganizationPoliciesGlobalFirewallRuleset',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .get('/organizations/:organizationId/policies/global/group/policies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesParams,
    query: OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesQuery,
    response: { 200: OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'policies', 'global', 'group'],
      summary: 'List Organization-Wide Policies',
      description: 'List Organization-Wide Policies',
      operationId: 'getOrganizationPoliciesGlobalGroupPolicies',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/policies/global/group/policies', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationPoliciesGlobalGroupPolicyParams,
    body: OrganizationsModel.createOrganizationPoliciesGlobalGroupPolicyBody,
    response: { 201: OrganizationsModel.createOrganizationPoliciesGlobalGroupPolicyResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'policies', 'global', 'group'],
      summary: 'Create an Organization-Wide Policy',
      description: 'Create an Organization-Wide Policy',
      operationId: 'createOrganizationPoliciesGlobalGroupPolicy',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .post(
    '/organizations/:organizationId/policies/global/group/policies/adaptivePolicyGroups/assign',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.assignOrganizationPoliciesGlobalGroupPoliciesAdaptivePolicyGroupsParams,
      body: OrganizationsModel.assignOrganizationPoliciesGlobalGroupPoliciesAdaptivePolicyGroupsBody,
      response: {
        200: OrganizationsModel.assignOrganizationPoliciesGlobalGroupPoliciesAdaptivePolicyGroupsResponse200,
      },
      detail: {
        tags: ['organizations', 'configure', 'policies', 'global', 'group', 'adaptivePolicyGroups'],
        summary: 'Assign adaptive policy groups to a policy',
        description: 'Assign adaptive policy groups to a policy',
        operationId: 'assignOrganizationPoliciesGlobalGroupPoliciesAdaptivePolicyGroups',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/adaptivePolicyGroups/assignments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesAdaptivePolicyGroupsAssignmentsParams,
      query:
        OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesAdaptivePolicyGroupsAssignmentsQuery,
      response: {
        200: OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesAdaptivePolicyGroupsAssignmentsResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'configure',
          'policies',
          'global',
          'group',
          'adaptivePolicyGroups',
          'assignments',
        ],
        summary: 'List adaptive policy group assignments',
        description: 'List adaptive policy group assignments',
        operationId: 'getOrganizationPoliciesGlobalGroupPoliciesAdaptivePolicyGroupsAssignments',
        security: [{ oauth2: ['dashboard:general:config:read'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/adaptivePolicyGroups/remove',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.removeOrganizationPoliciesGlobalGroupPoliciesAdaptivePolicyGroupsParams,
      body: OrganizationsModel.removeOrganizationPoliciesGlobalGroupPoliciesAdaptivePolicyGroupsBody,
      response: {
        200: OrganizationsModel.removeOrganizationPoliciesGlobalGroupPoliciesAdaptivePolicyGroupsResponse200,
      },
      detail: {
        tags: ['organizations', 'configure', 'policies', 'global', 'group', 'adaptivePolicyGroups'],
        summary: 'Remove adaptive policy groups from a policy',
        description: 'Remove adaptive policy groups from a policy',
        operationId: 'removeOrganizationPoliciesGlobalGroupPoliciesAdaptivePolicyGroups',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/assign',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.assignOrganizationPoliciesGlobalGroupPoliciesApplianceVlansParams,
      body: OrganizationsModel.assignOrganizationPoliciesGlobalGroupPoliciesApplianceVlansBody,
      response: {
        200: OrganizationsModel.assignOrganizationPoliciesGlobalGroupPoliciesApplianceVlansResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'policies', 'global', 'group', 'vlans'],
        summary: 'Assign VLANs to a policy',
        description: 'Assign VLANs to a policy',
        operationId: 'assignOrganizationPoliciesGlobalGroupPoliciesApplianceVlans',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/assignments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesApplianceVlansAssignmentsParams,
      query:
        OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesApplianceVlansAssignmentsQuery,
      response: {
        200: OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesApplianceVlansAssignmentsResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'policies', 'global', 'group', 'vlans', 'assignments'],
        summary: 'List appliance VLAN policy assignments',
        description: 'List appliance VLAN policy assignments',
        operationId: 'getOrganizationPoliciesGlobalGroupPoliciesApplianceVlansAssignments',
        security: [{ oauth2: ['dashboard:general:config:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/assignments/byVlan',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesApplianceVlansAssignmentsByVlanParams,
      query:
        OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesApplianceVlansAssignmentsByVlanQuery,
      response: {
        200: OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesApplianceVlansAssignmentsByVlanResponse200,
      },
      detail: {
        tags: [
          'appliance',
          'configure',
          'policies',
          'global',
          'group',
          'vlans',
          'assignments',
          'byVlan',
        ],
        summary: 'List policies by appliance VLANs',
        description: 'List policies by appliance VLANs',
        operationId: 'getOrganizationPoliciesGlobalGroupPoliciesApplianceVlansAssignmentsByVlan',
        security: [{ oauth2: ['dashboard:general:config:read'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/remove',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.removeOrganizationPoliciesGlobalGroupPoliciesApplianceVlansParams,
      body: OrganizationsModel.removeOrganizationPoliciesGlobalGroupPoliciesApplianceVlansBody,
      response: {
        200: OrganizationsModel.removeOrganizationPoliciesGlobalGroupPoliciesApplianceVlansResponse200,
      },
      detail: {
        tags: ['appliance', 'configure', 'policies', 'global', 'group', 'vlans'],
        summary: 'Remove VLANs from a policy',
        description: 'Remove VLANs from a policy',
        operationId: 'removeOrganizationPoliciesGlobalGroupPoliciesApplianceVlans',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesFirewallRulesetsAssignmentsParams,
      query:
        OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesFirewallRulesetsAssignmentsQuery,
      response: {
        200: OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesFirewallRulesetsAssignmentsResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'configure',
          'policies',
          'global',
          'group',
          'firewall',
          'rulesets',
          'assignments',
        ],
        summary: 'List Organization-Wide Policy Ruleset Assignments',
        description: 'List Organization-Wide Policy Ruleset Assignments',
        operationId: 'getOrganizationPoliciesGlobalGroupPoliciesFirewallRulesetsAssignments',
        security: [{ oauth2: ['dashboard:general:config:read'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.createOrganizationPoliciesGlobalGroupPoliciesFirewallRulesetsAssignmentParams,
      body: OrganizationsModel.createOrganizationPoliciesGlobalGroupPoliciesFirewallRulesetsAssignmentBody,
      response: {
        201: OrganizationsModel.createOrganizationPoliciesGlobalGroupPoliciesFirewallRulesetsAssignmentResponse201,
      },
      detail: {
        tags: [
          'organizations',
          'configure',
          'policies',
          'global',
          'group',
          'firewall',
          'rulesets',
          'assignments',
        ],
        summary: 'Create an Organization-Wide Policy Ruleset Assignment',
        description: 'Create an Organization-Wide Policy Ruleset Assignment',
        operationId: 'createOrganizationPoliciesGlobalGroupPoliciesFirewallRulesetsAssignment',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments/commit',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.commitOrganizationPoliciesGlobalGroupPoliciesFirewallRulesetsAssignmentsParams,
      body: OrganizationsModel.commitOrganizationPoliciesGlobalGroupPoliciesFirewallRulesetsAssignmentsBody,
      response: {
        200: OrganizationsModel.commitOrganizationPoliciesGlobalGroupPoliciesFirewallRulesetsAssignmentsResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'configure',
          'policies',
          'global',
          'group',
          'firewall',
          'rulesets',
          'assignments',
        ],
        summary: 'Commit staged Organization-Wide Policy Ruleset Assignments',
        description: 'Commit staged Organization-Wide Policy Ruleset Assignments',
        operationId: 'commitOrganizationPoliciesGlobalGroupPoliciesFirewallRulesetsAssignments',
        security: [{ oauth2: ['policy:config:write'] }],
      },
    },
  )
  .put(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments/:assignmentId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.updateOrganizationPoliciesGlobalGroupPoliciesFirewallRulesetsAssignmentParams,
      body: OrganizationsModel.updateOrganizationPoliciesGlobalGroupPoliciesFirewallRulesetsAssignmentBody,
      response: {
        200: OrganizationsModel.updateOrganizationPoliciesGlobalGroupPoliciesFirewallRulesetsAssignmentResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'configure',
          'policies',
          'global',
          'group',
          'firewall',
          'rulesets',
          'assignments',
        ],
        summary: 'Update an Organization-Wide Policy Ruleset Assignment',
        description: 'Update an Organization-Wide Policy Ruleset Assignment',
        operationId: 'updateOrganizationPoliciesGlobalGroupPoliciesFirewallRulesetsAssignment',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments/:assignmentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.deleteOrganizationPoliciesGlobalGroupPoliciesFirewallRulesetsAssignmentParams,
      response: { 204: t.Void() },
      detail: {
        tags: [
          'organizations',
          'configure',
          'policies',
          'global',
          'group',
          'firewall',
          'rulesets',
          'assignments',
        ],
        summary: 'Delete an Organization-Wide Policy Ruleset Assignment',
        description: 'Delete an Organization-Wide Policy Ruleset Assignment',
        operationId: 'deleteOrganizationPoliciesGlobalGroupPoliciesFirewallRulesetsAssignment',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/networks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesNetworksParams,
      query: OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesNetworksQuery,
      response: {
        200: OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesNetworksResponse200,
      },
      detail: {
        tags: ['organizations', 'configure', 'policies', 'global', 'group', 'networks'],
        summary:
          'List all available Network Enforcement Targets for an Organization and their associated Organization-Wide Policies if applicable',
        description:
          'List all available Network Enforcement Targets for an Organization and their associated Organization-Wide Policies if applicable',
        operationId: 'getOrganizationPoliciesGlobalGroupPoliciesNetworks',
        security: [{ oauth2: ['policy:config:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/networks/assignments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesNetworksAssignmentsParams,
      query: OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesNetworksAssignmentsQuery,
      response: {
        200: OrganizationsModel.getOrganizationPoliciesGlobalGroupPoliciesNetworksAssignmentsResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'configure',
          'policies',
          'global',
          'group',
          'networks',
          'assignments',
        ],
        summary:
          'List Network Enforcement Target Assignments for Organization-Wide policies for the specified organization',
        description:
          'List Network Enforcement Target Assignments for Organization-Wide policies for the specified organization',
        operationId: 'getOrganizationPoliciesGlobalGroupPoliciesNetworksAssignments',
        security: [{ oauth2: ['policy:config:read'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/networks/assignments/bulkAssign',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.bulkOrganizationPoliciesGlobalGroupPoliciesNetworksAssignmentsAssignParams,
      body: OrganizationsModel.bulkOrganizationPoliciesGlobalGroupPoliciesNetworksAssignmentsAssignBody,
      response: {
        200: OrganizationsModel.bulkOrganizationPoliciesGlobalGroupPoliciesNetworksAssignmentsAssignResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'configure',
          'policies',
          'global',
          'group',
          'networks',
          'assignments',
        ],
        summary: 'Assign Network Enforcement Targets to an Organization-Wide Policy',
        description: 'Assign Network Enforcement Targets to an Organization-Wide Policy',
        operationId: 'bulkOrganizationPoliciesGlobalGroupPoliciesNetworksAssignmentsAssign',
        security: [{ oauth2: ['policy:config:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/networks/assignments/bulkDelete',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.bulkOrganizationPoliciesGlobalGroupPoliciesNetworksAssignmentsDeleteParams,
      body: OrganizationsModel.bulkOrganizationPoliciesGlobalGroupPoliciesNetworksAssignmentsDeleteBody,
      response: { 204: t.Void() },
      detail: {
        tags: [
          'organizations',
          'configure',
          'policies',
          'global',
          'group',
          'networks',
          'assignments',
        ],
        summary: 'Remove Network Enforcement Targets from an Organization-Wide Policy',
        description: 'Remove Network Enforcement Targets from an Organization-Wide Policy',
        operationId: 'bulkOrganizationPoliciesGlobalGroupPoliciesNetworksAssignmentsDelete',
        security: [{ oauth2: ['policy:config:write'] }],
      },
    },
  )
  .put(
    '/organizations/:organizationId/policies/global/group/policies/:policyId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationPoliciesGlobalGroupPolicyParams,
      body: OrganizationsModel.updateOrganizationPoliciesGlobalGroupPolicyBody,
      response: { 200: OrganizationsModel.updateOrganizationPoliciesGlobalGroupPolicyResponse200 },
      detail: {
        tags: ['organizations', 'configure', 'policies', 'global', 'group'],
        summary: 'Update an Organization-Wide Policy',
        description: 'Update an Organization-Wide Policy',
        operationId: 'updateOrganizationPoliciesGlobalGroupPolicy',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/policies/global/group/policies/:policyId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationPoliciesGlobalGroupPolicyParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['organizations', 'configure', 'policies', 'global', 'group'],
        summary: 'Delete an Organization-Wide Policy',
        description: 'Delete an Organization-Wide Policy',
        operationId: 'deleteOrganizationPoliciesGlobalGroupPolicy',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .get('/organizations/:organizationId/policyObjects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationPolicyObjectsParams,
    query: OrganizationsModel.getOrganizationPolicyObjectsQuery,
    response: { 200: OrganizationsModel.getOrganizationPolicyObjectsResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'policyObjects'],
      summary: 'Lists Policy Objects belonging to the organization.',
      description: 'Lists Policy Objects belonging to the organization.',
      operationId: 'getOrganizationPolicyObjects',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/policyObjects', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationPolicyObjectParams,
    body: OrganizationsModel.createOrganizationPolicyObjectBody,
    response: { 201: OrganizationsModel.createOrganizationPolicyObjectResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'policyObjects'],
      summary: 'Creates a new Policy Object',
      description: 'Creates a new Policy Object. Note: type `ipAndMask` is deprecated; use `cidr`.',
      operationId: 'createOrganizationPolicyObject',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/policyObjects/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationPolicyObjectsGroupsParams,
    query: OrganizationsModel.getOrganizationPolicyObjectsGroupsQuery,
    response: { 200: OrganizationsModel.getOrganizationPolicyObjectsGroupsResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'policyObjects', 'groups'],
      summary: 'Lists Policy Object Groups belonging to the organization.',
      description: 'Lists Policy Object Groups belonging to the organization.',
      operationId: 'getOrganizationPolicyObjectsGroups',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/policyObjects/groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationPolicyObjectsGroupParams,
    body: OrganizationsModel.createOrganizationPolicyObjectsGroupBody,
    response: { 201: OrganizationsModel.createOrganizationPolicyObjectsGroupResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'policyObjects', 'groups'],
      summary: 'Creates a new Policy Object Group.',
      description: 'Creates a new Policy Object Group.',
      operationId: 'createOrganizationPolicyObjectsGroup',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get(
    '/organizations/:organizationId/policyObjects/groups/:policyObjectGroupId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationPolicyObjectsGroupParams,
      response: { 200: OrganizationsModel.getOrganizationPolicyObjectsGroupResponse200 },
      detail: {
        tags: ['organizations', 'configure', 'policyObjects', 'groups'],
        summary: 'Shows details of a Policy Object Group.',
        description: 'Shows details of a Policy Object Group.',
        operationId: 'getOrganizationPolicyObjectsGroup',
        security: [{ oauth2: ['dashboard:general:config:read'] }],
      },
    },
  )
  .put(
    '/organizations/:organizationId/policyObjects/groups/:policyObjectGroupId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationPolicyObjectsGroupParams,
      body: OrganizationsModel.updateOrganizationPolicyObjectsGroupBody,
      response: { 200: OrganizationsModel.updateOrganizationPolicyObjectsGroupResponse200 },
      detail: {
        tags: ['organizations', 'configure', 'policyObjects', 'groups'],
        summary: 'Updates a Policy Object Group.',
        description: 'Updates a Policy Object Group.',
        operationId: 'updateOrganizationPolicyObjectsGroup',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/policyObjects/groups/:policyObjectGroupId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationPolicyObjectsGroupParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['organizations', 'configure', 'policyObjects', 'groups'],
        summary: 'Deletes a Policy Object Group.',
        description: 'Deletes a Policy Object Group.',
        operationId: 'deleteOrganizationPolicyObjectsGroup',
        security: [{ oauth2: ['dashboard:general:config:write'] }],
      },
    },
  )
  .get('/organizations/:organizationId/policyObjects/:policyObjectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationPolicyObjectParams,
    response: { 200: OrganizationsModel.getOrganizationPolicyObjectResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'policyObjects'],
      summary: 'Shows details of a Policy Object.',
      description: 'Shows details of a Policy Object.',
      operationId: 'getOrganizationPolicyObject',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/organizations/:organizationId/policyObjects/:policyObjectId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationPolicyObjectParams,
    body: OrganizationsModel.updateOrganizationPolicyObjectBody,
    response: { 200: OrganizationsModel.updateOrganizationPolicyObjectResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'policyObjects'],
      summary: 'Updates a Policy Object',
      description: 'Updates a Policy Object. Note: type `ipAndMask` is deprecated; use `cidr`.',
      operationId: 'updateOrganizationPolicyObject',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .delete('/organizations/:organizationId/policyObjects/:policyObjectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationPolicyObjectParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations', 'configure', 'policyObjects'],
      summary: 'Deletes a Policy Object.',
      description: 'Deletes a Policy Object.',
      operationId: 'deleteOrganizationPolicyObject',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/saml', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSamlParams,
    response: { 200: OrganizationsModel.getOrganizationSamlResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'saml'],
      summary: 'Returns the SAML SSO enabled settings for an organization.',
      description: 'Returns the SAML SSO enabled settings for an organization.',
      operationId: 'getOrganizationSaml',
      security: [{ oauth2: ['dashboard:iam:config:read'] }],
    },
  })
  .put('/organizations/:organizationId/saml', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationSamlParams,
    body: OrganizationsModel.updateOrganizationSamlBody,
    response: { 200: OrganizationsModel.updateOrganizationSamlResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'saml'],
      summary: 'Updates the SAML SSO enabled settings for an organization.',
      description: 'Updates the SAML SSO enabled settings for an organization.',
      operationId: 'updateOrganizationSaml',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/saml/idps', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSamlIdpsParams,
    response: { 200: OrganizationsModel.getOrganizationSamlIdpsResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'saml', 'idps'],
      summary: 'List the SAML IdPs in your organization.',
      description: 'List the SAML IdPs in your organization.',
      operationId: 'getOrganizationSamlIdps',
      security: [{ oauth2: ['dashboard:iam:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/saml/idps', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationSamlIdpParams,
    body: OrganizationsModel.createOrganizationSamlIdpBody,
    response: { 201: OrganizationsModel.createOrganizationSamlIdpResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'saml', 'idps'],
      summary: 'Create a SAML IdP for your organization.',
      description: 'Create a SAML IdP for your organization.',
      operationId: 'createOrganizationSamlIdp',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/saml/idps/:idpId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSamlIdpParams,
    response: { 200: OrganizationsModel.getOrganizationSamlIdpResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'saml', 'idps'],
      summary: 'Get a SAML IdP from your organization.',
      description: 'Get a SAML IdP from your organization.',
      operationId: 'getOrganizationSamlIdp',
      security: [{ oauth2: ['dashboard:iam:config:read'] }],
    },
  })
  .put('/organizations/:organizationId/saml/idps/:idpId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationSamlIdpParams,
    body: OrganizationsModel.updateOrganizationSamlIdpBody,
    response: { 200: OrganizationsModel.updateOrganizationSamlIdpResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'saml', 'idps'],
      summary: 'Update a SAML IdP in your organization',
      description: 'Update a SAML IdP in your organization',
      operationId: 'updateOrganizationSamlIdp',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .delete('/organizations/:organizationId/saml/idps/:idpId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationSamlIdpParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations', 'configure', 'saml', 'idps'],
      summary: 'Remove a SAML IdP in your organization.',
      description: 'Remove a SAML IdP in your organization.',
      operationId: 'deleteOrganizationSamlIdp',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/samlRoles', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSamlRolesParams,
    response: { 200: OrganizationsModel.getOrganizationSamlRolesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'samlRoles'],
      summary: 'List the SAML roles for this organization',
      description: 'List the SAML roles for this organization',
      operationId: 'getOrganizationSamlRoles',
      security: [{ oauth2: ['dashboard:iam:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/samlRoles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationSamlRoleParams,
    body: OrganizationsModel.createOrganizationSamlRoleBody,
    response: { 201: OrganizationsModel.createOrganizationSamlRoleResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'samlRoles'],
      summary: 'Create a SAML role',
      description: 'Create a SAML role',
      operationId: 'createOrganizationSamlRole',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/samlRoles/:samlRoleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSamlRoleParams,
    response: { 200: OrganizationsModel.getOrganizationSamlRoleResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'samlRoles'],
      summary: 'Return a SAML role',
      description: 'Return a SAML role',
      operationId: 'getOrganizationSamlRole',
      security: [{ oauth2: ['dashboard:iam:config:read'] }],
    },
  })
  .put('/organizations/:organizationId/samlRoles/:samlRoleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationSamlRoleParams,
    body: OrganizationsModel.updateOrganizationSamlRoleBody,
    response: { 200: OrganizationsModel.updateOrganizationSamlRoleResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'samlRoles'],
      summary: 'Update a SAML role',
      description: 'Update a SAML role',
      operationId: 'updateOrganizationSamlRole',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .delete('/organizations/:organizationId/samlRoles/:samlRoleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationSamlRoleParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations', 'configure', 'samlRoles'],
      summary: 'Remove a SAML role',
      description: 'Remove a SAML role',
      operationId: 'deleteOrganizationSamlRole',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/sase/connectors', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSaseConnectorsParams,
    response: { 200: OrganizationsModel.getOrganizationSaseConnectorsResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'sase', 'connectors'],
      summary: 'List SSE Connectors for an organization',
      description: 'List SSE Connectors for an organization',
      operationId: 'getOrganizationSaseConnectors',
    },
  })
  .post('/organizations/:organizationId/sase/connectors/batchDelete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.batchOrganizationSaseConnectorsDeleteParams,
    body: OrganizationsModel.batchOrganizationSaseConnectorsDeleteBody,
    response: { 202: OrganizationsModel.batchOrganizationSaseConnectorsDeleteResponse202 },
    detail: {
      tags: ['organizations', 'configure', 'sase', 'connectors'],
      summary: 'Delete SSE Connectors by ID',
      description: 'Delete SSE Connectors by ID',
      operationId: 'batchOrganizationSaseConnectorsDelete',
    },
  })
  .post('/organizations/:organizationId/sase/integrations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationSaseIntegrationParams,
    body: OrganizationsModel.createOrganizationSaseIntegrationBody,
    response: { 201: OrganizationsModel.createOrganizationSaseIntegrationResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'sase', 'integrations'],
      summary: 'Create a new Secure Access integration',
      description: 'Create a new Secure Access integration',
      operationId: 'createOrganizationSaseIntegration',
    },
  })
  .get('/organizations/:organizationId/sase/integrations/:integrationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSaseIntegrationParams,
    response: { 200: OrganizationsModel.getOrganizationSaseIntegrationResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'sase', 'integrations'],
      summary: 'Get details of a Secure Access integration',
      description: 'Get details of a Secure Access integration',
      operationId: 'getOrganizationSaseIntegration',
    },
  })
  .delete('/organizations/:organizationId/sase/integrations/:integrationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationSaseIntegrationParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations', 'configure', 'sase', 'integrations'],
      summary: 'Remove a Secure Access integration',
      description: 'Remove a Secure Access integration',
      operationId: 'deleteOrganizationSaseIntegration',
    },
  })
  .get('/organizations/:organizationId/sase/networks/eligible', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSaseNetworksEligibleParams,
    query: OrganizationsModel.getOrganizationSaseNetworksEligibleQuery,
    response: { 200: OrganizationsModel.getOrganizationSaseNetworksEligibleResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'sase', 'networks', 'eligible'],
      summary: 'List of MX networks or templates that can be enrolled into Secure Access',
      description: 'List of MX networks or templates that can be enrolled into Secure Access',
      operationId: 'getOrganizationSaseNetworksEligible',
    },
  })
  .get('/organizations/:organizationId/sase/regions', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSaseRegionsParams,
    response: { 200: OrganizationsModel.getOrganizationSaseRegionsResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'sase', 'regions'],
      summary: 'List regions',
      description: 'List regions',
      operationId: 'getOrganizationSaseRegions',
    },
  })
  .get('/organizations/:organizationId/sase/sites', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSaseSitesParams,
    query: OrganizationsModel.getOrganizationSaseSitesQuery,
    response: { 200: OrganizationsModel.getOrganizationSaseSitesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'sase', 'sites'],
      summary: 'List of enrolled SASE sites in this organization',
      description: 'List of enrolled SASE sites in this organization',
      operationId: 'getOrganizationSaseSites',
    },
  })
  .post('/organizations/:organizationId/sase/sites/attach', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.attachOrganizationSaseSitesParams,
    body: OrganizationsModel.attachOrganizationSaseSitesBody,
    response: { 202: OrganizationsModel.attachOrganizationSaseSitesResponse202 },
    detail: {
      tags: ['organizations', 'configure', 'sase', 'sites'],
      summary: 'Attach sites in this organization to Secure Access',
      description:
        'Attach sites in this organization to Secure Access. For an organization, a maximum of 2500 sites can be attached if they are in spoke mode or a maximum of 100 sites can be attached in hub mode.',
      operationId: 'attachOrganizationSaseSites',
    },
  })
  .get(
    '/organizations/:organizationId/sase/sites/connectivity/history/bySite',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationSaseSitesConnectivityHistoryBySiteParams,
      query: OrganizationsModel.getOrganizationSaseSitesConnectivityHistoryBySiteQuery,
      response: {
        200: OrganizationsModel.getOrganizationSaseSitesConnectivityHistoryBySiteResponse200,
      },
      detail: {
        tags: ['organizations', 'monitor', 'sase', 'sites', 'connectivity', 'history', 'bySite'],
        summary: 'Get the connectivity history of SASE sites in this organization',
        description: 'Get the connectivity history of SASE sites in this organization',
        operationId: 'getOrganizationSaseSitesConnectivityHistoryBySite',
      },
    },
  )
  .get('/organizations/:organizationId/sase/sites/connectivity/overview', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSaseSitesConnectivityOverviewParams,
    response: { 200: OrganizationsModel.getOrganizationSaseSitesConnectivityOverviewResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'sase', 'sites', 'connectivity', 'overview'],
      summary: 'List high-level SASE site statuses (healthy, degraded, offline)',
      description: 'List high-level SASE site statuses (healthy, degraded, offline)',
      operationId: 'getOrganizationSaseSitesConnectivityOverview',
    },
  })
  .post('/organizations/:organizationId/sase/sites/detach', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.detachOrganizationSaseSitesParams,
    body: OrganizationsModel.detachOrganizationSaseSitesBody,
    response: { 202: OrganizationsModel.detachOrganizationSaseSitesResponse202 },
    detail: {
      tags: ['organizations', 'configure', 'sase', 'sites'],
      summary: 'Detach sites in this organization from Secure Access',
      description:
        'Detach sites in this organization from Secure Access. This will remove the sites from Secure Access.',
      operationId: 'detachOrganizationSaseSites',
    },
  })
  .put('/organizations/:organizationId/sase/sites/:siteId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationSaseSiteParams,
    body: OrganizationsModel.updateOrganizationSaseSiteBody,
    response: { 200: OrganizationsModel.updateOrganizationSaseSiteResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'sase', 'sites'],
      summary: 'Update the configuration for a site',
      description:
        'Update the configuration for a site. Currently, only supports updating default route enablement.',
      operationId: 'updateOrganizationSaseSite',
    },
  })
  .get(
    '/organizations/:organizationId/sensor/gateways/connections/latest',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationSensorGatewaysConnectionsLatestParams,
      query: OrganizationsModel.getOrganizationSensorGatewaysConnectionsLatestQuery,
      response: {
        200: OrganizationsModel.getOrganizationSensorGatewaysConnectionsLatestResponse200,
      },
      detail: {
        tags: ['sensor', 'monitor', 'gateways', 'connections', 'latest'],
        summary: 'Returns latest sensor-gateway connectivity data.',
        description: 'Returns latest sensor-gateway connectivity data.',
        operationId: 'getOrganizationSensorGatewaysConnectionsLatest',
      },
    },
  )
  .get('/organizations/:organizationId/sensor/readings/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSensorReadingsHistoryParams,
    query: OrganizationsModel.getOrganizationSensorReadingsHistoryQuery,
    response: { 200: OrganizationsModel.getOrganizationSensorReadingsHistoryResponse200 },
    detail: {
      tags: ['sensor', 'monitor', 'readings', 'history'],
      summary: 'Return all reported readings from sensors in a given timespan, sorted by timestamp',
      description:
        'Return all reported readings from sensors in a given timespan, sorted by timestamp',
      operationId: 'getOrganizationSensorReadingsHistory',
      security: [{ oauth2: ['sensor:telemetry:read'] }],
    },
  })
  .get('/organizations/:organizationId/sensor/readings/latest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSensorReadingsLatestParams,
    query: OrganizationsModel.getOrganizationSensorReadingsLatestQuery,
    response: { 200: OrganizationsModel.getOrganizationSensorReadingsLatestResponse200 },
    detail: {
      tags: ['sensor', 'monitor', 'readings', 'latest'],
      summary:
        'Return the latest available reading for each metric from each sensor, sorted by sensor serial',
      description:
        'Return the latest available reading for each metric from each sensor, sorted by sensor serial',
      operationId: 'getOrganizationSensorReadingsLatest',
      security: [{ oauth2: ['sensor:telemetry:read'] }],
    },
  })
  .get('/organizations/:organizationId/sm/admins/roles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSmAdminsRolesParams,
    query: OrganizationsModel.getOrganizationSmAdminsRolesQuery,
    response: { 200: OrganizationsModel.getOrganizationSmAdminsRolesResponse200 },
    detail: {
      tags: ['sm', 'configure', 'admins', 'roles'],
      summary: 'List the Limited Access Roles for an organization',
      description: 'List the Limited Access Roles for an organization',
      operationId: 'getOrganizationSmAdminsRoles',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/sm/admins/roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationSmAdminsRoleParams,
    body: OrganizationsModel.createOrganizationSmAdminsRoleBody,
    response: { 201: OrganizationsModel.createOrganizationSmAdminsRoleResponse201 },
    detail: {
      tags: ['sm', 'configure', 'admins', 'roles'],
      summary: 'Create a Limited Access Role',
      description: 'Create a Limited Access Role',
      operationId: 'createOrganizationSmAdminsRole',
    },
  })
  .get('/organizations/:organizationId/sm/admins/roles/:roleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSmAdminsRoleParams,
    response: { 200: OrganizationsModel.getOrganizationSmAdminsRoleResponse200 },
    detail: {
      tags: ['sm', 'configure', 'admins', 'roles'],
      summary: 'Return a Limited Access Role',
      description: 'Return a Limited Access Role',
      operationId: 'getOrganizationSmAdminsRole',
    },
  })
  .put('/organizations/:organizationId/sm/admins/roles/:roleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationSmAdminsRoleParams,
    body: OrganizationsModel.updateOrganizationSmAdminsRoleBody,
    response: { 200: OrganizationsModel.updateOrganizationSmAdminsRoleResponse200 },
    detail: {
      tags: ['sm', 'configure', 'admins', 'roles'],
      summary: 'Update a Limited Access Role',
      description: 'Update a Limited Access Role',
      operationId: 'updateOrganizationSmAdminsRole',
    },
  })
  .delete('/organizations/:organizationId/sm/admins/roles/:roleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationSmAdminsRoleParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['sm', 'configure', 'admins', 'roles'],
      summary: 'Delete a Limited Access Role',
      description: 'Delete a Limited Access Role',
      operationId: 'deleteOrganizationSmAdminsRole',
    },
  })
  .get('/organizations/:organizationId/sm/apnsCert', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSmApnsCertParams,
    response: { 200: OrganizationsModel.getOrganizationSmApnsCertResponse200 },
    detail: {
      tags: ['sm', 'configure', 'apnsCert'],
      summary: "Get the organization's APNS certificate",
      description: "Get the organization's APNS certificate",
      operationId: 'getOrganizationSmApnsCert',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .put('/organizations/:organizationId/sm/sentry/policies/assignments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationSmSentryPoliciesAssignmentsParams,
    body: OrganizationsModel.updateOrganizationSmSentryPoliciesAssignmentsBody,
    response: { 200: OrganizationsModel.updateOrganizationSmSentryPoliciesAssignmentsResponse200 },
    detail: {
      tags: ['sm', 'configure', 'sentry', 'policies', 'assignments'],
      summary: 'Update an Organizations Sentry Policies using the provided list',
      description:
        'Update an Organizations Sentry Policies using the provided list. Sentry Policies are ordered in descending order of priority (i.e. highest priority at the bottom, this is opposite the Dashboard UI). Policies not present in the request will be deleted.',
      operationId: 'updateOrganizationSmSentryPoliciesAssignments',
    },
  })
  .get(
    '/organizations/:organizationId/sm/sentry/policies/assignments/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationSmSentryPoliciesAssignmentsByNetworkParams,
      query: OrganizationsModel.getOrganizationSmSentryPoliciesAssignmentsByNetworkQuery,
      response: {
        200: OrganizationsModel.getOrganizationSmSentryPoliciesAssignmentsByNetworkResponse200,
      },
      detail: {
        tags: ['sm', 'configure', 'sentry', 'policies', 'assignments', 'byNetwork'],
        summary:
          'List the Sentry Policies for an organization ordered in ascending order of priority',
        description:
          'List the Sentry Policies for an organization ordered in ascending order of priority',
        operationId: 'getOrganizationSmSentryPoliciesAssignmentsByNetwork',
      },
    },
  )
  .get('/organizations/:organizationId/sm/vppAccounts', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSmVppAccountsParams,
    response: { 200: OrganizationsModel.getOrganizationSmVppAccountsResponse200 },
    detail: {
      tags: ['sm', 'configure', 'vppAccounts'],
      summary: 'List the VPP accounts in the organization',
      description: 'List the VPP accounts in the organization',
      operationId: 'getOrganizationSmVppAccounts',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .get('/organizations/:organizationId/sm/vppAccounts/:vppAccountId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSmVppAccountParams,
    response: { 200: OrganizationsModel.getOrganizationSmVppAccountResponse200 },
    detail: {
      tags: ['sm', 'configure', 'vppAccounts'],
      summary: 'Get a hash containing the unparsed token of the VPP account with the given ID',
      description: 'Get a hash containing the unparsed token of the VPP account with the given ID',
      operationId: 'getOrganizationSmVppAccount',
      security: [{ oauth2: ['sm:config:read'] }],
    },
  })
  .get('/organizations/:organizationId/snmp', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSnmpParams,
    response: { 200: OrganizationsModel.getOrganizationSnmpResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'snmp'],
      summary: 'Return the SNMP settings for an organization',
      description: 'Return the SNMP settings for an organization',
      operationId: 'getOrganizationSnmp',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .put('/organizations/:organizationId/snmp', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationSnmpParams,
    body: OrganizationsModel.updateOrganizationSnmpBody,
    response: { 200: OrganizationsModel.updateOrganizationSnmpResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'snmp'],
      summary: 'Update the SNMP settings for an organization',
      description: 'Update the SNMP settings for an organization',
      operationId: 'updateOrganizationSnmp',
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .get('/organizations/:organizationId/spaces/integrate/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSpacesIntegrateStatusParams,
    response: { 200: OrganizationsModel.getOrganizationSpacesIntegrateStatusResponse200 },
    detail: {
      tags: ['spaces', 'configure', 'integrate', 'status'],
      summary: 'Get the status of the Spaces integration in Meraki',
      description: 'Get the status of the Spaces integration in Meraki',
      operationId: 'getOrganizationSpacesIntegrateStatus',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .post('/organizations/:organizationId/spaces/integration/remove', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.removeOrganizationSpacesIntegrationParams,
    response: { 200: OrganizationsModel.removeOrganizationSpacesIntegrationResponse200 },
    detail: {
      tags: ['spaces', 'configure', 'integration'],
      summary: 'Remove the Spaces integration from Meraki',
      description: 'Remove the Spaces integration from Meraki',
      operationId: 'removeOrganizationSpacesIntegration',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/splash/assets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSplashAssetParams,
    response: { 200: OrganizationsModel.getOrganizationSplashAssetResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'splash', 'assets'],
      summary: 'Get a Splash Theme Asset',
      description: 'Get a Splash Theme Asset',
      operationId: 'getOrganizationSplashAsset',
    },
  })
  .delete('/organizations/:organizationId/splash/assets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationSplashAssetParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations', 'configure', 'splash', 'assets'],
      summary: 'Delete a Splash Theme Asset',
      description: 'Delete a Splash Theme Asset',
      operationId: 'deleteOrganizationSplashAsset',
    },
  })
  .get('/organizations/:organizationId/splash/themes', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSplashThemesParams,
    response: { 200: OrganizationsModel.getOrganizationSplashThemesResponse200 },
    detail: {
      tags: ['organizations', 'configure', 'splash', 'themes'],
      summary: 'List Splash Themes',
      description: 'List Splash Themes',
      operationId: 'getOrganizationSplashThemes',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/splash/themes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationSplashThemeParams,
    body: OrganizationsModel.createOrganizationSplashThemeBody,
    response: { 201: OrganizationsModel.createOrganizationSplashThemeResponse201 },
    detail: {
      tags: ['organizations', 'configure', 'splash', 'themes'],
      summary: 'Create a Splash Theme',
      description: 'Create a Splash Theme',
      operationId: 'createOrganizationSplashTheme',
    },
  })
  .delete('/organizations/:organizationId/splash/themes/:themeIdentifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationSplashThemeParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations', 'configure', 'splash', 'themes'],
      summary: 'Delete a Splash Theme',
      description: 'Delete a Splash Theme',
      operationId: 'deleteOrganizationSplashTheme',
    },
  })
  .post(
    '/organizations/:organizationId/splash/themes/:themeIdentifier/assets',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.createOrganizationSplashThemeAssetParams,
      body: OrganizationsModel.createOrganizationSplashThemeAssetBody,
      response: { 201: OrganizationsModel.createOrganizationSplashThemeAssetResponse201 },
      detail: {
        tags: ['organizations', 'configure', 'splash', 'themes', 'assets'],
        summary: 'Create a Splash Theme Asset',
        description: 'Create a Splash Theme Asset',
        operationId: 'createOrganizationSplashThemeAsset',
      },
    },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/dailyConsumerMetrics/networks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationSummarySustainabilityDailyConsumerMetricsNetworksParams,
      query:
        OrganizationsModel.getOrganizationSummarySustainabilityDailyConsumerMetricsNetworksQuery,
      response: {
        200: OrganizationsModel.getOrganizationSummarySustainabilityDailyConsumerMetricsNetworksResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'configure',
          'summary',
          'sustainability',
          'dailyConsumerMetrics',
          'networks',
        ],
        summary: 'Lists daily consumer metrics for networks.',
        description: 'Lists daily consumer metrics for networks.',
        operationId: 'getOrganizationSummarySustainabilityDailyConsumerMetricsNetworks',
      },
    },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/deviceCategories',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationSummarySustainabilitySummaryConsumerMetricsDeviceCategoriesParams,
      response: {
        200: OrganizationsModel.getOrganizationSummarySustainabilitySummaryConsumerMetricsDeviceCategoriesResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'configure',
          'summary',
          'sustainability',
          'summaryConsumerMetrics',
          'deviceCategories',
        ],
        summary:
          'Lists available device categories for sustainability metrics with their corresponding device types.',
        description:
          'Lists available device categories for sustainability metrics with their corresponding device types.',
        operationId: 'getOrganizationSummarySustainabilitySummaryConsumerMetricsDeviceCategories',
      },
    },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/deviceCategories/aggregated',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationSummarySustainabilitySummaryConsumerMetricsDeviceCategoriesAggregatedParams,
      query:
        OrganizationsModel.getOrganizationSummarySustainabilitySummaryConsumerMetricsDeviceCategoriesAggregatedQuery,
      response: {
        200: OrganizationsModel.getOrganizationSummarySustainabilitySummaryConsumerMetricsDeviceCategoriesAggregatedResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'configure',
          'summary',
          'sustainability',
          'summaryConsumerMetrics',
          'deviceCategories',
          'aggregated',
        ],
        summary: 'Lists summary consumer metrics aggregated by device category.',
        description: 'Lists summary consumer metrics aggregated by device category.',
        operationId:
          'getOrganizationSummarySustainabilitySummaryConsumerMetricsDeviceCategoriesAggregated',
      },
    },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/devices',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationSummarySustainabilitySummaryConsumerMetricsDevicesParams,
      query:
        OrganizationsModel.getOrganizationSummarySustainabilitySummaryConsumerMetricsDevicesQuery,
      response: {
        200: OrganizationsModel.getOrganizationSummarySustainabilitySummaryConsumerMetricsDevicesResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'configure',
          'summary',
          'sustainability',
          'summaryConsumerMetrics',
          'devices',
        ],
        summary: 'Lists summary consumer metrics for devices.',
        description: 'Lists summary consumer metrics for devices.',
        operationId: 'getOrganizationSummarySustainabilitySummaryConsumerMetricsDevices',
      },
    },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/networks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationSummarySustainabilitySummaryConsumerMetricsNetworksParams,
      query:
        OrganizationsModel.getOrganizationSummarySustainabilitySummaryConsumerMetricsNetworksQuery,
      response: {
        200: OrganizationsModel.getOrganizationSummarySustainabilitySummaryConsumerMetricsNetworksResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'configure',
          'summary',
          'sustainability',
          'summaryConsumerMetrics',
          'networks',
        ],
        summary: 'Lists summary consumer metrics for networks.',
        description: 'Lists summary consumer metrics for networks.',
        operationId: 'getOrganizationSummarySustainabilitySummaryConsumerMetricsNetworks',
      },
    },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/networks/aggregated',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationSummarySustainabilitySummaryConsumerMetricsNetworksAggregatedParams,
      query:
        OrganizationsModel.getOrganizationSummarySustainabilitySummaryConsumerMetricsNetworksAggregatedQuery,
      response: {
        200: OrganizationsModel.getOrganizationSummarySustainabilitySummaryConsumerMetricsNetworksAggregatedResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'configure',
          'summary',
          'sustainability',
          'summaryConsumerMetrics',
          'networks',
          'aggregated',
        ],
        summary: 'Returns aggregated consumer metrics for all networks in the organization',
        description:
          'Returns aggregated consumer metrics for all networks in the organization. Optionally filter by nodeGroupType and/or networkId parameters (both can be used together for combined filtering).',
        operationId: 'getOrganizationSummarySustainabilitySummaryConsumerMetricsNetworksAggregated',
      },
    },
  )
  .get('/organizations/:organizationId/summary/switch/power/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSummarySwitchPowerHistoryParams,
    query: OrganizationsModel.getOrganizationSummarySwitchPowerHistoryQuery,
    response: { 200: OrganizationsModel.getOrganizationSummarySwitchPowerHistoryResponse200 },
    detail: {
      tags: ['switch', 'monitor', 'summary', 'power', 'history'],
      summary:
        'Returns the total PoE power draw for all switch ports in the organization over the requested timespan (by default the last 24 hours)',
      description:
        'Returns the total PoE power draw for all switch ports in the organization over the requested timespan (by default the last 24 hours). The returned array is a newest-first list of intervals. The time between intervals depends on the requested timespan with 20 minute intervals used for timespans up to 1 day, 4 hour intervals used for timespans up to 2 weeks, and 1 day intervals for timespans larger than 2 weeks.',
      operationId: 'getOrganizationSummarySwitchPowerHistory',
      security: [{ oauth2: ['switch:telemetry:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/summary/top/appliances/byUtilization',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationSummaryTopAppliancesByUtilizationParams,
      query: OrganizationsModel.getOrganizationSummaryTopAppliancesByUtilizationQuery,
      response: {
        200: OrganizationsModel.getOrganizationSummaryTopAppliancesByUtilizationResponse200,
      },
      detail: {
        tags: ['organizations', 'monitor', 'summary', 'top', 'appliances', 'byUtilization'],
        summary: 'Return the top 10 appliances sorted by utilization over given time range.',
        description: 'Return the top 10 appliances sorted by utilization over given time range.',
        operationId: 'getOrganizationSummaryTopAppliancesByUtilization',
        security: [{ oauth2: ['sdwan:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/summary/top/applications/byUsage',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationSummaryTopApplicationsByUsageParams,
      query: OrganizationsModel.getOrganizationSummaryTopApplicationsByUsageQuery,
      response: { 200: OrganizationsModel.getOrganizationSummaryTopApplicationsByUsageResponse200 },
      detail: {
        tags: ['organizations', 'monitor', 'summary', 'top', 'applications', 'byUsage'],
        summary: 'Return the top applications sorted by data usage over given time range',
        description:
          'Return the top applications sorted by data usage over given time range. Default unit is megabytes.',
        operationId: 'getOrganizationSummaryTopApplicationsByUsage',
        security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/summary/top/applications/categories/byUsage',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationSummaryTopApplicationsCategoriesByUsageParams,
      query: OrganizationsModel.getOrganizationSummaryTopApplicationsCategoriesByUsageQuery,
      response: {
        200: OrganizationsModel.getOrganizationSummaryTopApplicationsCategoriesByUsageResponse200,
      },
      detail: {
        tags: [
          'organizations',
          'monitor',
          'summary',
          'top',
          'applications',
          'categories',
          'byUsage',
        ],
        summary: 'Return the top application categories sorted by data usage over given time range',
        description:
          'Return the top application categories sorted by data usage over given time range. Default unit is megabytes.',
        operationId: 'getOrganizationSummaryTopApplicationsCategoriesByUsage',
        security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/summary/top/clients/byUsage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSummaryTopClientsByUsageParams,
    query: OrganizationsModel.getOrganizationSummaryTopClientsByUsageQuery,
    response: { 200: OrganizationsModel.getOrganizationSummaryTopClientsByUsageResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'summary', 'top', 'clients', 'byUsage'],
      summary:
        "Return metrics for organization's top 10 clients by data usage (in mb) over given time range.",
      description:
        "Return metrics for organization's top 10 clients by data usage (in mb) over given time range.",
      operationId: 'getOrganizationSummaryTopClientsByUsage',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/summary/top/clients/manufacturers/byUsage',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationSummaryTopClientsManufacturersByUsageParams,
      query: OrganizationsModel.getOrganizationSummaryTopClientsManufacturersByUsageQuery,
      response: {
        200: OrganizationsModel.getOrganizationSummaryTopClientsManufacturersByUsageResponse200,
      },
      detail: {
        tags: ['organizations', 'monitor', 'summary', 'top', 'clients', 'manufacturers', 'byUsage'],
        summary:
          "Return metrics for organization's top clients by data usage (in mb) over given time range, grouped by manufacturer.",
        description:
          "Return metrics for organization's top clients by data usage (in mb) over given time range, grouped by manufacturer.",
        operationId: 'getOrganizationSummaryTopClientsManufacturersByUsage',
        security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/summary/top/devices/byUsage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSummaryTopDevicesByUsageParams,
    query: OrganizationsModel.getOrganizationSummaryTopDevicesByUsageQuery,
    response: { 200: OrganizationsModel.getOrganizationSummaryTopDevicesByUsageResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'summary', 'top', 'devices', 'byUsage'],
      summary:
        "Return metrics for organization's top 10 devices sorted by data usage over given time range",
      description:
        "Return metrics for organization's top 10 devices sorted by data usage over given time range. Default unit is megabytes.",
      operationId: 'getOrganizationSummaryTopDevicesByUsage',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/summary/top/devices/models/byUsage',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationSummaryTopDevicesModelsByUsageParams,
      query: OrganizationsModel.getOrganizationSummaryTopDevicesModelsByUsageQuery,
      response: {
        200: OrganizationsModel.getOrganizationSummaryTopDevicesModelsByUsageResponse200,
      },
      detail: {
        tags: ['organizations', 'monitor', 'summary', 'top', 'devices', 'models', 'byUsage'],
        summary:
          "Return metrics for organization's top 10 device models sorted by data usage over given time range",
        description:
          "Return metrics for organization's top 10 device models sorted by data usage over given time range. Default unit is megabytes.",
        operationId: 'getOrganizationSummaryTopDevicesModelsByUsage',
        security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/summary/top/networks/byStatus', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSummaryTopNetworksByStatusParams,
    query: OrganizationsModel.getOrganizationSummaryTopNetworksByStatusQuery,
    response: { 200: OrganizationsModel.getOrganizationSummaryTopNetworksByStatusResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'summary', 'top', 'networks', 'byStatus'],
      summary:
        'List the client and status overview information for the networks in an organization',
      description:
        'List the client and status overview information for the networks in an organization. Usage is measured in kilobytes and from the last seven days.',
      operationId: 'getOrganizationSummaryTopNetworksByStatus',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/organizations/:organizationId/summary/top/ssids/byUsage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSummaryTopSsidsByUsageParams,
    query: OrganizationsModel.getOrganizationSummaryTopSsidsByUsageQuery,
    response: { 200: OrganizationsModel.getOrganizationSummaryTopSsidsByUsageResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'summary', 'top', 'ssids', 'byUsage'],
      summary: "Return metrics for organization's top 10 ssids by data usage over given time range",
      description:
        "Return metrics for organization's top 10 ssids by data usage over given time range. Default unit is megabytes.",
      operationId: 'getOrganizationSummaryTopSsidsByUsage',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/summary/top/switches/byEnergyUsage',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationSummaryTopSwitchesByEnergyUsageParams,
      query: OrganizationsModel.getOrganizationSummaryTopSwitchesByEnergyUsageQuery,
      response: {
        200: OrganizationsModel.getOrganizationSummaryTopSwitchesByEnergyUsageResponse200,
      },
      detail: {
        tags: ['organizations', 'monitor', 'summary', 'top', 'switches', 'byEnergyUsage'],
        summary:
          "Return metrics for organization's top 10 switches by energy usage over given time range",
        description:
          "Return metrics for organization's top 10 switches by energy usage over given time range. Default unit is joules.",
        operationId: 'getOrganizationSummaryTopSwitchesByEnergyUsage',
        security: [{ oauth2: ['switch:telemetry:read'] }],
      },
    },
  )
  .post('/organizations/:organizationId/switch/devices/clone', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.cloneOrganizationSwitchDevicesParams,
    body: OrganizationsModel.cloneOrganizationSwitchDevicesBody,
    response: { 200: OrganizationsModel.cloneOrganizationSwitchDevicesResponse200 },
    detail: {
      tags: ['switch', 'configure', 'devices'],
      summary:
        'Clone port-level and some switch-level configuration settings from a source switch to one or more target switches',
      description:
        'Clone port-level and some switch-level configuration settings from a source switch to one or more target switches. Cloned settings include: Aggregation Groups, Power Settings, Multicast Settings, MTU Configuration, STP Bridge priority, Port Mirroring',
      operationId: 'cloneOrganizationSwitchDevices',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/organizations/:organizationId/switch/ports/bySwitch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSwitchPortsBySwitchParams,
    query: OrganizationsModel.getOrganizationSwitchPortsBySwitchQuery,
    response: { 200: OrganizationsModel.getOrganizationSwitchPortsBySwitchResponse200 },
    detail: {
      tags: ['switch', 'configure', 'ports', 'bySwitch'],
      summary: 'List the switchports in an organization by switch',
      description: 'List the switchports in an organization by switch',
      operationId: 'getOrganizationSwitchPortsBySwitch',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/switch/ports/clients/overview/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationSwitchPortsClientsOverviewByDeviceParams,
      query: OrganizationsModel.getOrganizationSwitchPortsClientsOverviewByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationSwitchPortsClientsOverviewByDeviceResponse200,
      },
      detail: {
        tags: ['switch', 'monitor', 'ports', 'clients', 'overview', 'byDevice'],
        summary:
          'List the number of clients for all switchports with at least one online client in an organization.',
        description:
          'List the number of clients for all switchports with at least one online client in an organization.',
        operationId: 'getOrganizationSwitchPortsClientsOverviewByDevice',
        security: [{ oauth2: ['switch:telemetry:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/switch/ports/overview', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSwitchPortsOverviewParams,
    query: OrganizationsModel.getOrganizationSwitchPortsOverviewQuery,
    response: { 200: OrganizationsModel.getOrganizationSwitchPortsOverviewResponse200 },
    detail: {
      tags: ['switch', 'monitor', 'ports', 'overview'],
      summary:
        'Returns the counts of all active ports for the requested timespan, grouped by speed',
      description:
        "Returns the counts of all active ports for the requested timespan, grouped by speed. An active port is a port that at any point during the timeframe is observed to be connected to a responsive device and isn't configured to be disabled. For a port that is observed at multiple speeds during the timeframe, it will be counted at the highest speed observed. The number of inactive ports, and the total number of ports are also provided. Only ports on switches online during the timeframe will be represented and a port is only guaranteed to be present if its switch was online for at least 6 hours of the timeframe.",
      operationId: 'getOrganizationSwitchPortsOverview',
      security: [{ oauth2: ['switch:telemetry:read'] }],
    },
  })
  .get('/organizations/:organizationId/switch/ports/statuses/bySwitch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSwitchPortsStatusesBySwitchParams,
    query: OrganizationsModel.getOrganizationSwitchPortsStatusesBySwitchQuery,
    response: { 200: OrganizationsModel.getOrganizationSwitchPortsStatusesBySwitchResponse200 },
    detail: {
      tags: ['switch', 'monitor', 'ports', 'statuses', 'bySwitch'],
      summary: 'List the switchports in an organization',
      description: 'List the switchports in an organization',
      operationId: 'getOrganizationSwitchPortsStatusesBySwitch',
      security: [{ oauth2: ['switch:telemetry:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/switch/ports/topology/discovery/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationSwitchPortsTopologyDiscoveryByDeviceParams,
      query: OrganizationsModel.getOrganizationSwitchPortsTopologyDiscoveryByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationSwitchPortsTopologyDiscoveryByDeviceResponse200,
      },
      detail: {
        tags: ['switch', 'monitor', 'ports', 'topology', 'discovery', 'byDevice'],
        summary:
          'List most recently seen LLDP/CDP discovery and topology information per switch port in an organization.',
        description:
          'List most recently seen LLDP/CDP discovery and topology information per switch port in an organization.',
        operationId: 'getOrganizationSwitchPortsTopologyDiscoveryByDevice',
        security: [{ oauth2: ['switch:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/switch/ports/usage/history/byDevice/byInterval',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationSwitchPortsUsageHistoryByDeviceByIntervalParams,
      query: OrganizationsModel.getOrganizationSwitchPortsUsageHistoryByDeviceByIntervalQuery,
      response: {
        200: OrganizationsModel.getOrganizationSwitchPortsUsageHistoryByDeviceByIntervalResponse200,
      },
      detail: {
        tags: ['switch', 'monitor', 'ports', 'usage', 'history', 'byDevice', 'byInterval'],
        summary: 'List the historical usage and traffic data of switchports in an organization.',
        description:
          'List the historical usage and traffic data of switchports in an organization.',
        operationId: 'getOrganizationSwitchPortsUsageHistoryByDeviceByInterval',
        security: [{ oauth2: ['switch:telemetry:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/uplinks/statuses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationUplinksStatusesParams,
    query: OrganizationsModel.getOrganizationUplinksStatusesQuery,
    response: { 200: OrganizationsModel.getOrganizationUplinksStatusesResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'uplinks', 'statuses'],
      summary:
        'List the uplink status of every Meraki MX, MG and Z series devices in the organization',
      description:
        'List the uplink status of every Meraki MX, MG and Z series devices in the organization',
      operationId: 'getOrganizationUplinksStatuses',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/organizations/:organizationId/webhooks/alertTypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationWebhooksAlertTypesParams,
    query: OrganizationsModel.getOrganizationWebhooksAlertTypesQuery,
    response: { 200: OrganizationsModel.getOrganizationWebhooksAlertTypesResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'webhooks', 'alertTypes'],
      summary: 'Return a list of alert types to be used with managing webhook alerts',
      description: 'Return a list of alert types to be used with managing webhook alerts',
      operationId: 'getOrganizationWebhooksAlertTypes',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/webhooks/callbacks/statuses/:callbackId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWebhooksCallbacksStatusParams,
      response: { 200: OrganizationsModel.getOrganizationWebhooksCallbacksStatusResponse200 },
      detail: {
        tags: ['organizations', 'configure', 'webhooks', 'callbacks', 'statuses'],
        summary: 'Return the status of an API callback',
        description: 'Return the status of an API callback',
        operationId: 'getOrganizationWebhooksCallbacksStatus',
        security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/webhooks/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationWebhooksLogsParams,
    query: OrganizationsModel.getOrganizationWebhooksLogsQuery,
    response: { 200: OrganizationsModel.getOrganizationWebhooksLogsResponse200 },
    detail: {
      tags: ['organizations', 'monitor', 'webhooks', 'logs'],
      summary: 'Return the log of webhook POSTs sent',
      description: 'Return the log of webhook POSTs sent',
      operationId: 'getOrganizationWebhooksLogs',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/organizations/:organizationId/wireless/airMarshal/rules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationWirelessAirMarshalRulesParams,
    query: OrganizationsModel.getOrganizationWirelessAirMarshalRulesQuery,
    response: { 200: OrganizationsModel.getOrganizationWirelessAirMarshalRulesResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'airMarshal', 'rules'],
      summary: 'Returns the current Air Marshal rules for this organization',
      description: 'Returns the current Air Marshal rules for this organization',
      operationId: 'getOrganizationWirelessAirMarshalRules',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/wireless/airMarshal/settings/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessAirMarshalSettingsByNetworkParams,
      query: OrganizationsModel.getOrganizationWirelessAirMarshalSettingsByNetworkQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessAirMarshalSettingsByNetworkResponse200,
      },
      detail: {
        tags: ['wireless', 'configure', 'airMarshal', 'settings', 'byNetwork'],
        summary: 'Returns the current Air Marshal settings for this network',
        description: 'Returns the current Air Marshal settings for this network',
        operationId: 'getOrganizationWirelessAirMarshalSettingsByNetwork',
        security: [{ oauth2: ['wireless:config:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/connections/impacted/byNetwork/bySsid',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationWirelessClientsConnectionsImpactedByNetworkBySsidParams,
      query:
        OrganizationsModel.getOrganizationWirelessClientsConnectionsImpactedByNetworkBySsidQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessClientsConnectionsImpactedByNetworkBySsidResponse200,
      },
      detail: {
        tags: ['wireless', 'monitor', 'clients', 'connections', 'impacted', 'byNetwork', 'bySsid'],
        summary:
          'Summarize the number of wireless clients impacted by connection failures on network SSIDs, across an organization.',
        description:
          'Summarize the number of wireless clients impacted by connection failures on network SSIDs, across an organization.',
        operationId: 'getOrganizationWirelessClientsConnectionsImpactedByNetworkBySsid',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/overview/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessClientsOverviewByDeviceParams,
      query: OrganizationsModel.getOrganizationWirelessClientsOverviewByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessClientsOverviewByDeviceResponse200,
      },
      detail: {
        tags: ['wireless', 'monitor', 'clients', 'overview', 'byDevice'],
        summary: 'List access point client count at the moment in an organization',
        description: 'List access point client count at the moment in an organization',
        operationId: 'getOrganizationWirelessClientsOverviewByDevice',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/usage/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessClientsUsageByNetworkParams,
      query: OrganizationsModel.getOrganizationWirelessClientsUsageByNetworkQuery,
      response: { 200: OrganizationsModel.getOrganizationWirelessClientsUsageByNetworkResponse200 },
      detail: {
        tags: ['wireless', 'monitor', 'clients', 'usage', 'byNetwork'],
        summary: 'Returns client usage details for wireless networks within an organization.',
        description: 'Returns client usage details for wireless networks within an organization.',
        operationId: 'getOrganizationWirelessClientsUsageByNetwork',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/usage/byNetwork/bySsid',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessClientsUsageByNetworkBySsidParams,
      query: OrganizationsModel.getOrganizationWirelessClientsUsageByNetworkBySsidQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessClientsUsageByNetworkBySsidResponse200,
      },
      detail: {
        tags: ['wireless', 'monitor', 'clients', 'usage', 'byNetwork', 'bySsid'],
        summary: 'Returns client usage details for wireless network SSIDs within an organization.',
        description:
          'Returns client usage details for wireless network SSIDs within an organization.',
        operationId: 'getOrganizationWirelessClientsUsageByNetworkBySsid',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/wireless/clients/usage/bySsid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationWirelessClientsUsageBySsidParams,
    query: OrganizationsModel.getOrganizationWirelessClientsUsageBySsidQuery,
    response: { 200: OrganizationsModel.getOrganizationWirelessClientsUsageBySsidResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'clients', 'usage', 'bySsid'],
      summary: 'Returns client usage details for SSIDs within an organization.',
      description: 'Returns client usage details for SSIDs within an organization.',
      operationId: 'getOrganizationWirelessClientsUsageBySsid',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessDevicesChannelUtilizationByDeviceParams,
      query: OrganizationsModel.getOrganizationWirelessDevicesChannelUtilizationByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessDevicesChannelUtilizationByDeviceResponse200,
      },
      detail: {
        tags: ['wireless', 'monitor', 'devices', 'channelUtilization', 'byDevice'],
        summary: 'Get average channel utilization for all bands in a network, split by AP',
        description: 'Get average channel utilization for all bands in a network, split by AP',
        operationId: 'getOrganizationWirelessDevicesChannelUtilizationByDevice',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessDevicesChannelUtilizationByNetworkParams,
      query: OrganizationsModel.getOrganizationWirelessDevicesChannelUtilizationByNetworkQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessDevicesChannelUtilizationByNetworkResponse200,
      },
      detail: {
        tags: ['wireless', 'monitor', 'devices', 'channelUtilization', 'byNetwork'],
        summary:
          'Get average channel utilization across all bands for all networks in the organization',
        description:
          'Get average channel utilization across all bands for all networks in the organization',
        operationId: 'getOrganizationWirelessDevicesChannelUtilizationByNetwork',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/history/byDevice/byInterval',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationWirelessDevicesChannelUtilizationHistoryByDeviceByIntervalParams,
      query:
        OrganizationsModel.getOrganizationWirelessDevicesChannelUtilizationHistoryByDeviceByIntervalQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessDevicesChannelUtilizationHistoryByDeviceByIntervalResponse200,
      },
      detail: {
        tags: [
          'wireless',
          'monitor',
          'devices',
          'channelUtilization',
          'history',
          'byDevice',
          'byInterval',
        ],
        summary:
          'Get a time-series of average channel utilization for all bands, segmented by device.',
        description:
          'Get a time-series of average channel utilization for all bands, segmented by device.',
        operationId: 'getOrganizationWirelessDevicesChannelUtilizationHistoryByDeviceByInterval',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/history/byNetwork/byInterval',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationWirelessDevicesChannelUtilizationHistoryByNetworkByIntervalParams,
      query:
        OrganizationsModel.getOrganizationWirelessDevicesChannelUtilizationHistoryByNetworkByIntervalQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessDevicesChannelUtilizationHistoryByNetworkByIntervalResponse200,
      },
      detail: {
        tags: [
          'wireless',
          'monitor',
          'devices',
          'channelUtilization',
          'history',
          'byNetwork',
          'byInterval',
        ],
        summary: 'Get a time-series of average channel utilization for all bands',
        description: 'Get a time-series of average channel utilization for all bands',
        operationId: 'getOrganizationWirelessDevicesChannelUtilizationHistoryByNetworkByInterval',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/ethernet/statuses',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessDevicesEthernetStatusesParams,
      query: OrganizationsModel.getOrganizationWirelessDevicesEthernetStatusesQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessDevicesEthernetStatusesResponse200,
      },
      detail: {
        tags: ['wireless', 'monitor', 'devices', 'ethernet', 'statuses'],
        summary:
          'List the most recent Ethernet link speed, duplex, aggregation and power mode and status information for wireless devices.',
        description:
          'List the most recent Ethernet link speed, duplex, aggregation and power mode and status information for wireless devices.',
        operationId: 'getOrganizationWirelessDevicesEthernetStatuses',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/packetLoss/byClient',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessDevicesPacketLossByClientParams,
      query: OrganizationsModel.getOrganizationWirelessDevicesPacketLossByClientQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessDevicesPacketLossByClientResponse200,
      },
      detail: {
        tags: ['wireless', 'monitor', 'devices', 'packetLoss', 'byClient'],
        summary:
          'Get average packet loss for the given timespan for all clients in the organization.',
        description:
          'Get average packet loss for the given timespan for all clients in the organization.',
        operationId: 'getOrganizationWirelessDevicesPacketLossByClient',
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/packetLoss/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessDevicesPacketLossByDeviceParams,
      query: OrganizationsModel.getOrganizationWirelessDevicesPacketLossByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessDevicesPacketLossByDeviceResponse200,
      },
      detail: {
        tags: ['wireless', 'monitor', 'devices', 'packetLoss', 'byDevice'],
        summary:
          'Get average packet loss for the given timespan for all devices in the organization',
        description:
          "Get average packet loss for the given timespan for all devices in the organization. Does not include device's own traffic.",
        operationId: 'getOrganizationWirelessDevicesPacketLossByDevice',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/packetLoss/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessDevicesPacketLossByNetworkParams,
      query: OrganizationsModel.getOrganizationWirelessDevicesPacketLossByNetworkQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessDevicesPacketLossByNetworkResponse200,
      },
      detail: {
        tags: ['wireless', 'monitor', 'devices', 'packetLoss', 'byNetwork'],
        summary:
          'Get average packet loss for the given timespan for all networks in the organization.',
        description:
          'Get average packet loss for the given timespan for all networks in the organization.',
        operationId: 'getOrganizationWirelessDevicesPacketLossByNetwork',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/power/mode/history',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessDevicesPowerModeHistoryParams,
      query: OrganizationsModel.getOrganizationWirelessDevicesPowerModeHistoryQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessDevicesPowerModeHistoryResponse200,
      },
      detail: {
        tags: ['wireless', 'monitor', 'devices', 'power', 'mode', 'history'],
        summary: 'Return a record of power mode changes for wireless devices in the organization',
        description:
          'Return a record of power mode changes for wireless devices in the organization. For each device, it provides a series of events with timestamps indicating when a power mode change occurred and the new mode. The events are ordered by timestamp.',
        operationId: 'getOrganizationWirelessDevicesPowerModeHistory',
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessDevicesProvisioningDeploymentsParams,
      query: OrganizationsModel.getOrganizationWirelessDevicesProvisioningDeploymentsQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessDevicesProvisioningDeploymentsResponse200,
      },
      detail: {
        tags: ['wireless', 'configure', 'devices', 'provisioning', 'deployments'],
        summary: 'List the zero touch deployments for wireless access points in an organization',
        description:
          'List the zero touch deployments for wireless access points in an organization',
        operationId: 'getOrganizationWirelessDevicesProvisioningDeployments',
      },
    },
  )
  .put(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationWirelessDevicesProvisioningDeploymentsParams,
      body: OrganizationsModel.updateOrganizationWirelessDevicesProvisioningDeploymentsBody,
      response: {
        200: OrganizationsModel.updateOrganizationWirelessDevicesProvisioningDeploymentsResponse200,
      },
      detail: {
        tags: ['wireless', 'configure', 'devices', 'provisioning', 'deployments'],
        summary: 'Update a zero touch deployment',
        description: 'Update a zero touch deployment',
        operationId: 'updateOrganizationWirelessDevicesProvisioningDeployments',
      },
    },
  )
  .post(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.createOrganizationWirelessDevicesProvisioningDeploymentParams,
      body: OrganizationsModel.createOrganizationWirelessDevicesProvisioningDeploymentBody,
      response: {
        201: OrganizationsModel.createOrganizationWirelessDevicesProvisioningDeploymentResponse201,
      },
      detail: {
        tags: ['wireless', 'configure', 'devices', 'provisioning', 'deployments'],
        summary: 'Create a zero touch deployment for a wireless access point',
        description: 'Create a zero touch deployment for a wireless access point',
        operationId: 'createOrganizationWirelessDevicesProvisioningDeployment',
      },
    },
  )
  .delete(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments/:deploymentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationWirelessDevicesProvisioningDeploymentParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['wireless', 'configure', 'devices', 'provisioning', 'deployments'],
        summary: 'Delete a zero touch deployment',
        description: 'Delete a zero touch deployment',
        operationId: 'deleteOrganizationWirelessDevicesProvisioningDeployment',
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessDevicesRadsecCertificatesAuthoritiesParams,
      query: OrganizationsModel.getOrganizationWirelessDevicesRadsecCertificatesAuthoritiesQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessDevicesRadsecCertificatesAuthoritiesResponse200,
      },
      detail: {
        tags: ['wireless', 'configure', 'devices', 'radsec', 'certificates', 'authorities'],
        summary:
          "Query for details on the organization's RadSec device Certificate Authority certificates (CAs)",
        description:
          "Query for details on the organization's RadSec device Certificate Authority certificates (CAs). The primary CA signs all the certificates that devices present when establishing a secure connection to RADIUS servers via RadSec protocol. This API returns an array of the status of all of the CAs as well as their contents, if they've been generated. An organization will have at most one CA unless the CA is being rotated.",
        operationId: 'getOrganizationWirelessDevicesRadsecCertificatesAuthorities',
        security: [{ oauth2: ['dashboard:iam:config:read'] }],
      },
    },
  )
  .put(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.updateOrganizationWirelessDevicesRadsecCertificatesAuthoritiesParams,
      body: OrganizationsModel.updateOrganizationWirelessDevicesRadsecCertificatesAuthoritiesBody,
      response: {
        200: OrganizationsModel.updateOrganizationWirelessDevicesRadsecCertificatesAuthoritiesResponse200,
      },
      detail: {
        tags: ['wireless', 'configure', 'devices', 'radsec', 'certificates', 'authorities'],
        summary: "Update an organization's RadSec device Certificate Authority (CA) state",
        description:
          'Update an organization\'s RadSec device Certificate Authority (CA) state. Note this CA is generated and controlled by Meraki. Call this endpoint to update the state to "trusted", at which point Meraki will generate device certificates. "trusted" means the CA is placed on your RadSec server(s) and devices establishing a secure connection using certs signed by this CA will pass verification.',
        operationId: 'updateOrganizationWirelessDevicesRadsecCertificatesAuthorities',
        security: [{ oauth2: ['dashboard:iam:config:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.createOrganizationWirelessDevicesRadsecCertificatesAuthorityParams,
      response: {
        202: OrganizationsModel.createOrganizationWirelessDevicesRadsecCertificatesAuthorityResponse202,
      },
      detail: {
        tags: ['wireless', 'configure', 'devices', 'radsec', 'certificates', 'authorities'],
        summary: "Create an organization's RadSec device Certificate Authority (CA)",
        description:
          "Create an organization's RadSec device Certificate Authority (CA). Call this endpoint when turning on RadSec in the firmware for the first time. Calling this endpoint starts an asynchronous process to generate the CA; call GET afterwards to retrieve the contents of the CA. Note this CA is generated and controlled by Meraki. Subsequent calls will not generate a new CA.",
        operationId: 'createOrganizationWirelessDevicesRadsecCertificatesAuthority',
        security: [{ oauth2: ['dashboard:iam:config:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities/crls',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationWirelessDevicesRadsecCertificatesAuthoritiesCrlsParams,
      query:
        OrganizationsModel.getOrganizationWirelessDevicesRadsecCertificatesAuthoritiesCrlsQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessDevicesRadsecCertificatesAuthoritiesCrlsResponse200,
      },
      detail: {
        tags: ['wireless', 'configure', 'devices', 'radsec', 'certificates', 'authorities', 'crls'],
        summary:
          "Query for certificate revocation list (CRL) for the organization's RadSec device Certificate Authorities (CAs).",
        description:
          "Query for certificate revocation list (CRL) for the organization's RadSec device Certificate Authorities (CAs).",
        operationId: 'getOrganizationWirelessDevicesRadsecCertificatesAuthoritiesCrls',
        security: [{ oauth2: ['dashboard:iam:config:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities/crls/deltas',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationWirelessDevicesRadsecCertificatesAuthoritiesCrlsDeltasParams,
      query:
        OrganizationsModel.getOrganizationWirelessDevicesRadsecCertificatesAuthoritiesCrlsDeltasQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessDevicesRadsecCertificatesAuthoritiesCrlsDeltasResponse200,
      },
      detail: {
        tags: [
          'wireless',
          'configure',
          'devices',
          'radsec',
          'certificates',
          'authorities',
          'crls',
          'deltas',
        ],
        summary:
          "Query for all delta certificate revocation list (CRL) for the organization's RadSec device Certificate Authority (CA) with the given id.",
        description:
          "Query for all delta certificate revocation list (CRL) for the organization's RadSec device Certificate Authority (CA) with the given id.",
        operationId: 'getOrganizationWirelessDevicesRadsecCertificatesAuthoritiesCrlsDeltas',
        security: [{ oauth2: ['dashboard:iam:config:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/system/cpu/load/history',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessDevicesSystemCpuLoadHistoryParams,
      query: OrganizationsModel.getOrganizationWirelessDevicesSystemCpuLoadHistoryQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessDevicesSystemCpuLoadHistoryResponse200,
      },
      detail: {
        tags: ['wireless', 'monitor', 'devices', 'system', 'cpu', 'load', 'history'],
        summary: 'Return the CPU Load history for a list of wireless devices in the organization.',
        description:
          'Return the CPU Load history for a list of wireless devices in the organization.',
        operationId: 'getOrganizationWirelessDevicesSystemCpuLoadHistory',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/wirelessControllers/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessDevicesWirelessControllersByDeviceParams,
      query: OrganizationsModel.getOrganizationWirelessDevicesWirelessControllersByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessDevicesWirelessControllersByDeviceResponse200,
      },
      detail: {
        tags: ['wireless', 'monitor', 'devices', 'wirelessControllers', 'byDevice'],
        summary: 'List of Catalyst access points information',
        description: 'List of Catalyst access points information',
        operationId: 'getOrganizationWirelessDevicesWirelessControllersByDevice',
        security: [{ oauth2: ['wireless:config:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/location/scanning/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessLocationScanningByNetworkParams,
      query: OrganizationsModel.getOrganizationWirelessLocationScanningByNetworkQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessLocationScanningByNetworkResponse200,
      },
      detail: {
        tags: ['wireless', 'configure', 'location', 'scanning', 'byNetwork'],
        summary: 'Return scanning API settings',
        description: 'Return scanning API settings',
        operationId: 'getOrganizationWirelessLocationScanningByNetwork',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/location/scanning/receivers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessLocationScanningReceiversParams,
      query: OrganizationsModel.getOrganizationWirelessLocationScanningReceiversQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessLocationScanningReceiversResponse200,
      },
      detail: {
        tags: ['wireless', 'configure', 'location', 'scanning', 'receivers'],
        summary: 'Return scanning API receivers',
        description: 'Return scanning API receivers',
        operationId: 'getOrganizationWirelessLocationScanningReceivers',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/wireless/location/scanning/receivers',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.createOrganizationWirelessLocationScanningReceiverParams,
      body: OrganizationsModel.createOrganizationWirelessLocationScanningReceiverBody,
      response: {
        201: OrganizationsModel.createOrganizationWirelessLocationScanningReceiverResponse201,
      },
      detail: {
        tags: ['wireless', 'configure', 'location', 'scanning', 'receivers'],
        summary: 'Add new receiver for scanning API',
        description: 'Add new receiver for scanning API',
        operationId: 'createOrganizationWirelessLocationScanningReceiver',
        security: [{ oauth2: ['wireless:telemetry:write'] }],
      },
    },
  )
  .put(
    '/organizations/:organizationId/wireless/location/scanning/receivers/:receiverId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationWirelessLocationScanningReceiverParams,
      body: OrganizationsModel.updateOrganizationWirelessLocationScanningReceiverBody,
      response: {
        200: OrganizationsModel.updateOrganizationWirelessLocationScanningReceiverResponse200,
      },
      detail: {
        tags: ['wireless', 'configure', 'location', 'scanning', 'receivers'],
        summary: 'Change scanning API receiver settings',
        description: 'Change scanning API receiver settings',
        operationId: 'updateOrganizationWirelessLocationScanningReceiver',
        security: [{ oauth2: ['wireless:telemetry:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/wireless/location/scanning/receivers/:receiverId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationWirelessLocationScanningReceiverParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['wireless', 'configure', 'location', 'scanning', 'receivers'],
        summary: 'Delete a scanning API receiver',
        description: 'Delete a scanning API receiver',
        operationId: 'deleteOrganizationWirelessLocationScanningReceiver',
        security: [{ oauth2: ['wireless:telemetry:write'] }],
      },
    },
  )
  .get('/organizations/:organizationId/wireless/mqtt/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationWirelessMqttSettingsParams,
    query: OrganizationsModel.getOrganizationWirelessMqttSettingsQuery,
    response: { 200: OrganizationsModel.getOrganizationWirelessMqttSettingsResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'mqtt', 'settings'],
      summary: 'Return MQTT Settings for networks',
      description: 'Return MQTT Settings for networks',
      operationId: 'getOrganizationWirelessMqttSettings',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .put('/organizations/:organizationId/wireless/mqtt/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationWirelessMqttSettingsParams,
    body: OrganizationsModel.updateOrganizationWirelessMqttSettingsBody,
    response: { 201: OrganizationsModel.updateOrganizationWirelessMqttSettingsResponse201 },
    detail: {
      tags: ['wireless', 'configure', 'mqtt', 'settings'],
      summary: 'Add new broker config for wireless MQTT',
      description: 'Add new broker config for wireless MQTT',
      operationId: 'updateOrganizationWirelessMqttSettings',
      security: [{ oauth2: ['wireless:telemetry:write'] }],
    },
  })
  .post(
    '/organizations/:organizationId/wireless/radio/autoRf/channels/recalculate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.recalculateOrganizationWirelessRadioAutoRfChannelsParams,
      body: OrganizationsModel.recalculateOrganizationWirelessRadioAutoRfChannelsBody,
      response: {
        200: OrganizationsModel.recalculateOrganizationWirelessRadioAutoRfChannelsResponse200,
      },
      detail: {
        tags: ['wireless', 'configure', 'radio', 'autoRf', 'channels'],
        summary:
          'Recalculates automatically assigned channels for every AP within specified the specified network(s)',
        description:
          'Recalculates automatically assigned channels for every AP within specified the specified network(s). Note: This could cause a brief loss in connectivity for wireless clients.',
        operationId: 'recalculateOrganizationWirelessRadioAutoRfChannels',
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/radio/overrides/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessRadioOverridesByDeviceParams,
      query: OrganizationsModel.getOrganizationWirelessRadioOverridesByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessRadioOverridesByDeviceResponse200,
      },
      detail: {
        tags: ['wireless', 'configure', 'radio', 'overrides', 'byDevice'],
        summary: 'Return a list of radio overrides',
        description: 'Return a list of radio overrides',
        operationId: 'getOrganizationWirelessRadioOverridesByDevice',
      },
    },
  )
  .get('/organizations/:organizationId/wireless/radio/rrm/byNetwork', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationWirelessRadioRrmByNetworkParams,
    query: OrganizationsModel.getOrganizationWirelessRadioRrmByNetworkQuery,
    response: { 200: OrganizationsModel.getOrganizationWirelessRadioRrmByNetworkResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'radio', 'rrm', 'byNetwork'],
      summary: 'List the AutoRF settings of an organization by network',
      description: 'List the AutoRF settings of an organization by network',
      operationId: 'getOrganizationWirelessRadioRrmByNetwork',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .get(
    '/organizations/:organizationId/wireless/rfProfiles/assignments/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessRfProfilesAssignmentsByDeviceParams,
      query: OrganizationsModel.getOrganizationWirelessRfProfilesAssignmentsByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessRfProfilesAssignmentsByDeviceResponse200,
      },
      detail: {
        tags: ['wireless', 'configure', 'rfProfiles', 'assignments', 'byDevice'],
        summary: 'List the RF profiles of an organization by device',
        description: 'List the RF profiles of an organization by device',
        operationId: 'getOrganizationWirelessRfProfilesAssignmentsByDevice',
        security: [{ oauth2: ['wireless:config:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationWirelessSsidsFirewallIsolationAllowlistEntriesParams,
      query: OrganizationsModel.getOrganizationWirelessSsidsFirewallIsolationAllowlistEntriesQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessSsidsFirewallIsolationAllowlistEntriesResponse200,
      },
      detail: {
        tags: ['wireless', 'configure', 'ssids', 'firewall', 'isolation', 'allowlist', 'entries'],
        summary: 'List the L2 isolation allow list MAC entry in an organization',
        description: 'List the L2 isolation allow list MAC entry in an organization',
        operationId: 'getOrganizationWirelessSsidsFirewallIsolationAllowlistEntries',
        security: [{ oauth2: ['wireless:config:read'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.createOrganizationWirelessSsidsFirewallIsolationAllowlistEntryParams,
      body: OrganizationsModel.createOrganizationWirelessSsidsFirewallIsolationAllowlistEntryBody,
      response: {
        201: OrganizationsModel.createOrganizationWirelessSsidsFirewallIsolationAllowlistEntryResponse201,
      },
      detail: {
        tags: ['wireless', 'configure', 'ssids', 'firewall', 'isolation', 'allowlist', 'entries'],
        summary: 'Create isolation allow list MAC entry for this organization',
        description: 'Create isolation allow list MAC entry for this organization',
        operationId: 'createOrganizationWirelessSsidsFirewallIsolationAllowlistEntry',
      },
    },
  )
  .put(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries/:entryId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.updateOrganizationWirelessSsidsFirewallIsolationAllowlistEntryParams,
      body: OrganizationsModel.updateOrganizationWirelessSsidsFirewallIsolationAllowlistEntryBody,
      response: {
        200: OrganizationsModel.updateOrganizationWirelessSsidsFirewallIsolationAllowlistEntryResponse200,
      },
      detail: {
        tags: ['wireless', 'configure', 'ssids', 'firewall', 'isolation', 'allowlist', 'entries'],
        summary: 'Update isolation allow list MAC entry info',
        description: 'Update isolation allow list MAC entry info',
        operationId: 'updateOrganizationWirelessSsidsFirewallIsolationAllowlistEntry',
      },
    },
  )
  .delete(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries/:entryId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.deleteOrganizationWirelessSsidsFirewallIsolationAllowlistEntryParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['wireless', 'configure', 'ssids', 'firewall', 'isolation', 'allowlist', 'entries'],
        summary: 'Destroy isolation allow list MAC entry for this organization',
        description: 'Destroy isolation allow list MAC entry for this organization',
        operationId: 'deleteOrganizationWirelessSsidsFirewallIsolationAllowlistEntry',
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/openRoaming/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessSsidsOpenRoamingByNetworkParams,
      query: OrganizationsModel.getOrganizationWirelessSsidsOpenRoamingByNetworkQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessSsidsOpenRoamingByNetworkResponse200,
      },
      detail: {
        tags: ['wireless', 'configure', 'ssids', 'openRoaming', 'byNetwork'],
        summary:
          'Returns an array of objects, each containing SSID OpenRoaming configs for the corresponding network',
        description:
          'Returns an array of objects, each containing SSID OpenRoaming configs for the corresponding network',
        operationId: 'getOrganizationWirelessSsidsOpenRoamingByNetwork',
        security: [{ oauth2: ['wireless:config:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/wireless/ssids/owe/byNetwork', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationWirelessSsidsOweByNetworkParams,
    query: OrganizationsModel.getOrganizationWirelessSsidsOweByNetworkQuery,
    response: { 200: OrganizationsModel.getOrganizationWirelessSsidsOweByNetworkResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'owe', 'byNetwork'],
      summary:
        'Returns an array of objects, each containing OWE transition pairs for the corresponding network',
      description:
        'Returns an array of objects, each containing OWE transition pairs for the corresponding network',
      operationId: 'getOrganizationWirelessSsidsOweByNetwork',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .get('/organizations/:organizationId/wireless/ssids/profiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationWirelessSsidsProfilesParams,
    query: OrganizationsModel.getOrganizationWirelessSsidsProfilesQuery,
    response: { 200: OrganizationsModel.getOrganizationWirelessSsidsProfilesResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'profiles'],
      summary: 'Returns the SSID profiles for an organization',
      description: 'Returns the SSID profiles for an organization',
      operationId: 'getOrganizationWirelessSsidsProfiles',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .post('/organizations/:organizationId/wireless/ssids/profiles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationWirelessSsidsProfileParams,
    body: OrganizationsModel.createOrganizationWirelessSsidsProfileBody,
    response: { 200: OrganizationsModel.createOrganizationWirelessSsidsProfileResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'profiles'],
      summary: 'Create a new SSID profile in an organization',
      description: 'Create a new SSID profile in an organization',
      operationId: 'createOrganizationWirelessSsidsProfile',
    },
  })
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessSsidsProfilesAssignmentsParams,
      query: OrganizationsModel.getOrganizationWirelessSsidsProfilesAssignmentsQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessSsidsProfilesAssignmentsResponse200,
      },
      detail: {
        tags: ['wireless', 'configure', 'ssids', 'profiles', 'assignments'],
        summary: 'List the SSID profile assignments in an organization',
        description: 'List the SSID profile assignments in an organization',
        operationId: 'getOrganizationWirelessSsidsProfilesAssignments',
        security: [{ oauth2: ['wireless:config:read'] }],
      },
    },
  )
  .post(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.createOrganizationWirelessSsidsProfilesAssignmentParams,
      body: OrganizationsModel.createOrganizationWirelessSsidsProfilesAssignmentBody,
      response: {
        201: OrganizationsModel.createOrganizationWirelessSsidsProfilesAssignmentResponse201,
      },
      detail: {
        tags: ['wireless', 'configure', 'ssids', 'profiles', 'assignments'],
        summary: 'Assigns an SSID profile to an SSID in the organization',
        description: 'Assigns an SSID profile to an SSID in the organization',
        operationId: 'createOrganizationWirelessSsidsProfilesAssignment',
        security: [{ oauth2: ['wireless:config:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationWirelessSsidsProfilesAssignmentsParams,
      body: OrganizationsModel.deleteOrganizationWirelessSsidsProfilesAssignmentsBody,
      response: { 204: t.Void() },
      detail: {
        tags: ['wireless', 'configure', 'ssids', 'profiles', 'assignments'],
        summary: 'Unassigns the SSID profile assigned to an SSID',
        description: 'Unassigns the SSID profile assigned to an SSID',
        operationId: 'deleteOrganizationWirelessSsidsProfilesAssignments',
        security: [{ oauth2: ['wireless:config:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments/byNetwork',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessSsidsProfilesAssignmentsByNetworkParams,
      query: OrganizationsModel.getOrganizationWirelessSsidsProfilesAssignmentsByNetworkQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessSsidsProfilesAssignmentsByNetworkResponse200,
      },
      detail: {
        tags: ['wireless', 'configure', 'ssids', 'profiles', 'assignments', 'byNetwork'],
        summary: 'List the SSID profile assignments in an organization, grouped by network',
        description: 'List the SSID profile assignments in an organization, grouped by network',
        operationId: 'getOrganizationWirelessSsidsProfilesAssignmentsByNetwork',
      },
    },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles/overviews',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessSsidsProfilesOverviewsParams,
      query: OrganizationsModel.getOrganizationWirelessSsidsProfilesOverviewsQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessSsidsProfilesOverviewsResponse200,
      },
      detail: {
        tags: ['wireless', 'configure', 'ssids', 'profiles', 'overviews'],
        summary: "Returns the SSID profiles' overview information for an organization",
        description: "Returns the SSID profiles' overview information for an organization",
        operationId: 'getOrganizationWirelessSsidsProfilesOverviews',
      },
    },
  )
  .put('/organizations/:organizationId/wireless/ssids/profiles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationWirelessSsidsProfileParams,
    body: OrganizationsModel.updateOrganizationWirelessSsidsProfileBody,
    response: { 200: OrganizationsModel.updateOrganizationWirelessSsidsProfileResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'profiles'],
      summary: 'Update this SSID profile',
      description: 'Update this SSID profile',
      operationId: 'updateOrganizationWirelessSsidsProfile',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .delete('/organizations/:organizationId/wireless/ssids/profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationWirelessSsidsProfileParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['wireless', 'configure', 'ssids', 'profiles'],
      summary: 'Delete an SSID profile',
      description: 'Delete an SSID profile',
      operationId: 'deleteOrganizationWirelessSsidsProfile',
    },
  })
  .get(
    '/organizations/:organizationId/wireless/ssids/statuses/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessSsidsStatusesByDeviceParams,
      query: OrganizationsModel.getOrganizationWirelessSsidsStatusesByDeviceQuery,
      response: { 200: OrganizationsModel.getOrganizationWirelessSsidsStatusesByDeviceResponse200 },
      detail: {
        tags: ['wireless', 'monitor', 'ssids', 'statuses', 'byDevice'],
        summary: 'List status information of all BSSIDs in your organization',
        description: 'List status information of all BSSIDs in your organization',
        operationId: 'getOrganizationWirelessSsidsStatusesByDevice',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get('/organizations/:organizationId/wireless/zigbee/byNetwork', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationWirelessZigbeeByNetworkParams,
    query: OrganizationsModel.getOrganizationWirelessZigbeeByNetworkQuery,
    response: { 200: OrganizationsModel.getOrganizationWirelessZigbeeByNetworkResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'zigbee', 'byNetwork'],
      summary: 'Return list of Zigbee configs',
      description: 'Return list of Zigbee configs',
      operationId: 'getOrganizationWirelessZigbeeByNetwork',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .get('/organizations/:organizationId/wireless/zigbee/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationWirelessZigbeeDevicesParams,
    query: OrganizationsModel.getOrganizationWirelessZigbeeDevicesQuery,
    response: { 200: OrganizationsModel.getOrganizationWirelessZigbeeDevicesResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'zigbee', 'devices'],
      summary: 'List the Zigbee wireless devices for an organization or the supplied network(s)',
      description:
        'List the Zigbee wireless devices for an organization or the supplied network(s)',
      operationId: 'getOrganizationWirelessZigbeeDevices',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .put('/organizations/:organizationId/wireless/zigbee/devices/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationWirelessZigbeeDeviceParams,
    body: OrganizationsModel.updateOrganizationWirelessZigbeeDeviceBody,
    response: { 201: OrganizationsModel.updateOrganizationWirelessZigbeeDeviceResponse201 },
    detail: {
      tags: ['wireless', 'configure', 'zigbee', 'devices'],
      summary: 'Endpoint to update zigbee gateways',
      description: 'Endpoint to update zigbee gateways',
      operationId: 'updateOrganizationWirelessZigbeeDevice',
    },
  })
  .post('/organizations/:organizationId/wireless/zigbee/disenrollments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationWirelessZigbeeDisenrollmentParams,
    body: OrganizationsModel.createOrganizationWirelessZigbeeDisenrollmentBody,
    response: { 201: OrganizationsModel.createOrganizationWirelessZigbeeDisenrollmentResponse201 },
    detail: {
      tags: ['wireless', 'configure', 'zigbee', 'disenrollments'],
      summary:
        'Enqueue a job to start disenrolling door locks on zigbee configured wireless devices',
      description:
        'Enqueue a job to start disenrolling door locks on zigbee configured wireless devices',
      operationId: 'createOrganizationWirelessZigbeeDisenrollment',
    },
  })
  .get(
    '/organizations/:organizationId/wireless/zigbee/disenrollments/:disenrollmentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessZigbeeDisenrollmentParams,
      response: { 200: OrganizationsModel.getOrganizationWirelessZigbeeDisenrollmentResponse200 },
      detail: {
        tags: ['wireless', 'configure', 'zigbee', 'disenrollments'],
        summary: 'Return a disenrollment',
        description: 'Return a disenrollment',
        operationId: 'getOrganizationWirelessZigbeeDisenrollment',
      },
    },
  )
  .get('/organizations/:organizationId/wireless/zigbee/doorLocks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationWirelessZigbeeDoorLocksParams,
    query: OrganizationsModel.getOrganizationWirelessZigbeeDoorLocksQuery,
    response: { 200: OrganizationsModel.getOrganizationWirelessZigbeeDoorLocksResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'zigbee', 'doorLocks'],
      summary: 'Return the list of door locks for a network',
      description: 'Return the list of door locks for a network',
      operationId: 'getOrganizationWirelessZigbeeDoorLocks',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .put(
    '/organizations/:organizationId/wireless/zigbee/doorLocks/:doorLockId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationWirelessZigbeeDoorLockParams,
      body: OrganizationsModel.updateOrganizationWirelessZigbeeDoorLockBody,
      response: { 201: OrganizationsModel.updateOrganizationWirelessZigbeeDoorLockResponse201 },
      detail: {
        tags: ['wireless', 'configure', 'zigbee', 'doorLocks'],
        summary: 'Endpoint to batch update door locks params',
        description: 'Endpoint to batch update door locks params',
        operationId: 'updateOrganizationWirelessZigbeeDoorLock',
      },
    },
  )
  .get(
    '/organizations/:organizationId/wirelessController/availabilities/changeHistory',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessControllerAvailabilitiesChangeHistoryParams,
      query: OrganizationsModel.getOrganizationWirelessControllerAvailabilitiesChangeHistoryQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessControllerAvailabilitiesChangeHistoryResponse200,
      },
      detail: {
        tags: ['wirelessController', 'monitor', 'availabilities', 'changeHistory'],
        summary: 'List connectivity data of wireless LAN controllers in an organization',
        description:
          'List connectivity data of wireless LAN controllers in an organization. If it is HA setup, then only returns active WLC data start from switchover',
        operationId: 'getOrganizationWirelessControllerAvailabilitiesChangeHistory',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wirelessController/clients/overview/history/byDevice/byInterval',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationWirelessControllerClientsOverviewHistoryByDeviceByIntervalParams,
      query:
        OrganizationsModel.getOrganizationWirelessControllerClientsOverviewHistoryByDeviceByIntervalQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessControllerClientsOverviewHistoryByDeviceByIntervalResponse200,
      },
      detail: {
        tags: [
          'wirelessController',
          'monitor',
          'clients',
          'overview',
          'history',
          'byDevice',
          'byInterval',
        ],
        summary:
          'List wireless client counts of wireless LAN controllers over time in an organization',
        description:
          'List wireless client counts of wireless LAN controllers over time in an organization',
        operationId: 'getOrganizationWirelessControllerClientsOverviewHistoryByDeviceByInterval',
      },
    },
  )
  .get('/organizations/:organizationId/wirelessController/connections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationWirelessControllerConnectionsParams,
    query: OrganizationsModel.getOrganizationWirelessControllerConnectionsQuery,
    response: { 200: OrganizationsModel.getOrganizationWirelessControllerConnectionsResponse200 },
    detail: {
      tags: ['wirelessController', 'monitor', 'connections'],
      summary: 'List all access points associated with wireless LAN controllers in an organization',
      description:
        'List all access points associated with wireless LAN controllers in an organization',
      operationId: 'getOrganizationWirelessControllerConnections',
    },
  })
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l2/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesL2ByDeviceParams,
      query: OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesL2ByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesL2ByDeviceResponse200,
      },
      detail: {
        tags: ['wirelessController', 'monitor', 'devices', 'interfaces', 'l2', 'byDevice'],
        summary: 'List wireless LAN controller layer 2 interfaces in an organization',
        description: 'List wireless LAN controller layer 2 interfaces in an organization',
        operationId: 'getOrganizationWirelessControllerDevicesInterfacesL2ByDevice',
      },
    },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l2/statuses/changeHistory/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesL2StatusesChangeHistoryByDeviceParams,
      query:
        OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesL2StatusesChangeHistoryByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesL2StatusesChangeHistoryByDeviceResponse200,
      },
      detail: {
        tags: [
          'wirelessController',
          'monitor',
          'devices',
          'interfaces',
          'l2',
          'statuses',
          'changeHistory',
          'byDevice',
        ],
        summary:
          'List wireless LAN controller layer 2 interfaces history status in an organization',
        description:
          'List wireless LAN controller layer 2 interfaces history status in an organization',
        operationId:
          'getOrganizationWirelessControllerDevicesInterfacesL2StatusesChangeHistoryByDevice',
      },
    },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l2/usage/history/byInterval',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesL2UsageHistoryByIntervalParams,
      query:
        OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesL2UsageHistoryByIntervalQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesL2UsageHistoryByIntervalResponse200,
      },
      detail: {
        tags: [
          'wirelessController',
          'monitor',
          'devices',
          'interfaces',
          'l2',
          'usage',
          'history',
          'byInterval',
        ],
        summary: 'List wireless LAN controller layer 2 interfaces history usage in an organization',
        description:
          'List wireless LAN controller layer 2 interfaces history usage in an organization',
        operationId: 'getOrganizationWirelessControllerDevicesInterfacesL2UsageHistoryByInterval',
      },
    },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l3/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesL3ByDeviceParams,
      query: OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesL3ByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesL3ByDeviceResponse200,
      },
      detail: {
        tags: ['wirelessController', 'monitor', 'devices', 'interfaces', 'l3', 'byDevice'],
        summary: 'List wireless LAN controller layer 3 interfaces in an organization',
        description: 'List wireless LAN controller layer 3 interfaces in an organization',
        operationId: 'getOrganizationWirelessControllerDevicesInterfacesL3ByDevice',
      },
    },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l3/statuses/changeHistory/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesL3StatusesChangeHistoryByDeviceParams,
      query:
        OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesL3StatusesChangeHistoryByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesL3StatusesChangeHistoryByDeviceResponse200,
      },
      detail: {
        tags: [
          'wirelessController',
          'monitor',
          'devices',
          'interfaces',
          'l3',
          'statuses',
          'changeHistory',
          'byDevice',
        ],
        summary:
          'List wireless LAN controller layer 3 interfaces history status in an organization',
        description:
          'List wireless LAN controller layer 3 interfaces history status in an organization',
        operationId:
          'getOrganizationWirelessControllerDevicesInterfacesL3StatusesChangeHistoryByDevice',
      },
    },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l3/usage/history/byInterval',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesL3UsageHistoryByIntervalParams,
      query:
        OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesL3UsageHistoryByIntervalQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesL3UsageHistoryByIntervalResponse200,
      },
      detail: {
        tags: [
          'wirelessController',
          'monitor',
          'devices',
          'interfaces',
          'l3',
          'usage',
          'history',
          'byInterval',
        ],
        summary: 'List wireless LAN controller layer 3 interfaces history usage in an organization',
        description:
          'List wireless LAN controller layer 3 interfaces history usage in an organization',
        operationId: 'getOrganizationWirelessControllerDevicesInterfacesL3UsageHistoryByInterval',
      },
    },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/packets/overview/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesPacketsOverviewByDeviceParams,
      query:
        OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesPacketsOverviewByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesPacketsOverviewByDeviceResponse200,
      },
      detail: {
        tags: [
          'wirelessController',
          'monitor',
          'devices',
          'interfaces',
          'packets',
          'overview',
          'byDevice',
        ],
        summary: 'Retrieve the packet counters for the interfaces of a Wireless LAN controller',
        description: 'Retrieve the packet counters for the interfaces of a Wireless LAN controller',
        operationId: 'getOrganizationWirelessControllerDevicesInterfacesPacketsOverviewByDevice',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/usage/history/byInterval',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesUsageHistoryByIntervalParams,
      query:
        OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesUsageHistoryByIntervalQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessControllerDevicesInterfacesUsageHistoryByIntervalResponse200,
      },
      detail: {
        tags: [
          'wirelessController',
          'monitor',
          'devices',
          'interfaces',
          'usage',
          'history',
          'byInterval',
        ],
        summary: 'Retrieve the traffic for the interfaces of a Wireless LAN controller',
        description: 'Retrieve the traffic for the interfaces of a Wireless LAN controller',
        operationId: 'getOrganizationWirelessControllerDevicesInterfacesUsageHistoryByInterval',
        security: [{ oauth2: ['wireless:telemetry:read'] }],
      },
    },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/redundancy/failover/history',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationWirelessControllerDevicesRedundancyFailoverHistoryParams,
      query:
        OrganizationsModel.getOrganizationWirelessControllerDevicesRedundancyFailoverHistoryQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessControllerDevicesRedundancyFailoverHistoryResponse200,
      },
      detail: {
        tags: ['wirelessController', 'monitor', 'devices', 'redundancy', 'failover', 'history'],
        summary: 'List the failover events of wireless LAN controllers in an organization',
        description: 'List the failover events of wireless LAN controllers in an organization',
        operationId: 'getOrganizationWirelessControllerDevicesRedundancyFailoverHistory',
      },
    },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/redundancy/statuses',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessControllerDevicesRedundancyStatusesParams,
      query: OrganizationsModel.getOrganizationWirelessControllerDevicesRedundancyStatusesQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessControllerDevicesRedundancyStatusesResponse200,
      },
      detail: {
        tags: ['wirelessController', 'monitor', 'devices', 'redundancy', 'statuses'],
        summary: 'List redundancy details of wireless LAN controllers in an organization',
        description:
          'List redundancy details of wireless LAN controllers in an organization. The failover count refers to the total failovers system happens from the moment of this device onboarding to Dashboard',
        operationId: 'getOrganizationWirelessControllerDevicesRedundancyStatuses',
      },
    },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/system/utilization/history/byInterval',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        OrganizationsModel.getOrganizationWirelessControllerDevicesSystemUtilizationHistoryByIntervalParams,
      query:
        OrganizationsModel.getOrganizationWirelessControllerDevicesSystemUtilizationHistoryByIntervalQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessControllerDevicesSystemUtilizationHistoryByIntervalResponse200,
      },
      detail: {
        tags: [
          'wirelessController',
          'monitor',
          'devices',
          'system',
          'utilization',
          'history',
          'byInterval',
        ],
        summary: 'List cpu utilization data of wireless LAN controllers in an organization',
        description: 'List cpu utilization data of wireless LAN controllers in an organization',
        operationId: 'getOrganizationWirelessControllerDevicesSystemUtilizationHistoryByInterval',
      },
    },
  )
  .get(
    '/organizations/:organizationId/wirelessController/overview/byDevice',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationWirelessControllerOverviewByDeviceParams,
      query: OrganizationsModel.getOrganizationWirelessControllerOverviewByDeviceQuery,
      response: {
        200: OrganizationsModel.getOrganizationWirelessControllerOverviewByDeviceResponse200,
      },
      detail: {
        tags: ['wirelessController', 'monitor', 'overview', 'byDevice'],
        summary:
          'List the overview information of wireless LAN controllers in an organization and it is updated every minute.',
        description:
          'List the overview information of wireless LAN controllers in an organization and it is updated every minute.',
        operationId: 'getOrganizationWirelessControllerOverviewByDevice',
      },
    },
  )
