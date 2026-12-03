import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AssociateClientDeviceWithCoreDeviceEntrySchema,
  DisassociateClientDeviceFromCoreDeviceEntrySchema,
  NonEmptyStringSchema,
  ComponentNameStringSchema,
  ComponentVersionStringSchema,
  ComponentPlatformListSchema,
  ComponentDependencyMapSchema,
  LambdaExecutionParametersSchema,
  TagValueSchema,
  ComponentDeploymentSpecificationSchema,
  IoTJobExecutionsRolloutConfigSchema,
  IoTJobAbortConfigSchema,
  IoTJobTimeoutConfigSchema,
  DeploymentFailureHandlingPolicySchema,
  DeploymentComponentUpdatePolicySchema,
  DeploymentConfigurationValidationPolicySchema,
  PlatformAttributesMapSchema,
  ComponentCandidateSchema,
  ConnectivityInfoSchema,
} from '../components'

export const greengrassHandler = new Hono()
  .get(
    '/greengrass/servicerole',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/greengrass/servicerole',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        RoleArn: Type.String({
          description:
            'The Amazon Resource Name (ARN) of the service role to associate with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/servicerole',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/greengrass/v2/coreDevices/:coreDeviceThingName/associateClientDevices',
    tbValidator(
      'param',
      Type.Object({ coreDeviceThingName: Type.String({ minLength: 1, maxLength: 128 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        entries: Type.Optional(
          Type.Array(AssociateClientDeviceWithCoreDeviceEntrySchema, {
            minItems: 1,
            maxItems: 100,
            description: 'The list of client devices to associate.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/greengrass/v2/coreDevices/:coreDeviceThingName/disassociateClientDevices',
    tbValidator(
      'param',
      Type.Object({ coreDeviceThingName: Type.String({ minLength: 1, maxLength: 128 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        entries: Type.Optional(
          Type.Array(DisassociateClientDeviceFromCoreDeviceEntrySchema, {
            minItems: 1,
            maxItems: 100,
            description: 'The list of client devices to disassociate.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/greengrass/v2/deployments/:deploymentId/cancel',
    tbValidator('param', Type.Object({ deploymentId: Type.String({ minLength: 1 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/greengrass/v2/createComponentVersion',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        inlineRecipe: Type.Optional(
          Type.String({
            description:
              "<p>The recipe to use to create the component. The recipe defines the component's metadata, parameters, dependencies, lifecycle, artifacts, and platform compatibility.</p> <p>You must specify either <code>inlineRecipe</code> or <code>lambdaFunction</code>.</p>",
          }),
        ),
        lambdaFunction: Type.Optional(
          Type.Object(
            {
              lambdaArn: Type.Optional(
                Type.Intersect([
                  NonEmptyStringSchema,
                  Type.Any({
                    description:
                      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function. The ARN must include the version of the function to import. You can\'t use version aliases like <code>$LATEST</code>.',
                  }),
                ]),
              ),
              componentName: Type.Optional(
                Type.Intersect([
                  ComponentNameStringSchema,
                  Type.Any({
                    description:
                      '<p>The name of the component.</p> <p>Defaults to the name of the Lambda function.</p>',
                  }),
                ]),
              ),
              componentVersion: Type.Optional(
                Type.Intersect([
                  ComponentVersionStringSchema,
                  Type.Any({
                    description:
                      '<p>The version of the component.</p> <p>Defaults to the version of the Lambda function as a semantic version. For example, if your function version is <code>3</code>, the component version becomes <code>3.0.0</code>.</p>',
                  }),
                ]),
              ),
              componentPlatforms: Type.Optional(
                Type.Intersect([
                  ComponentPlatformListSchema,
                  Type.Any({ description: 'The platforms that the component version supports.' }),
                ]),
              ),
              componentDependencies: Type.Optional(
                Type.Intersect([
                  ComponentDependencyMapSchema,
                  Type.Any({
                    description:
                      'The component versions on which this Lambda function component depends.',
                  }),
                ]),
              ),
              componentLambdaParameters: Type.Optional(
                Type.Intersect([
                  LambdaExecutionParametersSchema,
                  Type.Any({
                    description:
                      'The system and runtime parameters for the Lambda function as it runs on the Greengrass core device.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Contains information about an Lambda function to import to create a component.',
            },
          ),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 200,
            description:
              'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
          }),
        ),
        clientToken: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-]+$',
            minLength: 1,
            maxLength: 64,
            description:
              'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/deployments',
    tbValidator(
      'query',
      Type.Object({
        targetArn: Type.Optional(
          Type.String({ pattern: 'arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)/.+' }),
        ),
        historyFilter: Type.Optional(
          Type.Union([Type.Literal('ALL'), Type.Literal('LATEST_ONLY')]),
        ),
        parentTargetArn: Type.Optional(
          Type.String({ pattern: 'arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup/.+' }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/greengrass/v2/deployments',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        targetArn: Type.String({
          pattern: 'arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)/.+',
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group. When creating a subdeployment, the targetARN can only be a thing group.',
        }),
        deploymentName: Type.Optional(
          Type.String({ minLength: 1, maxLength: 256, description: 'The name of the deployment.' }),
        ),
        components: Type.Optional(
          Type.Record(Type.String(), ComponentDeploymentSpecificationSchema, {
            description:
              "The components to deploy. This is a dictionary, where each key is the name of a component, and each key's value is the version and configuration to deploy for that component.",
          }),
        ),
        iotJobConfiguration: Type.Optional(
          Type.Object(
            {
              jobExecutionsRolloutConfig: Type.Optional(
                Type.Intersect([
                  IoTJobExecutionsRolloutConfigSchema,
                  Type.Any({
                    description:
                      'The rollout configuration for the job. This configuration defines the rate at which the job rolls out to the fleet of target devices.',
                  }),
                ]),
              ),
              abortConfig: Type.Optional(
                Type.Intersect([
                  IoTJobAbortConfigSchema,
                  Type.Any({
                    description:
                      'The stop configuration for the job. This configuration defines when and how to stop a job rollout.',
                  }),
                ]),
              ),
              timeoutConfig: Type.Optional(
                Type.Intersect([
                  IoTJobTimeoutConfigSchema,
                  Type.Any({
                    description:
                      'The timeout configuration for the job. This configuration defines the amount of time each device has to complete the job.',
                  }),
                ]),
              ),
            },
            { description: 'Contains information about an IoT job configuration.' },
          ),
        ),
        deploymentPolicies: Type.Optional(
          Type.Object(
            {
              failureHandlingPolicy: Type.Optional(
                Type.Intersect([
                  DeploymentFailureHandlingPolicySchema,
                  Type.Any({
                    description:
                      '<p>The failure handling policy for the configuration deployment. This policy defines what to do if the deployment fails.</p> <p>Default: <code>ROLLBACK</code> </p>',
                  }),
                ]),
              ),
              componentUpdatePolicy: Type.Optional(
                Type.Intersect([
                  DeploymentComponentUpdatePolicySchema,
                  Type.Any({
                    description:
                      "The component update policy for the configuration deployment. This policy defines when it's safe to deploy the configuration to devices.",
                  }),
                ]),
              ),
              configurationValidationPolicy: Type.Optional(
                Type.Intersect([
                  DeploymentConfigurationValidationPolicySchema,
                  Type.Any({
                    description:
                      'The configuration validation policy for the configuration deployment. This policy defines how long each component has to validate its configure updates.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Contains information about policies that define how a deployment updates components and handles failure.',
            },
          ),
        ),
        parentTargetArn: Type.Optional(
          Type.String({
            pattern: 'arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup/.+',
            description:
              'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
          }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 200,
            description:
              'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
          }),
        ),
        clientToken: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-]+$',
            minLength: 1,
            maxLength: 64,
            description:
              'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/components/:arn',
    tbValidator(
      'param',
      Type.Object({
        arn: Type.String({
          pattern: 'arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        recipeOutputFormat: Type.Optional(Type.Union([Type.Literal('JSON'), Type.Literal('YAML')])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/v2/components/:arn',
    tbValidator(
      'param',
      Type.Object({
        arn: Type.String({
          pattern: 'arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/coreDevices/:coreDeviceThingName',
    tbValidator(
      'param',
      Type.Object({ coreDeviceThingName: Type.String({ minLength: 1, maxLength: 128 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/v2/coreDevices/:coreDeviceThingName',
    tbValidator(
      'param',
      Type.Object({ coreDeviceThingName: Type.String({ minLength: 1, maxLength: 128 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/deployments/:deploymentId',
    tbValidator('param', Type.Object({ deploymentId: Type.String({ minLength: 1 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/v2/deployments/:deploymentId',
    tbValidator('param', Type.Object({ deploymentId: Type.String({ minLength: 1 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/components/:arn/metadata',
    tbValidator(
      'param',
      Type.Object({
        arn: Type.String({
          pattern: 'arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/components/:arn/artifacts/:artifactName',
    tbValidator(
      'param',
      Type.Object({
        arn: Type.String({
          pattern: 'arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+',
        }),
        artifactName: Type.String({ minLength: 1 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/things/:thingName/connectivityInfo',
    tbValidator('param', Type.Object({ thingName: Type.String({ minLength: 1, maxLength: 128 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/greengrass/things/:thingName/connectivityInfo',
    tbValidator('param', Type.Object({ thingName: Type.String({ minLength: 1, maxLength: 128 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ConnectivityInfo: Type.Array(ConnectivityInfoSchema, {
          description: 'The connectivity information for the core device.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/coreDevices/:coreDeviceThingName/associatedClientDevices',
    tbValidator(
      'param',
      Type.Object({ coreDeviceThingName: Type.String({ minLength: 1, maxLength: 128 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/components/:arn/versions',
    tbValidator(
      'param',
      Type.Object({
        arn: Type.String({ pattern: 'arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/components',
    tbValidator(
      'query',
      Type.Object({
        scope: Type.Optional(Type.Union([Type.Literal('PRIVATE'), Type.Literal('PUBLIC')])),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/coreDevices',
    tbValidator(
      'query',
      Type.Object({
        thingGroupArn: Type.Optional(
          Type.String({ pattern: 'arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup/.+' }),
        ),
        status: Type.Optional(Type.Union([Type.Literal('HEALTHY'), Type.Literal('UNHEALTHY')])),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/coreDevices/:coreDeviceThingName/effectiveDeployments',
    tbValidator(
      'param',
      Type.Object({ coreDeviceThingName: Type.String({ minLength: 1, maxLength: 128 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/coreDevices/:coreDeviceThingName/installedComponents',
    tbValidator(
      'param',
      Type.Object({ coreDeviceThingName: Type.String({ minLength: 1, maxLength: 128 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        topologyFilter: Type.Optional(Type.Union([Type.Literal('ALL'), Type.Literal('ROOT')])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/greengrass/v2/resolveComponentCandidates',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        platform: Type.Optional(
          Type.Object(
            {
              name: Type.Optional(
                Type.Intersect([
                  NonEmptyStringSchema,
                  Type.Any({
                    description:
                      '<p>The friendly name of the platform. This name helps you identify the platform.</p> <p>If you omit this parameter, IoT Greengrass creates a friendly name from the <code>os</code> and <code>architecture</code> of the platform.</p>',
                  }),
                ]),
              ),
              attributes: Type.Optional(
                Type.Intersect([
                  PlatformAttributesMapSchema,
                  Type.Any({
                    description:
                      'A dictionary of attributes for the platform. The IoT Greengrass Core software defines the <code>os</code> and <code>architecture</code> by default. You can specify additional platform attributes for a core device when you deploy the Greengrass nucleus component. For more information, see the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html">Greengrass nucleus component</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
                  }),
                ]),
              ),
            },
            { description: 'Contains information about a platform that a component supports.' },
          ),
        ),
        componentCandidates: Type.Optional(
          Type.Array(ComponentCandidateSchema, {
            description: 'The list of components to resolve.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
