import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociateClientDeviceWithCoreDeviceEntrySchema,
  AssociateServiceRoleToAccountResponseSchema,
  BatchAssociateClientDeviceWithCoreDeviceResponseSchema,
  BatchDisassociateClientDeviceFromCoreDeviceResponseSchema,
  CancelDeploymentResponseSchema,
  ComponentCandidateSchema,
  ComponentDependencyMapSchema,
  ComponentDeploymentSpecificationSchema,
  ComponentNameStringSchema,
  ComponentPlatformListSchema,
  ComponentVersionStringSchema,
  ConnectivityInfoSchema,
  CreateComponentVersionResponseSchema,
  CreateDeploymentResponseSchema,
  DeploymentComponentUpdatePolicySchema,
  DeploymentConfigurationValidationPolicySchema,
  DeploymentFailureHandlingPolicySchema,
  DescribeComponentResponseSchema,
  DisassociateClientDeviceFromCoreDeviceEntrySchema,
  DisassociateServiceRoleFromAccountResponseSchema,
  GetComponentResponseSchema,
  GetComponentVersionArtifactResponseSchema,
  GetConnectivityInfoResponseSchema,
  GetCoreDeviceResponseSchema,
  GetDeploymentResponseSchema,
  GetServiceRoleForAccountResponseSchema,
  IoTJobAbortConfigSchema,
  IoTJobExecutionsRolloutConfigSchema,
  IoTJobTimeoutConfigSchema,
  LambdaExecutionParametersSchema,
  ListClientDevicesAssociatedWithCoreDeviceResponseSchema,
  ListComponentVersionsResponseSchema,
  ListComponentsResponseSchema,
  ListCoreDevicesResponseSchema,
  ListDeploymentsResponseSchema,
  ListEffectiveDeploymentsResponseSchema,
  ListInstalledComponentsResponseSchema,
  NonEmptyStringSchema,
  PlatformAttributesMapSchema,
  ResolveComponentCandidatesResponseSchema,
  TagValueSchema,
  UpdateConnectivityInfoResponseSchema,
} from '../components'

const t = initTRPC.create()

