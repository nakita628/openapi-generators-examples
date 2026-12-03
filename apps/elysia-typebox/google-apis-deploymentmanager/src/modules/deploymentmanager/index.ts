import { Elysia } from 'elysia'
import {
  AsyncOptionsSchema,
  AuditConfigSchema,
  AuditLogConfigSchema,
  BaseTypeSchema,
  BasicAuthSchema,
  BindingSchema,
  CollectionOverrideSchema,
  CompositeTypeSchema,
  CompositeTypeLabelEntrySchema,
  CompositeTypesListResponseSchema,
  ConfigFileSchema,
  CredentialSchema,
  DeploymentSchema,
  DeploymentLabelEntrySchema,
  DeploymentUpdateSchema,
  DeploymentUpdateLabelEntrySchema,
  DeploymentsCancelPreviewRequestSchema,
  DeploymentsListResponseSchema,
  DeploymentsStopRequestSchema,
  DiagnosticSchema,
  ExprSchema,
  GlobalSetPolicyRequestSchema,
  ImportFileSchema,
  InputMappingSchema,
  ManifestSchema,
  ManifestsListResponseSchema,
  OperationSchema,
  OperationsListResponseSchema,
  OptionsSchema,
  PolicySchema,
  PollingOptionsSchema,
  ResourceSchema,
  ResourceAccessControlSchema,
  ResourceUpdateSchema,
  ResourcesListResponseSchema,
  ServiceAccountSchema,
  TargetConfigurationSchema,
  TemplateContentsSchema,
  TestPermissionsRequestSchema,
  TestPermissionsResponseSchema,
  TypeSchema,
  TypeInfoSchema,
  TypeInfoSchemaInfoSchema,
  TypeLabelEntrySchema,
  TypeProviderSchema,
  TypeProviderLabelEntrySchema,
  TypeProvidersListResponseSchema,
  TypeProvidersListTypesResponseSchema,
  TypesListResponseSchema,
  ValidationOptionsSchema,
} from '../../components/schemas'
import { DeploymentmanagerModel } from './model'

