import { Elysia, t } from 'elysia'
import {
  AuditConfigSchema,
  AuditLogConfigSchema,
  AuthorizationLoggingOptionsSchema,
  BindingSchema,
  BulkInsertOperationStatusSchema,
  ConditionSchema,
  ErrorInfoSchema,
  ExprSchema,
  FirewallPoliciesListAssociationsResponseSchema,
  FirewallPolicySchema,
  FirewallPolicyAssociationSchema,
  FirewallPolicyListSchema,
  FirewallPolicyRuleSchema,
  FirewallPolicyRuleMatcherSchema,
  FirewallPolicyRuleMatcherLayer4ConfigSchema,
  FirewallPolicyRuleSecureTagSchema,
  GlobalOrganizationSetPolicyRequestSchema,
  HelpSchema,
  HelpLinkSchema,
  InstancesBulkInsertOperationMetadataSchema,
  LocalizedMessageSchema,
  LogConfigSchema,
  LogConfigCloudAuditOptionsSchema,
  LogConfigCounterOptionsSchema,
  LogConfigCounterOptionsCustomFieldSchema,
  LogConfigDataAccessOptionsSchema,
  OperationSchema,
  OperationListSchema,
  PolicySchema,
  QuotaExceededInfoSchema,
  RuleSchema,
  SetCommonInstanceMetadataOperationMetadataSchema,
  SetCommonInstanceMetadataOperationMetadataPerLocationOperationInfoSchema,
  StatusSchema,
  TestPermissionsRequestSchema,
  TestPermissionsResponseSchema,
} from '../../components/schemas'
import { LocationsModel } from './model'

