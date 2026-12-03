import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BindingSchema,
  CollectionOverrideSchema,
  CompositeTypeLabelEntrySchema,
  CompositeTypeSchema,
  CompositeTypesListResponseSchema,
  CredentialSchema,
  DeploymentLabelEntrySchema,
  DeploymentSchema,
  DeploymentUpdateSchema,
  DeploymentsListResponseSchema,
  ManifestSchema,
  ManifestsListResponseSchema,
  OperationSchema,
  OperationsListResponseSchema,
  OptionsSchema,
  PolicySchema,
  ResourceSchema,
  ResourcesListResponseSchema,
  TargetConfigurationSchema,
  TemplateContentsSchema,
  TestPermissionsResponseSchema,
  TypeInfoSchema,
  TypeProviderLabelEntrySchema,
  TypeProviderSchema,
  TypeProvidersListResponseSchema,
  TypeProvidersListTypesResponseSchema,
  TypesListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const deploymentmanagerRouter = t.router({
  getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        'filter?': 'string',
        'maxResults?': 'number.integer >= 0',
        'orderBy?': 'string',
        'pageToken?': 'string',
      }),
    )
    .output(CompositeTypesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        'description?': type('string').describe(
          'An optional textual description of the resource; provided by the client when the resource is created.',
        ),
        'id?': 'string',
        'insertTime?': type('string').describe(
          'Output only. Creation timestamp in RFC3339 text format.',
        ),
        'labels?': type(CompositeTypeLabelEntrySchema)
          .array()
          .describe(
            'Map of labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
          ),
        'name?': type('string').describe(
          'Name of the composite type, must follow the expression: `[a-z]([-a-z0-9_.]{0,61}[a-z0-9])?`.',
        ),
        'operation?': OperationSchema.describe(
          'Output only. The Operation that most recently ran, or is currently running, on this composite type.',
        ),
        'selfLink?': type('string').describe('Output only. Server defined URL for the resource.'),
        'status?': "'UNKNOWN_STATUS' | 'DEPRECATED' | 'EXPERIMENTAL' | 'SUPPORTED'",
        'templateContents?': TemplateContentsSchema.describe('Files for the template type.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        compositeType: 'string',
      }),
    )
    .output(CompositeTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        compositeType: 'string',
        'description?': type('string').describe(
          'An optional textual description of the resource; provided by the client when the resource is created.',
        ),
        'id?': 'string',
        'insertTime?': type('string').describe(
          'Output only. Creation timestamp in RFC3339 text format.',
        ),
        'labels?': type(CompositeTypeLabelEntrySchema)
          .array()
          .describe(
            'Map of labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
          ),
        'name?': type('string').describe(
          'Name of the composite type, must follow the expression: `[a-z]([-a-z0-9_.]{0,61}[a-z0-9])?`.',
        ),
        'operation?': OperationSchema.describe(
          'Output only. The Operation that most recently ran, or is currently running, on this composite type.',
        ),
        'selfLink?': type('string').describe('Output only. Server defined URL for the resource.'),
        'status?': "'UNKNOWN_STATUS' | 'DEPRECATED' | 'EXPERIMENTAL' | 'SUPPORTED'",
        'templateContents?': TemplateContentsSchema.describe('Files for the template type.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        compositeType: 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeType: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        compositeType: 'string',
        'description?': type('string').describe(
          'An optional textual description of the resource; provided by the client when the resource is created.',
        ),
        'id?': 'string',
        'insertTime?': type('string').describe(
          'Output only. Creation timestamp in RFC3339 text format.',
        ),
        'labels?': type(CompositeTypeLabelEntrySchema)
          .array()
          .describe(
            'Map of labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
          ),
        'name?': type('string').describe(
          'Name of the composite type, must follow the expression: `[a-z]([-a-z0-9_.]{0,61}[a-z0-9])?`.',
        ),
        'operation?': OperationSchema.describe(
          'Output only. The Operation that most recently ran, or is currently running, on this composite type.',
        ),
        'selfLink?': type('string').describe('Output only. Server defined URL for the resource.'),
        'status?': "'UNKNOWN_STATUS' | 'DEPRECATED' | 'EXPERIMENTAL' | 'SUPPORTED'",
        'templateContents?': TemplateContentsSchema.describe('Files for the template type.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeployments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        'filter?': 'string',
        'maxResults?': 'number.integer >= 0',
        'orderBy?': 'string',
        'pageToken?': 'string',
      }),
    )
    .output(DeploymentsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeployments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        'createPolicy?': "'CREATE_OR_ACQUIRE' | 'ACQUIRE' | 'CREATE'",
        'preview?': 'boolean',
        'description?': type('string').describe(
          'An optional user-provided description of the deployment.',
        ),
        'fingerprint?': type('string').describe(
          'Provides a fingerprint to use in requests to modify a deployment, such as `update()`, `stop()`, and `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided with `update()`, `stop()`, and `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that only one request happens at a time. The fingerprint is initially generated by Deployment Manager and changes after every request to modify data. To get the latest fingerprint value, perform a `get()` request to a deployment.',
        ),
        'id?': 'string',
        'insertTime?': type('string').describe(
          'Output only. Creation timestamp in RFC3339 text format.',
        ),
        'labels?': type(DeploymentLabelEntrySchema)
          .array()
          .describe(
            'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
          ),
        'manifest?': type('string').describe(
          'Output only. URL of the manifest representing the last manifest that was successfully deployed. If no manifest has been successfully deployed, this field will be absent.',
        ),
        'name?': type('string').describe(
          'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
        ),
        'operation?': OperationSchema.describe(
          'Output only. The Operation that most recently ran, or is currently running, on this deployment.',
        ),
        'selfLink?': type('string').describe('Output only. Server defined URL for the resource.'),
        'target?': TargetConfigurationSchema.describe(
          '[Input Only] The parameters that define your deployment, including the deployment configuration and relevant templates.',
        ),
        'update?': DeploymentUpdateSchema.describe(
          'Output only. If Deployment Manager is currently updating or previewing an update to this deployment, the updated configuration appears here.',
        ),
        'updateTime?': type('string').describe(
          'Output only. Update timestamp in RFC3339 text format.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        deployment: 'string',
      }),
    )
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        deployment: 'string',
        'createPolicy?': "'CREATE_OR_ACQUIRE' | 'ACQUIRE' | 'CREATE'",
        'deletePolicy?': "'DELETE' | 'ABANDON'",
        'preview?': 'boolean',
        'description?': type('string').describe(
          'An optional user-provided description of the deployment.',
        ),
        'fingerprint?': type('string').describe(
          'Provides a fingerprint to use in requests to modify a deployment, such as `update()`, `stop()`, and `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided with `update()`, `stop()`, and `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that only one request happens at a time. The fingerprint is initially generated by Deployment Manager and changes after every request to modify data. To get the latest fingerprint value, perform a `get()` request to a deployment.',
        ),
        'id?': 'string',
        'insertTime?': type('string').describe(
          'Output only. Creation timestamp in RFC3339 text format.',
        ),
        'labels?': type(DeploymentLabelEntrySchema)
          .array()
          .describe(
            'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
          ),
        'manifest?': type('string').describe(
          'Output only. URL of the manifest representing the last manifest that was successfully deployed. If no manifest has been successfully deployed, this field will be absent.',
        ),
        'name?': type('string').describe(
          'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
        ),
        'operation?': OperationSchema.describe(
          'Output only. The Operation that most recently ran, or is currently running, on this deployment.',
        ),
        'selfLink?': type('string').describe('Output only. Server defined URL for the resource.'),
        'target?': TargetConfigurationSchema.describe(
          '[Input Only] The parameters that define your deployment, including the deployment configuration and relevant templates.',
        ),
        'update?': DeploymentUpdateSchema.describe(
          'Output only. If Deployment Manager is currently updating or previewing an update to this deployment, the updated configuration appears here.',
        ),
        'updateTime?': type('string').describe(
          'Output only. Update timestamp in RFC3339 text format.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        deployment: 'string',
        'deletePolicy?': "'DELETE' | 'ABANDON'",
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeployment: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        deployment: 'string',
        'createPolicy?': "'CREATE_OR_ACQUIRE' | 'ACQUIRE' | 'CREATE'",
        'deletePolicy?': "'DELETE' | 'ABANDON'",
        'preview?': 'boolean',
        'description?': type('string').describe(
          'An optional user-provided description of the deployment.',
        ),
        'fingerprint?': type('string').describe(
          'Provides a fingerprint to use in requests to modify a deployment, such as `update()`, `stop()`, and `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided with `update()`, `stop()`, and `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that only one request happens at a time. The fingerprint is initially generated by Deployment Manager and changes after every request to modify data. To get the latest fingerprint value, perform a `get()` request to a deployment.',
        ),
        'id?': 'string',
        'insertTime?': type('string').describe(
          'Output only. Creation timestamp in RFC3339 text format.',
        ),
        'labels?': type(DeploymentLabelEntrySchema)
          .array()
          .describe(
            'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
          ),
        'manifest?': type('string').describe(
          'Output only. URL of the manifest representing the last manifest that was successfully deployed. If no manifest has been successfully deployed, this field will be absent.',
        ),
        'name?': type('string').describe(
          'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
        ),
        'operation?': OperationSchema.describe(
          'Output only. The Operation that most recently ran, or is currently running, on this deployment.',
        ),
        'selfLink?': type('string').describe('Output only. Server defined URL for the resource.'),
        'target?': TargetConfigurationSchema.describe(
          '[Input Only] The parameters that define your deployment, including the deployment configuration and relevant templates.',
        ),
        'update?': DeploymentUpdateSchema.describe(
          'Output only. If Deployment Manager is currently updating or previewing an update to this deployment, the updated configuration appears here.',
        ),
        'updateTime?': type('string').describe(
          'Output only. Update timestamp in RFC3339 text format.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentCancelPreview: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        deployment: 'string',
        'fingerprint?': type('string').describe(
          'Specifies a fingerprint for `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided in `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to cancel a preview, this would prevent one of the requests). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifests: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        deployment: 'string',
        'filter?': 'string',
        'maxResults?': 'number.integer >= 0',
        'orderBy?': 'string',
        'pageToken?': 'string',
      }),
    )
    .output(ManifestsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifest: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        deployment: 'string',
        manifest: 'string',
      }),
    )
    .output(ManifestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResources: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        deployment: 'string',
        'filter?': 'string',
        'maxResults?': 'number.integer >= 0',
        'orderBy?': 'string',
        'pageToken?': 'string',
      }),
    )
    .output(ResourcesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResource: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        deployment: 'string',
        resource: 'string',
      }),
    )
    .output(ResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentStop: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        deployment: 'string',
        'fingerprint?': type('string').describe(
          'Specifies a fingerprint for `stop()` requests. A fingerprint is a randomly generated value that must be provided in `stop()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to stop an ongoing update request, this would prevent a collision). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        resource: 'string',
        'optionsRequestedPolicyVersion?': 'number.integer',
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceSetIamPolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        resource: 'string',
        'bindings?': type(BindingSchema)
          .array()
          .describe(
            "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify bindings.",
          ),
        'etag?': type('string').describe(
          "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify the etag.",
        ),
        'policy?': PolicySchema.describe(
          "REQUIRED: The complete policy to be applied to the 'resource'. The size of the policy is limited to a few 10s of KB. An empty policy is in general a valid policy but certain services (like Projects) might reject them.",
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceTestIamPermissions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        resource: 'string',
        'permissions?': type('string[]').describe(
          "The set of permissions to check for the 'resource'. Permissions with wildcards (such as '*' or 'storage.*') are not allowed.",
        ),
      }),
    )
    .output(TestPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalOperations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        'filter?': 'string',
        'maxResults?': 'number.integer >= 0',
        'orderBy?': 'string',
        'pageToken?': 'string',
      }),
    )
    .output(OperationsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperation: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        operation: 'string',
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProviders: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        'filter?': 'string',
        'maxResults?': 'number.integer >= 0',
        'orderBy?': 'string',
        'pageToken?': 'string',
      }),
    )
    .output(TypeProvidersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploymentmanagerV2betaProjectsProjectGlobalTypeProviders: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        'collectionOverrides?': type(CollectionOverrideSchema)
          .array()
          .describe('Allows resource handling overrides for specific collections'),
        'credential?': CredentialSchema.describe(
          'Credential used when interacting with this type.',
        ),
        'customCertificateAuthorityRoots?': type('string[]').describe(
          'List of up to 2 custom certificate authority roots to use for TLS authentication when making calls on behalf of this type provider. If set, TLS authentication will exclusively use these roots instead of relying on publicly trusted certificate authorities when validating TLS certificate authenticity. The certificates must be in base64-encoded PEM format. The maximum size of each certificate must not exceed 10KB.',
        ),
        'description?': type('string').describe(
          'An optional textual description of the resource; provided by the client when the resource is created.',
        ),
        'descriptorUrl?': type('string').describe('Descriptor Url for the this type provider.'),
        'id?': type('string').describe(
          'Output only. Unique identifier for the resource defined by the server.',
        ),
        'insertTime?': type('string').describe(
          'Output only. Creation timestamp in RFC3339 text format.',
        ),
        'labels?': type(TypeProviderLabelEntrySchema)
          .array()
          .describe(
            'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`',
          ),
        'name?': type('string').describe(
          'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
        ),
        'operation?': OperationSchema.describe(
          'Output only. The Operation that most recently ran, or is currently running, on this type provider.',
        ),
        'options?': OptionsSchema.describe(
          'Options to apply when handling any resources in this service.',
        ),
        'selfLink?': type('string').describe('Output only. Self link for the type provider.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        typeProvider: 'string',
      }),
    )
    .output(TypeProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        typeProvider: 'string',
        'collectionOverrides?': type(CollectionOverrideSchema)
          .array()
          .describe('Allows resource handling overrides for specific collections'),
        'credential?': CredentialSchema.describe(
          'Credential used when interacting with this type.',
        ),
        'customCertificateAuthorityRoots?': type('string[]').describe(
          'List of up to 2 custom certificate authority roots to use for TLS authentication when making calls on behalf of this type provider. If set, TLS authentication will exclusively use these roots instead of relying on publicly trusted certificate authorities when validating TLS certificate authenticity. The certificates must be in base64-encoded PEM format. The maximum size of each certificate must not exceed 10KB.',
        ),
        'description?': type('string').describe(
          'An optional textual description of the resource; provided by the client when the resource is created.',
        ),
        'descriptorUrl?': type('string').describe('Descriptor Url for the this type provider.'),
        'id?': type('string').describe(
          'Output only. Unique identifier for the resource defined by the server.',
        ),
        'insertTime?': type('string').describe(
          'Output only. Creation timestamp in RFC3339 text format.',
        ),
        'labels?': type(TypeProviderLabelEntrySchema)
          .array()
          .describe(
            'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`',
          ),
        'name?': type('string').describe(
          'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
        ),
        'operation?': OperationSchema.describe(
          'Output only. The Operation that most recently ran, or is currently running, on this type provider.',
        ),
        'options?': OptionsSchema.describe(
          'Options to apply when handling any resources in this service.',
        ),
        'selfLink?': type('string').describe('Output only. Self link for the type provider.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        typeProvider: 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProvider: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        typeProvider: 'string',
        'collectionOverrides?': type(CollectionOverrideSchema)
          .array()
          .describe('Allows resource handling overrides for specific collections'),
        'credential?': CredentialSchema.describe(
          'Credential used when interacting with this type.',
        ),
        'customCertificateAuthorityRoots?': type('string[]').describe(
          'List of up to 2 custom certificate authority roots to use for TLS authentication when making calls on behalf of this type provider. If set, TLS authentication will exclusively use these roots instead of relying on publicly trusted certificate authorities when validating TLS certificate authenticity. The certificates must be in base64-encoded PEM format. The maximum size of each certificate must not exceed 10KB.',
        ),
        'description?': type('string').describe(
          'An optional textual description of the resource; provided by the client when the resource is created.',
        ),
        'descriptorUrl?': type('string').describe('Descriptor Url for the this type provider.'),
        'id?': type('string').describe(
          'Output only. Unique identifier for the resource defined by the server.',
        ),
        'insertTime?': type('string').describe(
          'Output only. Creation timestamp in RFC3339 text format.',
        ),
        'labels?': type(TypeProviderLabelEntrySchema)
          .array()
          .describe(
            'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`',
          ),
        'name?': type('string').describe(
          'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
        ),
        'operation?': OperationSchema.describe(
          'Output only. The Operation that most recently ran, or is currently running, on this type provider.',
        ),
        'options?': OptionsSchema.describe(
          'Options to apply when handling any resources in this service.',
        ),
        'selfLink?': type('string').describe('Output only. Self link for the type provider.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        typeProvider: 'string',
        'filter?': 'string',
        'maxResults?': 'number.integer >= 0',
        'orderBy?': 'string',
        'pageToken?': 'string',
      }),
    )
    .output(TypeProvidersListTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesType: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        typeProvider: 'string',
        type: 'string',
      }),
    )
    .output(TypeInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentmanagerV2betaProjectsProjectGlobalTypes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        'filter?': 'string',
        'maxResults?': 'number.integer >= 0',
        'orderBy?': 'string',
        'pageToken?': 'string',
      }),
    )
    .output(TypesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