export const deploymentmanager = new Elysia()
  .model({
    AsyncOptions: AsyncOptionsSchema,
    AuditConfig: AuditConfigSchema,
    AuditLogConfig: AuditLogConfigSchema,
    BaseType: BaseTypeSchema,
    BasicAuth: BasicAuthSchema,
    Binding: BindingSchema,
    CollectionOverride: CollectionOverrideSchema,
    CompositeType: CompositeTypeSchema,
    CompositeTypeLabelEntry: CompositeTypeLabelEntrySchema,
    CompositeTypesListResponse: CompositeTypesListResponseSchema,
    ConfigFile: ConfigFileSchema,
    Credential: CredentialSchema,
    Deployment: DeploymentSchema,
    DeploymentLabelEntry: DeploymentLabelEntrySchema,
    DeploymentUpdate: DeploymentUpdateSchema,
    DeploymentUpdateLabelEntry: DeploymentUpdateLabelEntrySchema,
    DeploymentsCancelPreviewRequest: DeploymentsCancelPreviewRequestSchema,
    DeploymentsListResponse: DeploymentsListResponseSchema,
    DeploymentsStopRequest: DeploymentsStopRequestSchema,
    Diagnostic: DiagnosticSchema,
    Expr: ExprSchema,
    GlobalSetPolicyRequest: GlobalSetPolicyRequestSchema,
    ImportFile: ImportFileSchema,
    InputMapping: InputMappingSchema,
    Manifest: ManifestSchema,
    ManifestsListResponse: ManifestsListResponseSchema,
    Operation: OperationSchema,
    OperationsListResponse: OperationsListResponseSchema,
    Options: OptionsSchema,
    Policy: PolicySchema,
    PollingOptions: PollingOptionsSchema,
    Resource: ResourceSchema,
    ResourceAccessControl: ResourceAccessControlSchema,
    ResourceUpdate: ResourceUpdateSchema,
    ResourcesListResponse: ResourcesListResponseSchema,
    ServiceAccount: ServiceAccountSchema,
    TargetConfiguration: TargetConfigurationSchema,
    TemplateContents: TemplateContentsSchema,
    TestPermissionsRequest: TestPermissionsRequestSchema,
    TestPermissionsResponse: TestPermissionsResponseSchema,
    Type: TypeSchema,
    TypeInfo: TypeInfoSchema,
    TypeInfoSchemaInfo: TypeInfoSchemaInfoSchema,
    TypeLabelEntry: TypeLabelEntrySchema,
    TypeProvider: TypeProviderSchema,
    TypeProviderLabelEntry: TypeProviderLabelEntrySchema,
    TypeProvidersListResponse: TypeProvidersListResponseSchema,
    TypeProvidersListTypesResponse: TypeProvidersListTypesResponseSchema,
    TypesListResponse: TypesListResponseSchema,
    ValidationOptions: ValidationOptionsSchema,
  })
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/compositeTypes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerCompositeTypesListParams,
      query: DeploymentmanagerModel.deploymentmanagerCompositeTypesListQuery,
      response: { 200: 'CompositeTypesListResponse' },
      detail: {
        tags: ['compositeTypes'],
        description: 'Lists all composite types for Deployment Manager.',
        operationId: 'deploymentmanager.compositeTypes.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/deploymentmanager/v2beta/projects/:project/global/compositeTypes',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerCompositeTypesInsertParams,
      query: DeploymentmanagerModel.deploymentmanagerCompositeTypesInsertQuery,
      body: 'CompositeType',
      response: { 200: 'Operation' },
      detail: {
        tags: ['compositeTypes'],
        description: 'Creates a composite type.',
        operationId: 'deploymentmanager.compositeTypes.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
        ],
      },
    },
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/compositeTypes/:compositeType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerCompositeTypesGetParams,
      query: DeploymentmanagerModel.deploymentmanagerCompositeTypesGetQuery,
      response: { 200: 'CompositeType' },
      detail: {
        tags: ['compositeTypes'],
        description: 'Gets information about a specific composite type.',
        operationId: 'deploymentmanager.compositeTypes.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          },
        ],
      },
    },
  )
  .put(
    '/deploymentmanager/v2beta/projects/:project/global/compositeTypes/:compositeType',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerCompositeTypesUpdateParams,
      query: DeploymentmanagerModel.deploymentmanagerCompositeTypesUpdateQuery,
      body: 'CompositeType',
      response: { 200: 'Operation' },
      detail: {
        tags: ['compositeTypes'],
        description: 'Updates a composite type.',
        operationId: 'deploymentmanager.compositeTypes.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
        ],
      },
    },
  )
  .delete(
    '/deploymentmanager/v2beta/projects/:project/global/compositeTypes/:compositeType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerCompositeTypesDeleteParams,
      query: DeploymentmanagerModel.deploymentmanagerCompositeTypesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['compositeTypes'],
        description: 'Deletes a composite type.',
        operationId: 'deploymentmanager.compositeTypes.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
        ],
      },
    },
  )
  .patch(
    '/deploymentmanager/v2beta/projects/:project/global/compositeTypes/:compositeType',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerCompositeTypesPatchParams,
      query: DeploymentmanagerModel.deploymentmanagerCompositeTypesPatchQuery,
      body: 'CompositeType',
      response: { 200: 'Operation' },
      detail: {
        tags: ['compositeTypes'],
        description: 'Patches a composite type.',
        operationId: 'deploymentmanager.compositeTypes.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
        ],
      },
    },
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/deployments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerDeploymentsListParams,
      query: DeploymentmanagerModel.deploymentmanagerDeploymentsListQuery,
      response: { 200: 'DeploymentsListResponse' },
      detail: {
        tags: ['deployments'],
        description: 'Lists all deployments for a given project.',
        operationId: 'deploymentmanager.deployments.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/deploymentmanager/v2beta/projects/:project/global/deployments',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerDeploymentsInsertParams,
      query: DeploymentmanagerModel.deploymentmanagerDeploymentsInsertQuery,
      body: 'Deployment',
      response: { 200: 'Operation' },
      detail: {
        tags: ['deployments'],
        description:
          'Creates a deployment and all of the resources described by the deployment manifest.',
        operationId: 'deploymentmanager.deployments.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
        ],
      },
    },
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerDeploymentsGetParams,
      query: DeploymentmanagerModel.deploymentmanagerDeploymentsGetQuery,
      response: { 200: 'Deployment' },
      detail: {
        tags: ['deployments'],
        description: 'Gets information about a specific deployment.',
        operationId: 'deploymentmanager.deployments.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          },
        ],
      },
    },
  )
  .put(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerDeploymentsUpdateParams,
      query: DeploymentmanagerModel.deploymentmanagerDeploymentsUpdateQuery,
      body: 'Deployment',
      response: { 200: 'Operation' },
      detail: {
        tags: ['deployments'],
        description:
          'Updates a deployment and all of the resources described by the deployment manifest.',
        operationId: 'deploymentmanager.deployments.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
        ],
      },
    },
  )
  .delete(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerDeploymentsDeleteParams,
      query: DeploymentmanagerModel.deploymentmanagerDeploymentsDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['deployments'],
        description: 'Deletes a deployment and all of the resources in the deployment.',
        operationId: 'deploymentmanager.deployments.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
        ],
      },
    },
  )
  .patch(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerDeploymentsPatchParams,
      query: DeploymentmanagerModel.deploymentmanagerDeploymentsPatchQuery,
      body: 'Deployment',
      response: { 200: 'Operation' },
      detail: {
        tags: ['deployments'],
        description:
          'Patches a deployment and all of the resources described by the deployment manifest.',
        operationId: 'deploymentmanager.deployments.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
        ],
      },
    },
  )
  .post(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment/cancelPreview',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerDeploymentsCancelPreviewParams,
      query: DeploymentmanagerModel.deploymentmanagerDeploymentsCancelPreviewQuery,
      body: 'DeploymentsCancelPreviewRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['deployments'],
        description: 'Cancels and removes the preview currently associated with the deployment.',
        operationId: 'deploymentmanager.deployments.cancelPreview',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
        ],
      },
    },
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment/manifests',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerManifestsListParams,
      query: DeploymentmanagerModel.deploymentmanagerManifestsListQuery,
      response: { 200: 'ManifestsListResponse' },
      detail: {
        tags: ['manifests'],
        description: 'Lists all manifests for a given deployment.',
        operationId: 'deploymentmanager.manifests.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          },
        ],
      },
    },
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment/manifests/:manifest',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerManifestsGetParams,
      query: DeploymentmanagerModel.deploymentmanagerManifestsGetQuery,
      response: { 200: 'Manifest' },
      detail: {
        tags: ['manifests'],
        description: 'Gets information about a specific manifest.',
        operationId: 'deploymentmanager.manifests.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          },
        ],
      },
    },
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment/resources',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerResourcesListParams,
      query: DeploymentmanagerModel.deploymentmanagerResourcesListQuery,
      response: { 200: 'ResourcesListResponse' },
      detail: {
        tags: ['resources'],
        description: 'Lists all resources in a given deployment.',
        operationId: 'deploymentmanager.resources.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          },
        ],
      },
    },
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment/resources/:resource',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerResourcesGetParams,
      query: DeploymentmanagerModel.deploymentmanagerResourcesGetQuery,
      response: { 200: 'Resource' },
      detail: {
        tags: ['resources'],
        description: 'Gets information about a single resource.',
        operationId: 'deploymentmanager.resources.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment/stop',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerDeploymentsStopParams,
      query: DeploymentmanagerModel.deploymentmanagerDeploymentsStopQuery,
      body: 'DeploymentsStopRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['deployments'],
        description:
          'Stops an ongoing operation. This does not roll back any work that has already been completed, but prevents any new work from being started.',
        operationId: 'deploymentmanager.deployments.stop',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
        ],
      },
    },
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment/getIamPolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerDeploymentsGetIamPolicyParams,
      query: DeploymentmanagerModel.deploymentmanagerDeploymentsGetIamPolicyQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['deployments'],
        description:
          'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
        operationId: 'deploymentmanager.deployments.getIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
        ],
      },
    },
  )
  .post(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment/setIamPolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerDeploymentsSetIamPolicyParams,
      query: DeploymentmanagerModel.deploymentmanagerDeploymentsSetIamPolicyQuery,
      body: 'GlobalSetPolicyRequest',
      response: { 200: 'Policy' },
      detail: {
        tags: ['deployments'],
        description:
          'Sets the access control policy on the specified resource. Replaces any existing policy.',
        operationId: 'deploymentmanager.deployments.setIamPolicy',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
        ],
      },
    },
  )
  .post(
    '/deploymentmanager/v2beta/projects/:project/global/deployments/:deployment/testIamPermissions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerDeploymentsTestIamPermissionsParams,
      query: DeploymentmanagerModel.deploymentmanagerDeploymentsTestIamPermissionsQuery,
      body: 'TestPermissionsRequest',
      response: { 200: 'TestPermissionsResponse' },
      detail: {
        tags: ['deployments'],
        description: 'Returns permissions that a caller has on the specified resource.',
        operationId: 'deploymentmanager.deployments.testIamPermissions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
        ],
      },
    },
  )
  .get('/deploymentmanager/v2beta/projects/:project/global/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DeploymentmanagerModel.deploymentmanagerOperationsListParams,
    query: DeploymentmanagerModel.deploymentmanagerOperationsListQuery,
    response: { 200: 'OperationsListResponse' },
    detail: {
      tags: ['operations'],
      description: 'Lists all operations for a project.',
      operationId: 'deploymentmanager.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
        },
      ],
    },
  })
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/operations/:operation',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerOperationsGetParams,
      query: DeploymentmanagerModel.deploymentmanagerOperationsGetQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['operations'],
        description: 'Gets information about a specific operation.',
        operationId: 'deploymentmanager.operations.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          },
        ],
      },
    },
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/typeProviders',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerTypeProvidersListParams,
      query: DeploymentmanagerModel.deploymentmanagerTypeProvidersListQuery,
      response: { 200: 'TypeProvidersListResponse' },
      detail: {
        tags: ['typeProviders'],
        description: 'Lists all resource type providers for Deployment Manager.',
        operationId: 'deploymentmanager.typeProviders.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/deploymentmanager/v2beta/projects/:project/global/typeProviders',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerTypeProvidersInsertParams,
      query: DeploymentmanagerModel.deploymentmanagerTypeProvidersInsertQuery,
      body: 'TypeProvider',
      response: { 200: 'Operation' },
      detail: {
        tags: ['typeProviders'],
        description: 'Creates a type provider.',
        operationId: 'deploymentmanager.typeProviders.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
        ],
      },
    },
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/typeProviders/:typeProvider',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerTypeProvidersGetParams,
      query: DeploymentmanagerModel.deploymentmanagerTypeProvidersGetQuery,
      response: { 200: 'TypeProvider' },
      detail: {
        tags: ['typeProviders'],
        description: 'Gets information about a specific type provider.',
        operationId: 'deploymentmanager.typeProviders.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          },
        ],
      },
    },
  )
  .put(
    '/deploymentmanager/v2beta/projects/:project/global/typeProviders/:typeProvider',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerTypeProvidersUpdateParams,
      query: DeploymentmanagerModel.deploymentmanagerTypeProvidersUpdateQuery,
      body: 'TypeProvider',
      response: { 200: 'Operation' },
      detail: {
        tags: ['typeProviders'],
        description: 'Updates a type provider.',
        operationId: 'deploymentmanager.typeProviders.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
        ],
      },
    },
  )
  .delete(
    '/deploymentmanager/v2beta/projects/:project/global/typeProviders/:typeProvider',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerTypeProvidersDeleteParams,
      query: DeploymentmanagerModel.deploymentmanagerTypeProvidersDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['typeProviders'],
        description: 'Deletes a type provider.',
        operationId: 'deploymentmanager.typeProviders.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
        ],
      },
    },
  )
  .patch(
    '/deploymentmanager/v2beta/projects/:project/global/typeProviders/:typeProvider',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerTypeProvidersPatchParams,
      query: DeploymentmanagerModel.deploymentmanagerTypeProvidersPatchQuery,
      body: 'TypeProvider',
      response: { 200: 'Operation' },
      detail: {
        tags: ['typeProviders'],
        description: 'Patches a type provider.',
        operationId: 'deploymentmanager.typeProviders.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
        ],
      },
    },
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/typeProviders/:typeProvider/types',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerTypeProvidersListTypesParams,
      query: DeploymentmanagerModel.deploymentmanagerTypeProvidersListTypesQuery,
      response: { 200: 'TypeProvidersListTypesResponse' },
      detail: {
        tags: ['typeProviders'],
        description: 'Lists all the type info for a TypeProvider.',
        operationId: 'deploymentmanager.typeProviders.listTypes',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          },
        ],
      },
    },
  )
  .get(
    '/deploymentmanager/v2beta/projects/:project/global/typeProviders/:typeProvider/types/:type',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DeploymentmanagerModel.deploymentmanagerTypeProvidersGetTypeParams,
      query: DeploymentmanagerModel.deploymentmanagerTypeProvidersGetTypeQuery,
      response: { 200: 'TypeInfo' },
      detail: {
        tags: ['typeProviders'],
        description: 'Gets a type info for a type provided by a TypeProvider.',
        operationId: 'deploymentmanager.typeProviders.getType',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          },
        ],
      },
    },
  )
  .get('/deploymentmanager/v2beta/projects/:project/global/types', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DeploymentmanagerModel.deploymentmanagerTypesListParams,
    query: DeploymentmanagerModel.deploymentmanagerTypesListQuery,
    response: { 200: 'TypesListResponse' },
    detail: {
      tags: ['types'],
      description: 'Lists all resource types for Deployment Manager.',
      operationId: 'deploymentmanager.types.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
        },
      ],
    },
  })