export const greengrassRouter = t.router({
  getGreengrassServicerole: t.procedure.output(GetServiceRoleForAccountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putGreengrassServicerole: t.procedure
    .input(
      type({
        RoleArn: type('string').describe(
          'The Amazon Resource Name (ARN) of the service role to associate with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
        ),
      }),
    )
    .output(AssociateServiceRoleToAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassServicerole: t.procedure
    .output(DisassociateServiceRoleFromAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassV2CoreDevicesCoreDeviceThingNameAssociateClientDevices: t.procedure
    .input(
      type({
        coreDeviceThingName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'entries?': type(type(AssociateClientDeviceWithCoreDeviceEntrySchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe('The list of client devices to associate.'),
      }),
    )
    .output(BatchAssociateClientDeviceWithCoreDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassV2CoreDevicesCoreDeviceThingNameDisassociateClientDevices: t.procedure
    .input(
      type({
        coreDeviceThingName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'entries?': type(type(DisassociateClientDeviceFromCoreDeviceEntrySchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe('The list of client devices to disassociate.'),
      }),
    )
    .output(BatchDisassociateClientDeviceFromCoreDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassV2DeploymentsDeploymentIdCancel: t.procedure
    .input(
      type({
        deploymentId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(CancelDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassV2CreateComponentVersion: t.procedure
    .input(
      type({
        'inlineRecipe?': type('string').describe(
          "<p>The recipe to use to create the component. The recipe defines the component's metadata, parameters, dependencies, lifecycle, artifacts, and platform compatibility.</p> <p>You must specify either <code>inlineRecipe</code> or <code>lambdaFunction</code>.</p>",
        ),
        'lambdaFunction?': type({
          'lambdaArn?': type(NonEmptyStringSchema).and(
            type('unknown').describe(
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function. The ARN must include the version of the function to import. You can\'t use version aliases like <code>$LATEST</code>.',
            ),
          ),
          'componentName?': type(ComponentNameStringSchema).and(
            type('unknown').describe(
              '<p>The name of the component.</p> <p>Defaults to the name of the Lambda function.</p>',
            ),
          ),
          'componentVersion?': type(ComponentVersionStringSchema).and(
            type('unknown').describe(
              '<p>The version of the component.</p> <p>Defaults to the version of the Lambda function as a semantic version. For example, if your function version is <code>3</code>, the component version becomes <code>3.0.0</code>.</p>',
            ),
          ),
          'componentPlatforms?': type(ComponentPlatformListSchema).and(
            type('unknown').describe('The platforms that the component version supports.'),
          ),
          'componentDependencies?': type(ComponentDependencyMapSchema).and(
            type('unknown').describe(
              'The component versions on which this Lambda function component depends.',
            ),
          ),
          'componentLambdaParameters?': type(LambdaExecutionParametersSchema).and(
            type('unknown').describe(
              'The system and runtime parameters for the Lambda function as it runs on the Greengrass core device.',
            ),
          ),
        }).describe(
          'Contains information about an Lambda function to import to create a component.',
        ),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        ),
        'clientToken?': type('string')
          .and(/^[a-zA-Z0-9-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
          ),
      }),
    )
    .output(CreateComponentVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2Deployments: t.procedure
    .input(
      type({
        'targetArn?': type('string').and(/arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\/.+/),
        'historyFilter?': "'ALL' | 'LATEST_ONLY'",
        'parentTargetArn?': type('string').and(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/),
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
      }),
    )
    .output(ListDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassV2Deployments: t.procedure
    .input(
      type({
        targetArn: type('string')
          .and(/arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\/.+/)
          .describe(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group. When creating a subdeployment, the targetARN can only be a thing group.',
          ),
        'deploymentName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the deployment.'),
        'components?': type({ '[string]': ComponentDeploymentSpecificationSchema }).describe(
          "The components to deploy. This is a dictionary, where each key is the name of a component, and each key's value is the version and configuration to deploy for that component.",
        ),
        'iotJobConfiguration?': type({
          'jobExecutionsRolloutConfig?': type(IoTJobExecutionsRolloutConfigSchema).and(
            type('unknown').describe(
              'The rollout configuration for the job. This configuration defines the rate at which the job rolls out to the fleet of target devices.',
            ),
          ),
          'abortConfig?': type(IoTJobAbortConfigSchema).and(
            type('unknown').describe(
              'The stop configuration for the job. This configuration defines when and how to stop a job rollout.',
            ),
          ),
          'timeoutConfig?': type(IoTJobTimeoutConfigSchema).and(
            type('unknown').describe(
              'The timeout configuration for the job. This configuration defines the amount of time each device has to complete the job.',
            ),
          ),
        }).describe('Contains information about an IoT job configuration.'),
        'deploymentPolicies?': type({
          'failureHandlingPolicy?': type(DeploymentFailureHandlingPolicySchema).and(
            type('unknown').describe(
              '<p>The failure handling policy for the configuration deployment. This policy defines what to do if the deployment fails.</p> <p>Default: <code>ROLLBACK</code> </p>',
            ),
          ),
          'componentUpdatePolicy?': type(DeploymentComponentUpdatePolicySchema).and(
            type('unknown').describe(
              "The component update policy for the configuration deployment. This policy defines when it's safe to deploy the configuration to devices.",
            ),
          ),
          'configurationValidationPolicy?': type(DeploymentConfigurationValidationPolicySchema).and(
            type('unknown').describe(
              'The configuration validation policy for the configuration deployment. This policy defines how long each component has to validate its configure updates.',
            ),
          ),
        }).describe(
          'Contains information about policies that define how a deployment updates components and handles failure.',
        ),
        'parentTargetArn?': type('string')
          .and(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)
          .describe(
            'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
          ),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        ),
        'clientToken?': type('string')
          .and(/^[a-zA-Z0-9-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
          ),
      }),
    )
    .output(CreateDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2ComponentsArn: t.procedure
    .input(
      type({
        'recipeOutputFormat?': "'JSON' | 'YAML'",
        arn: type('string').and(
          /arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/,
        ),
      }),
    )
    .output(GetComponentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassV2ComponentsArn: t.procedure
    .input(
      type({
        arn: type('string').and(
          /arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2CoreDevicesCoreDeviceThingName: t.procedure
    .input(
      type({
        coreDeviceThingName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(GetCoreDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassV2CoreDevicesCoreDeviceThingName: t.procedure
    .input(
      type({
        coreDeviceThingName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2DeploymentsDeploymentId: t.procedure
    .input(
      type({
        deploymentId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GetDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGreengrassV2DeploymentsDeploymentId: t.procedure
    .input(
      type({
        deploymentId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2ComponentsArnMetadata: t.procedure
    .input(
      type({
        arn: type('string').and(
          /arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/,
        ),
      }),
    )
    .output(DescribeComponentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2ComponentsArnArtifactsArtifactName: t.procedure
    .input(
      type({
        arn: type('string').and(
          /arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/,
        ),
        artifactName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GetComponentVersionArtifactResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassThingsThingNameConnectivityInfo: t.procedure
    .input(
      type({
        thingName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(GetConnectivityInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGreengrassThingsThingNameConnectivityInfo: t.procedure
    .input(
      type({
        thingName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        ConnectivityInfo: type(ConnectivityInfoSchema)
          .array()
          .describe('The connectivity information for the core device.'),
      }),
    )
    .output(UpdateConnectivityInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevices: t.procedure
    .input(
      type({
        coreDeviceThingName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
      }),
    )
    .output(ListClientDevicesAssociatedWithCoreDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2ComponentsArnVersions: t.procedure
    .input(
      type({
        arn: type('string').and(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+/),
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
      }),
    )
    .output(ListComponentVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2Components: t.procedure
    .input(
      type({
        'scope?': "'PRIVATE' | 'PUBLIC'",
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
      }),
    )
    .output(ListComponentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2CoreDevices: t.procedure
    .input(
      type({
        'thingGroupArn?': type('string').and(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/),
        'status?': "'HEALTHY' | 'UNHEALTHY'",
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
      }),
    )
    .output(ListCoreDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeployments: t.procedure
    .input(
      type({
        coreDeviceThingName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
      }),
    )
    .output(ListEffectiveDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponents: t.procedure
    .input(
      type({
        coreDeviceThingName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        'topologyFilter?': "'ALL' | 'ROOT'",
      }),
    )
    .output(ListInstalledComponentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGreengrassV2ResolveComponentCandidates: t.procedure
    .input(
      type({
        'platform?': type({
          'name?': type(NonEmptyStringSchema).and(
            type('unknown').describe(
              '<p>The friendly name of the platform. This name helps you identify the platform.</p> <p>If you omit this parameter, IoT Greengrass creates a friendly name from the <code>os</code> and <code>architecture</code> of the platform.</p>',
            ),
          ),
          'attributes?': type(PlatformAttributesMapSchema).and(
            type('unknown').describe(
              'A dictionary of attributes for the platform. The IoT Greengrass Core software defines the <code>os</code> and <code>architecture</code> by default. You can specify additional platform attributes for a core device when you deploy the Greengrass nucleus component. For more information, see the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html">Greengrass nucleus component</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
            ),
          ),
        }).describe('Contains information about a platform that a component supports.'),
        'componentCandidates?': type(ComponentCandidateSchema)
          .array()
          .describe('The list of components to resolve.'),
      }),
    )
    .output(ResolveComponentCandidatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