export const locations = new Elysia()
  .model({
    AuditConfig: AuditConfigSchema,
    AuditLogConfig: AuditLogConfigSchema,
    AuthorizationLoggingOptions: AuthorizationLoggingOptionsSchema,
    Binding: BindingSchema,
    BulkInsertOperationStatus: BulkInsertOperationStatusSchema,
    Condition: ConditionSchema,
    ErrorInfo: ErrorInfoSchema,
    Expr: ExprSchema,
    FirewallPoliciesListAssociationsResponse: FirewallPoliciesListAssociationsResponseSchema,
    FirewallPolicy: FirewallPolicySchema,
    FirewallPolicyAssociation: FirewallPolicyAssociationSchema,
    FirewallPolicyList: FirewallPolicyListSchema,
    FirewallPolicyRule: FirewallPolicyRuleSchema,
    FirewallPolicyRuleMatcher: FirewallPolicyRuleMatcherSchema,
    FirewallPolicyRuleMatcherLayer4Config: FirewallPolicyRuleMatcherLayer4ConfigSchema,
    FirewallPolicyRuleSecureTag: FirewallPolicyRuleSecureTagSchema,
    GlobalOrganizationSetPolicyRequest: GlobalOrganizationSetPolicyRequestSchema,
    Help: HelpSchema,
    HelpLink: HelpLinkSchema,
    InstancesBulkInsertOperationMetadata: InstancesBulkInsertOperationMetadataSchema,
    LocalizedMessage: LocalizedMessageSchema,
    LogConfig: LogConfigSchema,
    LogConfigCloudAuditOptions: LogConfigCloudAuditOptionsSchema,
    LogConfigCounterOptions: LogConfigCounterOptionsSchema,
    LogConfigCounterOptionsCustomField: LogConfigCounterOptionsCustomFieldSchema,
    LogConfigDataAccessOptions: LogConfigDataAccessOptionsSchema,
    Operation: OperationSchema,
    OperationList: OperationListSchema,
    Policy: PolicySchema,
    QuotaExceededInfo: QuotaExceededInfoSchema,
    Rule: RuleSchema,
    SetCommonInstanceMetadataOperationMetadata: SetCommonInstanceMetadataOperationMetadataSchema,
    SetCommonInstanceMetadataOperationMetadataPerLocationOperationInfo:
      SetCommonInstanceMetadataOperationMetadataPerLocationOperationInfoSchema,
    Status: StatusSchema,
    TestPermissionsRequest: TestPermissionsRequestSchema,
    TestPermissionsResponse: TestPermissionsResponseSchema,
  })
  .get('/locations/global/firewallPolicies', ({ query }) => { throw new Error('Not implemented') }, {
    query: LocationsModel.computeFirewallPoliciesListQuery,
    response: { 200: 'FirewallPolicyList' },
    detail: {
      tags: ['firewallPolicies'],
      description:
        'Lists all the policies that have been configured for the specified folder or organization.',
      operationId: 'compute.firewallPolicies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/locations/global/firewallPolicies', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: LocationsModel.computeFirewallPoliciesInsertQuery,
    body: 'FirewallPolicy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['firewallPolicies'],
      description:
        'Creates a new policy in the specified project using the data included in the request.',
      operationId: 'compute.firewallPolicies.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .get('/locations/global/firewallPolicies/listAssociations', ({ query }) => { throw new Error('Not implemented') }, {
    query: LocationsModel.computeFirewallPoliciesListAssociationsQuery,
    response: { 200: 'FirewallPoliciesListAssociationsResponse' },
    detail: {
      tags: ['firewallPolicies'],
      description: 'Lists associations of a specified target, i.e., organization or folder.',
      operationId: 'compute.firewallPolicies.listAssociations',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/locations/global/firewallPolicies/:firewallPolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.computeFirewallPoliciesGetParams,
    query: LocationsModel.computeFirewallPoliciesGetQuery,
    response: { 200: 'FirewallPolicy' },
    detail: {
      tags: ['firewallPolicies'],
      description: 'Returns the specified firewall policy.',
      operationId: 'compute.firewallPolicies.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/locations/global/firewallPolicies/:firewallPolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.computeFirewallPoliciesDeleteParams,
    query: LocationsModel.computeFirewallPoliciesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['firewallPolicies'],
      description: 'Deletes the specified policy.',
      operationId: 'compute.firewallPolicies.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .patch('/locations/global/firewallPolicies/:firewallPolicy', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.computeFirewallPoliciesPatchParams,
    query: LocationsModel.computeFirewallPoliciesPatchQuery,
    body: 'FirewallPolicy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['firewallPolicies'],
      description: 'Patches the specified policy with the data included in the request.',
      operationId: 'compute.firewallPolicies.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/locations/global/firewallPolicies/:firewallPolicy/addAssociation',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: LocationsModel.computeFirewallPoliciesAddAssociationParams,
      query: LocationsModel.computeFirewallPoliciesAddAssociationQuery,
      body: 'FirewallPolicyAssociation',
      response: { 200: 'Operation' },
      detail: {
        tags: ['firewallPolicies'],
        description: 'Inserts an association for the specified firewall policy.',
        operationId: 'compute.firewallPolicies.addAssociation',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/locations/global/firewallPolicies/:firewallPolicy/addRule',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: LocationsModel.computeFirewallPoliciesAddRuleParams,
      query: LocationsModel.computeFirewallPoliciesAddRuleQuery,
      body: 'FirewallPolicyRule',
      response: { 200: 'Operation' },
      detail: {
        tags: ['firewallPolicies'],
        description: 'Inserts a rule into a firewall policy.',
        operationId: 'compute.firewallPolicies.addRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/locations/global/firewallPolicies/:firewallPolicy/cloneRules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: LocationsModel.computeFirewallPoliciesCloneRulesParams,
      query: LocationsModel.computeFirewallPoliciesCloneRulesQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['firewallPolicies'],
        description: 'Copies rules to the specified firewall policy.',
        operationId: 'compute.firewallPolicies.cloneRules',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/locations/global/firewallPolicies/:firewallPolicy/getAssociation',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: LocationsModel.computeFirewallPoliciesGetAssociationParams,
      query: LocationsModel.computeFirewallPoliciesGetAssociationQuery,
      response: { 200: 'FirewallPolicyAssociation' },
      detail: {
        tags: ['firewallPolicies'],
        description: 'Gets an association with the specified name.',
        operationId: 'compute.firewallPolicies.getAssociation',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/locations/global/firewallPolicies/:firewallPolicy/getRule', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.computeFirewallPoliciesGetRuleParams,
    query: LocationsModel.computeFirewallPoliciesGetRuleQuery,
    response: { 200: 'FirewallPolicyRule' },
    detail: {
      tags: ['firewallPolicies'],
      description: 'Gets a rule of the specified priority.',
      operationId: 'compute.firewallPolicies.getRule',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .post('/locations/global/firewallPolicies/:firewallPolicy/move', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.computeFirewallPoliciesMoveParams,
    query: LocationsModel.computeFirewallPoliciesMoveQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['firewallPolicies'],
      description: 'Moves the specified firewall policy.',
      operationId: 'compute.firewallPolicies.move',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
  .post(
    '/locations/global/firewallPolicies/:firewallPolicy/patchRule',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: LocationsModel.computeFirewallPoliciesPatchRuleParams,
      query: LocationsModel.computeFirewallPoliciesPatchRuleQuery,
      body: 'FirewallPolicyRule',
      response: { 200: 'Operation' },
      detail: {
        tags: ['firewallPolicies'],
        description: 'Patches a rule of the specified priority.',
        operationId: 'compute.firewallPolicies.patchRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/locations/global/firewallPolicies/:firewallPolicy/removeAssociation',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: LocationsModel.computeFirewallPoliciesRemoveAssociationParams,
      query: LocationsModel.computeFirewallPoliciesRemoveAssociationQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['firewallPolicies'],
        description: 'Removes an association for the specified firewall policy.',
        operationId: 'compute.firewallPolicies.removeAssociation',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/locations/global/firewallPolicies/:firewallPolicy/removeRule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: LocationsModel.computeFirewallPoliciesRemoveRuleParams,
      query: LocationsModel.computeFirewallPoliciesRemoveRuleQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['firewallPolicies'],
        description: 'Deletes a rule of the specified priority.',
        operationId: 'compute.firewallPolicies.removeRule',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .get(
    '/locations/global/firewallPolicies/:firewallPolicy/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: LocationsModel.computeFirewallPoliciesGetIamPolicyParams,
      query: LocationsModel.computeFirewallPoliciesGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['firewallPolicies'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'compute.firewallPolicies.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/locations/global/firewallPolicies/:firewallPolicy/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: LocationsModel.computeFirewallPoliciesSetIamPolicyParams,
      query: LocationsModel.computeFirewallPoliciesSetIamPolicyQuery,
      body: 'GlobalOrganizationSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['firewallPolicies'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'compute.firewallPolicies.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
        ],
      },
    },
  )
  .post(
    '/locations/global/firewallPolicies/:firewallPolicy/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: LocationsModel.computeFirewallPoliciesTestIamPermissionsParams,
      query: LocationsModel.computeFirewallPoliciesTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['firewallPolicies'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'compute.firewallPolicies.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute'],
            Oauth2c: ['https://www.googleapis.com/auth/compute'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
          },
        ],
      },
    },
  )
  .get('/locations/global/operations', ({ query }) => { throw new Error('Not implemented') }, {
    query: LocationsModel.computeGlobalOrganizationOperationsListQuery,
    response: { 200: 'OperationList' },
    detail: {
      tags: ['globalOrganizationOperations'],
      description:
        'Retrieves a list of Operation resources contained within the specified organization.',
      operationId: 'compute.globalOrganizationOperations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .get('/locations/global/operations/:operation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.computeGlobalOrganizationOperationsGetParams,
    query: LocationsModel.computeGlobalOrganizationOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['globalOrganizationOperations'],
      description:
        'Retrieves the specified Operations resource. Gets a list of operations by making a `list()` request.',
      operationId: 'compute.globalOrganizationOperations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/compute.readonly'],
        },
      ],
    },
  })
  .delete('/locations/global/operations/:operation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.computeGlobalOrganizationOperationsDeleteParams,
    query: LocationsModel.computeGlobalOrganizationOperationsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['globalOrganizationOperations'],
      description: 'Deletes the specified Operations resource.',
      operationId: 'compute.globalOrganizationOperations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/compute'],
          Oauth2c: ['https://www.googleapis.com/auth/compute'],
        },
      ],
    },
  })
