import { t, type UnwrapSchema } from 'elysia'
import {
  AssociateClientDeviceWithCoreDeviceEntrySchema,
  ComponentCandidateSchema,
  ComponentDependencyMapSchema,
  ComponentDeploymentSpecificationSchema,
  ComponentNameStringSchema,
  ComponentPlatformListSchema,
  ComponentVersionStringSchema,
  ConnectivityInfoSchema,
  DeploymentComponentUpdatePolicySchema,
  DeploymentConfigurationValidationPolicySchema,
  DeploymentFailureHandlingPolicySchema,
  DisassociateClientDeviceFromCoreDeviceEntrySchema,
  IoTJobAbortConfigSchema,
  IoTJobExecutionsRolloutConfigSchema,
  IoTJobTimeoutConfigSchema,
  LambdaExecutionParametersSchema,
  NonEmptyStringSchema,
  PlatformAttributesMapSchema,
  TagValueSchema,
} from '../../components/schemas'

export const GreengrassModel = {
  GetServiceRoleForAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateServiceRoleToAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateServiceRoleToAccountBody: t.Object({
    RoleArn: t.String({
      description:
        'The Amazon Resource Name (ARN) of the service role to associate with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
    }),
  }),
  DisassociateServiceRoleFromAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchAssociateClientDeviceWithCoreDeviceParams: t.Object({
    coreDeviceThingName: t.String({ minLength: 1, maxLength: 128 }),
  }),
  BatchAssociateClientDeviceWithCoreDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchAssociateClientDeviceWithCoreDeviceBody: t.Object({
    entries: t.Optional(
      t.Array(AssociateClientDeviceWithCoreDeviceEntrySchema, {
        minItems: 1,
        maxItems: 100,
        description: 'The list of client devices to associate.',
      }),
    ),
  }),
  BatchDisassociateClientDeviceFromCoreDeviceParams: t.Object({
    coreDeviceThingName: t.String({ minLength: 1, maxLength: 128 }),
  }),
  BatchDisassociateClientDeviceFromCoreDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchDisassociateClientDeviceFromCoreDeviceBody: t.Object({
    entries: t.Optional(
      t.Array(DisassociateClientDeviceFromCoreDeviceEntrySchema, {
        minItems: 1,
        maxItems: 100,
        description: 'The list of client devices to disassociate.',
      }),
    ),
  }),
  CancelDeploymentParams: t.Object({ deploymentId: t.String({ minLength: 1 }) }),
  CancelDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateComponentVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateComponentVersionBody: t.Object({
    inlineRecipe: t.Optional(
      t.String({
        description:
          "<p>The recipe to use to create the component. The recipe defines the component's metadata, parameters, dependencies, lifecycle, artifacts, and platform compatibility.</p> <p>You must specify either <code>inlineRecipe</code> or <code>lambdaFunction</code>.</p>",
      }),
    ),
    lambdaFunction: t.Optional(
      t.Object(
        {
          lambdaArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
          componentName: t.Optional(t.Intersect([ComponentNameStringSchema, t.Unknown()])),
          componentVersion: t.Optional(t.Intersect([ComponentVersionStringSchema, t.Unknown()])),
          componentPlatforms: t.Optional(t.Intersect([ComponentPlatformListSchema, t.Unknown()])),
          componentDependencies: t.Optional(
            t.Intersect([ComponentDependencyMapSchema, t.Unknown()]),
          ),
          componentLambdaParameters: t.Optional(
            t.Intersect([LambdaExecutionParametersSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Contains information about an Lambda function to import to create a component.',
        },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 200,
        description:
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
      }),
    ),
    clientToken: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
      }),
    ),
  }),
  ListDeploymentsQuery: t.Object({
    targetArn: t.Optional(
      t.String({ pattern: 'arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)/.+' }),
    ),
    historyFilter: t.Optional(t.UnionEnum(['ALL', 'LATEST_ONLY'], { default: undefined })),
    parentTargetArn: t.Optional(t.String({ pattern: 'arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup/.+' })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  ListDeploymentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDeploymentBody: t.Object({
    targetArn: t.String({
      pattern: 'arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)/.+',
      description:
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group. When creating a subdeployment, the targetARN can only be a thing group.',
    }),
    deploymentName: t.Optional(
      t.String({ minLength: 1, maxLength: 256, description: 'The name of the deployment.' }),
    ),
    components: t.Optional(
      t.Record(t.String(), ComponentDeploymentSpecificationSchema, {
        description:
          "The components to deploy. This is a dictionary, where each key is the name of a component, and each key's value is the version and configuration to deploy for that component.",
      }),
    ),
    iotJobConfiguration: t.Optional(
      t.Object(
        {
          jobExecutionsRolloutConfig: t.Optional(
            t.Intersect([IoTJobExecutionsRolloutConfigSchema, t.Unknown()]),
          ),
          abortConfig: t.Optional(t.Intersect([IoTJobAbortConfigSchema, t.Unknown()])),
          timeoutConfig: t.Optional(t.Intersect([IoTJobTimeoutConfigSchema, t.Unknown()])),
        },
        { description: 'Contains information about an IoT job configuration.' },
      ),
    ),
    deploymentPolicies: t.Optional(
      t.Object(
        {
          failureHandlingPolicy: t.Optional(
            t.Intersect([DeploymentFailureHandlingPolicySchema, t.Unknown()]),
          ),
          componentUpdatePolicy: t.Optional(
            t.Intersect([DeploymentComponentUpdatePolicySchema, t.Unknown()]),
          ),
          configurationValidationPolicy: t.Optional(
            t.Intersect([DeploymentConfigurationValidationPolicySchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Contains information about policies that define how a deployment updates components and handles failure.',
        },
      ),
    ),
    parentTargetArn: t.Optional(
      t.String({
        pattern: 'arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup/.+',
        description:
          'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 200,
        description:
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
      }),
    ),
    clientToken: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
      }),
    ),
  }),
  GetComponentParams: t.Object({
    arn: t.String({
      pattern: 'arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+',
    }),
  }),
  GetComponentQuery: t.Object({
    recipeOutputFormat: t.Optional(t.UnionEnum(['JSON', 'YAML'], { default: undefined })),
  }),
  GetComponentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteComponentParams: t.Object({
    arn: t.String({
      pattern: 'arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+',
    }),
  }),
  DeleteComponentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetCoreDeviceParams: t.Object({
    coreDeviceThingName: t.String({ minLength: 1, maxLength: 128 }),
  }),
  GetCoreDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteCoreDeviceParams: t.Object({
    coreDeviceThingName: t.String({ minLength: 1, maxLength: 128 }),
  }),
  DeleteCoreDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDeploymentParams: t.Object({ deploymentId: t.String({ minLength: 1 }) }),
  GetDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteDeploymentParams: t.Object({ deploymentId: t.String({ minLength: 1 }) }),
  DeleteDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeComponentParams: t.Object({
    arn: t.String({
      pattern: 'arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+',
    }),
  }),
  DescribeComponentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetComponentVersionArtifactParams: t.Object({
    arn: t.String({
      pattern: 'arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+',
    }),
    artifactName: t.String({ minLength: 1 }),
  }),
  GetComponentVersionArtifactHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetConnectivityInfoParams: t.Object({ thingName: t.String({ minLength: 1, maxLength: 128 }) }),
  GetConnectivityInfoHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConnectivityInfoParams: t.Object({ thingName: t.String({ minLength: 1, maxLength: 128 }) }),
  UpdateConnectivityInfoHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConnectivityInfoBody: t.Object({
    ConnectivityInfo: t.Array(ConnectivityInfoSchema, {
      description: 'The connectivity information for the core device.',
    }),
  }),
  ListClientDevicesAssociatedWithCoreDeviceParams: t.Object({
    coreDeviceThingName: t.String({ minLength: 1, maxLength: 128 }),
  }),
  ListClientDevicesAssociatedWithCoreDeviceQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  ListClientDevicesAssociatedWithCoreDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListComponentVersionsParams: t.Object({
    arn: t.String({ pattern: 'arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+' }),
  }),
  ListComponentVersionsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  ListComponentVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListComponentsQuery: t.Object({
    scope: t.Optional(t.UnionEnum(['PRIVATE', 'PUBLIC'], { default: undefined })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  ListComponentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListCoreDevicesQuery: t.Object({
    thingGroupArn: t.Optional(t.String({ pattern: 'arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup/.+' })),
    status: t.Optional(t.UnionEnum(['HEALTHY', 'UNHEALTHY'], { default: undefined })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  ListCoreDevicesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListEffectiveDeploymentsParams: t.Object({
    coreDeviceThingName: t.String({ minLength: 1, maxLength: 128 }),
  }),
  ListEffectiveDeploymentsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  ListEffectiveDeploymentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListInstalledComponentsParams: t.Object({
    coreDeviceThingName: t.String({ minLength: 1, maxLength: 128 }),
  }),
  ListInstalledComponentsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    topologyFilter: t.Optional(t.UnionEnum(['ALL', 'ROOT'], { default: undefined })),
  }),
  ListInstalledComponentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ResolveComponentCandidatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ResolveComponentCandidatesBody: t.Object({
    platform: t.Optional(
      t.Object(
        {
          name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
          attributes: t.Optional(t.Intersect([PlatformAttributesMapSchema, t.Unknown()])),
        },
        { description: 'Contains information about a platform that a component supports.' },
      ),
    ),
    componentCandidates: t.Optional(
      t.Array(ComponentCandidateSchema, { description: 'The list of components to resolve.' }),
    ),
  }),
} as const

export type GreengrassModel = {
  [k in keyof typeof GreengrassModel]: UnwrapSchema<(typeof GreengrassModel)[k]>
}
