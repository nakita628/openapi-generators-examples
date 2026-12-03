import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/greengrass/servicerole',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        RoleArn: v.pipe(
          v.string(),
          v.description(
            'The Amazon Resource Name (ARN) of the service role to associate with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/servicerole',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/greengrass/v2/coreDevices/:coreDeviceThingName/associateClientDevices',
    sValidator(
      'param',
      v.object({
        coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          entries: v.pipe(
            v.pipe(
              v.array(AssociateClientDeviceWithCoreDeviceEntrySchema),
              v.minLength(1),
              v.maxLength(100),
            ),
            v.description('The list of client devices to associate.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/greengrass/v2/coreDevices/:coreDeviceThingName/disassociateClientDevices',
    sValidator(
      'param',
      v.object({
        coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          entries: v.pipe(
            v.pipe(
              v.array(DisassociateClientDeviceFromCoreDeviceEntrySchema),
              v.minLength(1),
              v.maxLength(100),
            ),
            v.description('The list of client devices to disassociate.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/greengrass/v2/deployments/:deploymentId/cancel',
    sValidator('param', v.object({ deploymentId: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/greengrass/v2/createComponentVersion',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          inlineRecipe: v.pipe(
            v.string(),
            v.description(
              "<p>The recipe to use to create the component. The recipe defines the component's metadata, parameters, dependencies, lifecycle, artifacts, and platform compatibility.</p> <p>You must specify either <code>inlineRecipe</code> or <code>lambdaFunction</code>.</p>",
            ),
          ),
          lambdaFunction: v.pipe(
            v.partial(
              v.object({
                lambdaArn: v.intersect([
                  NonEmptyStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function. The ARN must include the version of the function to import. You can\'t use version aliases like <code>$LATEST</code>.',
                    ),
                  ),
                ]),
                componentName: v.intersect([
                  ComponentNameStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The name of the component.</p> <p>Defaults to the name of the Lambda function.</p>',
                    ),
                  ),
                ]),
                componentVersion: v.intersect([
                  ComponentVersionStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The version of the component.</p> <p>Defaults to the version of the Lambda function as a semantic version. For example, if your function version is <code>3</code>, the component version becomes <code>3.0.0</code>.</p>',
                    ),
                  ),
                ]),
                componentPlatforms: v.intersect([
                  ComponentPlatformListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The platforms that the component version supports.'),
                  ),
                ]),
                componentDependencies: v.intersect([
                  ComponentDependencyMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The component versions on which this Lambda function component depends.',
                    ),
                  ),
                ]),
                componentLambdaParameters: v.intersect([
                  LambdaExecutionParametersSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The system and runtime parameters for the Lambda function as it runs on the Greengrass core device.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Contains information about an Lambda function to import to create a component.',
            ),
          ),
          tags: v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
            ),
          ),
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/deployments',
    sValidator(
      'query',
      v.partial(
        v.object({
          targetArn: v.pipe(
            v.string(),
            v.regex(/arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\/.+/),
          ),
          historyFilter: v.picklist(['ALL', 'LATEST_ONLY']),
          parentTargetArn: v.pipe(v.string(), v.regex(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/greengrass/v2/deployments',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        targetArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\/.+/)),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group. When creating a subdeployment, the targetARN can only be a thing group.',
          ),
        ),
        deploymentName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('The name of the deployment.'),
          ),
        ),
        components: v.optional(
          v.pipe(
            v.record(v.string(), ComponentDeploymentSpecificationSchema),
            v.description(
              "The components to deploy. This is a dictionary, where each key is the name of a component, and each key's value is the version and configuration to deploy for that component.",
            ),
          ),
        ),
        iotJobConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                jobExecutionsRolloutConfig: v.intersect([
                  IoTJobExecutionsRolloutConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The rollout configuration for the job. This configuration defines the rate at which the job rolls out to the fleet of target devices.',
                    ),
                  ),
                ]),
                abortConfig: v.intersect([
                  IoTJobAbortConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The stop configuration for the job. This configuration defines when and how to stop a job rollout.',
                    ),
                  ),
                ]),
                timeoutConfig: v.intersect([
                  IoTJobTimeoutConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The timeout configuration for the job. This configuration defines the amount of time each device has to complete the job.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about an IoT job configuration.'),
          ),
        ),
        deploymentPolicies: v.optional(
          v.pipe(
            v.partial(
              v.object({
                failureHandlingPolicy: v.intersect([
                  DeploymentFailureHandlingPolicySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The failure handling policy for the configuration deployment. This policy defines what to do if the deployment fails.</p> <p>Default: <code>ROLLBACK</code> </p>',
                    ),
                  ),
                ]),
                componentUpdatePolicy: v.intersect([
                  DeploymentComponentUpdatePolicySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The component update policy for the configuration deployment. This policy defines when it's safe to deploy the configuration to devices.",
                    ),
                  ),
                ]),
                configurationValidationPolicy: v.intersect([
                  DeploymentConfigurationValidationPolicySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The configuration validation policy for the configuration deployment. This policy defines how long each component has to validate its configure updates.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Contains information about policies that define how a deployment updates components and handles failure.',
            ),
          ),
        ),
        parentTargetArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)),
            v.description(
              'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
            ),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/components/:arn',
    sValidator(
      'param',
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ recipeOutputFormat: v.picklist(['JSON', 'YAML']) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/v2/components/:arn',
    sValidator(
      'param',
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/coreDevices/:coreDeviceThingName',
    sValidator(
      'param',
      v.object({
        coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/v2/coreDevices/:coreDeviceThingName',
    sValidator(
      'param',
      v.object({
        coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/deployments/:deploymentId',
    sValidator('param', v.object({ deploymentId: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/v2/deployments/:deploymentId',
    sValidator('param', v.object({ deploymentId: v.pipe(v.string(), v.minCodePoints(1)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/components/:arn/metadata',
    sValidator(
      'param',
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/components/:arn/artifacts/:artifactName',
    sValidator(
      'param',
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
        ),
        artifactName: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/things/:thingName/connectivityInfo',
    sValidator(
      'param',
      v.object({ thingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/greengrass/things/:thingName/connectivityInfo',
    sValidator(
      'param',
      v.object({ thingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ConnectivityInfo: v.pipe(
          v.array(ConnectivityInfoSchema),
          v.description('The connectivity information for the core device.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/coreDevices/:coreDeviceThingName/associatedClientDevices',
    sValidator(
      'param',
      v.object({
        coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/components/:arn/versions',
    sValidator(
      'param',
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+/),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/components',
    sValidator(
      'query',
      v.partial(
        v.object({
          scope: v.picklist(['PRIVATE', 'PUBLIC']),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/coreDevices',
    sValidator(
      'query',
      v.partial(
        v.object({
          thingGroupArn: v.pipe(v.string(), v.regex(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)),
          status: v.picklist(['HEALTHY', 'UNHEALTHY']),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/coreDevices/:coreDeviceThingName/effectiveDeployments',
    sValidator(
      'param',
      v.object({
        coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/v2/coreDevices/:coreDeviceThingName/installedComponents',
    sValidator(
      'param',
      v.object({
        coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
          topologyFilter: v.picklist(['ALL', 'ROOT']),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/greengrass/v2/resolveComponentCandidates',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          platform: v.pipe(
            v.partial(
              v.object({
                name: v.intersect([
                  NonEmptyStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The friendly name of the platform. This name helps you identify the platform.</p> <p>If you omit this parameter, IoT Greengrass creates a friendly name from the <code>os</code> and <code>architecture</code> of the platform.</p>',
                    ),
                  ),
                ]),
                attributes: v.intersect([
                  PlatformAttributesMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A dictionary of attributes for the platform. The IoT Greengrass Core software defines the <code>os</code> and <code>architecture</code> by default. You can specify additional platform attributes for a core device when you deploy the Greengrass nucleus component. For more information, see the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html">Greengrass nucleus component</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about a platform that a component supports.'),
          ),
          componentCandidates: v.pipe(
            v.array(ComponentCandidateSchema),
            v.description('The list of components to resolve.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
