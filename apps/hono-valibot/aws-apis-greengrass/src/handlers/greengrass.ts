import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ListOfConnectorSchema,
  StringSchema,
  ConnectorSchema,
  ListOfCoreSchema,
  CoreSchema,
  ListOfDeviceSchema,
  DeviceSchema,
  FunctionDefaultConfigSchema,
  ListOfFunctionSchema,
  FunctionDefaultExecutionConfigSchema,
  FunctionSchema,
  ListOfLoggerSchema,
  LoggerSchema,
  ListOfResourceSchema,
  ResourceSchema,
  ListOfSubscriptionSchema,
  SubscriptionSchema,
  ConnectivityInfoSchema,
  TelemetrySchema,
} from '../components'

export const greengrassHandler = new Hono()
  .get(
    '/greengrass/groups/:GroupId/role',
    sValidator('param', v.object({ GroupId: v.string() })),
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
    '/greengrass/groups/:GroupId/role',
    sValidator('param', v.object({ GroupId: v.string() })),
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
            'The ARN of the role you wish to associate with this group. The existence of the role is not validated.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/groups/:GroupId/role',
    sValidator('param', v.object({ GroupId: v.string() })),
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
          v.description('The ARN of the service role you wish to associate with your account.'),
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
  .get(
    '/greengrass/definition/connectors',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/definition/connectors',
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          InitialVersion: v.pipe(
            v.partial(
              v.object({
                Connectors: v.intersect([
                  ListOfConnectorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of references to connectors in this version, with their corresponding configuration settings.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Information about the connector definition version, which is a container for connectors.',
            ),
          ),
          Name: v.pipe(v.string(), v.description('The name of the connector definition.')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/connectors/:ConnectorDefinitionId/versions',
    sValidator('param', v.object({ ConnectorDefinitionId: v.string() })),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/definition/connectors/:ConnectorDefinitionId/versions',
    sValidator('param', v.object({ ConnectorDefinitionId: v.string() })),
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Connectors: v.pipe(
            v.array(ConnectorSchema),
            v.description(
              'A list of references to connectors in this version, with their corresponding configuration settings.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/cores',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/definition/cores',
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          InitialVersion: v.pipe(
            v.partial(
              v.object({
                Cores: v.intersect([
                  ListOfCoreSchema,
                  v.pipe(v.any(), v.description('A list of cores in the core definition version.')),
                ]),
              }),
            ),
            v.description('Information about a core definition version.'),
          ),
          Name: v.pipe(v.string(), v.description('The name of the core definition.')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/cores/:CoreDefinitionId/versions',
    sValidator('param', v.object({ CoreDefinitionId: v.string() })),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/definition/cores/:CoreDefinitionId/versions',
    sValidator('param', v.object({ CoreDefinitionId: v.string() })),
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Cores: v.pipe(
            v.array(CoreSchema),
            v.description('A list of cores in the core definition version.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/groups/:GroupId/deployments',
    sValidator('param', v.object({ GroupId: v.string() })),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/groups/:GroupId/deployments',
    sValidator('param', v.object({ GroupId: v.string() })),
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        DeploymentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the deployment if you wish to redeploy a previous deployment.',
            ),
          ),
        ),
        DeploymentType: v.pipe(
          v.picklist(['NewDeployment', 'Redeployment', 'ResetDeployment', 'ForceResetDeployment']),
          v.description(
            "The type of deployment. When used for ''CreateDeployment'', only ''NewDeployment'' and ''Redeployment'' are valid.",
          ),
        ),
        GroupVersionId: v.optional(
          v.pipe(v.string(), v.description('The ID of the group version to be deployed.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/devices',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/definition/devices',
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          InitialVersion: v.pipe(
            v.partial(
              v.object({
                Devices: v.intersect([
                  ListOfDeviceSchema,
                  v.pipe(v.any(), v.description('A list of devices in the definition version.')),
                ]),
              }),
            ),
            v.description('Information about a device definition version.'),
          ),
          Name: v.pipe(v.string(), v.description('The name of the device definition.')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/devices/:DeviceDefinitionId/versions',
    sValidator('param', v.object({ DeviceDefinitionId: v.string() })),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/definition/devices/:DeviceDefinitionId/versions',
    sValidator('param', v.object({ DeviceDefinitionId: v.string() })),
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Devices: v.pipe(
            v.array(DeviceSchema),
            v.description('A list of devices in the definition version.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/functions',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/definition/functions',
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          InitialVersion: v.pipe(
            v.partial(
              v.object({
                DefaultConfig: v.intersect([
                  FunctionDefaultConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The default configuration that applies to all Lambda functions in this function definition version. Individual Lambda functions can override these settings.',
                    ),
                  ),
                ]),
                Functions: v.intersect([
                  ListOfFunctionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of Lambda functions in this function definition version.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Information about a function definition version.'),
          ),
          Name: v.pipe(v.string(), v.description('The name of the function definition.')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/functions/:FunctionDefinitionId/versions',
    sValidator('param', v.object({ FunctionDefinitionId: v.string() })),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/definition/functions/:FunctionDefinitionId/versions',
    sValidator('param', v.object({ FunctionDefinitionId: v.string() })),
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          DefaultConfig: v.pipe(
            v.partial(v.object({ Execution: FunctionDefaultExecutionConfigSchema })),
            v.description(
              'The default configuration that applies to all Lambda functions in the group. Individual Lambda functions can override these settings.',
            ),
          ),
          Functions: v.pipe(
            v.array(FunctionSchema),
            v.description('A list of Lambda functions in this function definition version.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/groups',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/groups',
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        InitialVersion: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ConnectorDefinitionVersionArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the connector definition version for this group.'),
                  ),
                ]),
                CoreDefinitionVersionArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the core definition version for this group.'),
                  ),
                ]),
                DeviceDefinitionVersionArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the device definition version for this group.'),
                  ),
                ]),
                FunctionDefinitionVersionArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the function definition version for this group.'),
                  ),
                ]),
                LoggerDefinitionVersionArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the logger definition version for this group.'),
                  ),
                ]),
                ResourceDefinitionVersionArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the resource definition version for this group.'),
                  ),
                ]),
                SubscriptionDefinitionVersionArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the subscription definition version for this group.'),
                  ),
                ]),
              }),
            ),
            v.description('Information about a group version.'),
          ),
        ),
        Name: v.pipe(v.string(), v.description('The name of the group.')),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/groups/:GroupId/certificateauthorities',
    sValidator('param', v.object({ GroupId: v.string() })),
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
    '/greengrass/groups/:GroupId/certificateauthorities',
    sValidator('param', v.object({ GroupId: v.string() })),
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/groups/:GroupId/versions',
    sValidator('param', v.object({ GroupId: v.string() })),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/groups/:GroupId/versions',
    sValidator('param', v.object({ GroupId: v.string() })),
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          ConnectorDefinitionVersionArn: v.pipe(
            v.string(),
            v.description('The ARN of the connector definition version for this group.'),
          ),
          CoreDefinitionVersionArn: v.pipe(
            v.string(),
            v.description('The ARN of the core definition version for this group.'),
          ),
          DeviceDefinitionVersionArn: v.pipe(
            v.string(),
            v.description('The ARN of the device definition version for this group.'),
          ),
          FunctionDefinitionVersionArn: v.pipe(
            v.string(),
            v.description('The ARN of the function definition version for this group.'),
          ),
          LoggerDefinitionVersionArn: v.pipe(
            v.string(),
            v.description('The ARN of the logger definition version for this group.'),
          ),
          ResourceDefinitionVersionArn: v.pipe(
            v.string(),
            v.description('The ARN of the resource definition version for this group.'),
          ),
          SubscriptionDefinitionVersionArn: v.pipe(
            v.string(),
            v.description('The ARN of the subscription definition version for this group.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/loggers',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/definition/loggers',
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          InitialVersion: v.pipe(
            v.partial(
              v.object({
                Loggers: v.intersect([
                  ListOfLoggerSchema,
                  v.pipe(v.any(), v.description('A list of loggers.')),
                ]),
              }),
            ),
            v.description('Information about a logger definition version.'),
          ),
          Name: v.pipe(v.string(), v.description('The name of the logger definition.')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/loggers/:LoggerDefinitionId/versions',
    sValidator('param', v.object({ LoggerDefinitionId: v.string() })),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/definition/loggers/:LoggerDefinitionId/versions',
    sValidator('param', v.object({ LoggerDefinitionId: v.string() })),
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({ Loggers: v.pipe(v.array(LoggerSchema), v.description('A list of loggers.')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/resources',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/definition/resources',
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          InitialVersion: v.pipe(
            v.partial(
              v.object({
                Resources: v.intersect([
                  ListOfResourceSchema,
                  v.pipe(v.any(), v.description('A list of resources.')),
                ]),
              }),
            ),
            v.description('Information about a resource definition version.'),
          ),
          Name: v.pipe(v.string(), v.description('The name of the resource definition.')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/resources/:ResourceDefinitionId/versions',
    sValidator('param', v.object({ ResourceDefinitionId: v.string() })),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/definition/resources/:ResourceDefinitionId/versions',
    sValidator('param', v.object({ ResourceDefinitionId: v.string() })),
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Resources: v.pipe(v.array(ResourceSchema), v.description('A list of resources.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/greengrass/updates',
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        S3UrlSignerRole: v.pipe(
          v.string(),
          v.description(
            'The IAM Role that Greengrass will use to create pre-signed URLs pointing towards the update artifact.',
          ),
        ),
        SoftwareToUpdate: v.pipe(
          v.picklist(['core', 'ota_agent']),
          v.description('The piece of software on the Greengrass core that will be updated.'),
        ),
        UpdateAgentLogLevel: v.optional(
          v.pipe(
            v.picklist(['NONE', 'TRACE', 'DEBUG', 'VERBOSE', 'INFO', 'WARN', 'ERROR', 'FATAL']),
            v.description(
              'The minimum level of log statements that should be logged by the OTA Agent during an update.',
            ),
          ),
        ),
        UpdateTargets: v.pipe(
          v.array(StringSchema),
          v.description(
            'The ARNs of the targets (IoT things or IoT thing groups) that this update will be applied to.',
          ),
        ),
        UpdateTargetsArchitecture: v.pipe(
          v.picklist(['armv6l', 'armv7l', 'x86_64', 'aarch64']),
          v.description('The architecture of the cores which are the targets of an update.'),
        ),
        UpdateTargetsOperatingSystem: v.pipe(
          v.picklist(['ubuntu', 'raspbian', 'amazon_linux', 'openwrt']),
          v.description('The operating system of the cores which are the targets of an update.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/subscriptions',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/definition/subscriptions',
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          InitialVersion: v.pipe(
            v.partial(
              v.object({
                Subscriptions: v.intersect([
                  ListOfSubscriptionSchema,
                  v.pipe(v.any(), v.description('A list of subscriptions.')),
                ]),
              }),
            ),
            v.description('Information about a subscription definition version.'),
          ),
          Name: v.pipe(v.string(), v.description('The name of the subscription definition.')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId/versions',
    sValidator('param', v.object({ SubscriptionDefinitionId: v.string() })),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId/versions',
    sValidator('param', v.object({ SubscriptionDefinitionId: v.string() })),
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Subscriptions: v.pipe(
            v.array(SubscriptionSchema),
            v.description('A list of subscriptions.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/connectors/:ConnectorDefinitionId',
    sValidator('param', v.object({ ConnectorDefinitionId: v.string() })),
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
    '/greengrass/definition/connectors/:ConnectorDefinitionId',
    sValidator('param', v.object({ ConnectorDefinitionId: v.string() })),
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
        v.object({ Name: v.pipe(v.string(), v.description('The name of the definition.')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/definition/connectors/:ConnectorDefinitionId',
    sValidator('param', v.object({ ConnectorDefinitionId: v.string() })),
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
    '/greengrass/definition/cores/:CoreDefinitionId',
    sValidator('param', v.object({ CoreDefinitionId: v.string() })),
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
    '/greengrass/definition/cores/:CoreDefinitionId',
    sValidator('param', v.object({ CoreDefinitionId: v.string() })),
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
        v.object({ Name: v.pipe(v.string(), v.description('The name of the definition.')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/definition/cores/:CoreDefinitionId',
    sValidator('param', v.object({ CoreDefinitionId: v.string() })),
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
    '/greengrass/definition/devices/:DeviceDefinitionId',
    sValidator('param', v.object({ DeviceDefinitionId: v.string() })),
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
    '/greengrass/definition/devices/:DeviceDefinitionId',
    sValidator('param', v.object({ DeviceDefinitionId: v.string() })),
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
        v.object({ Name: v.pipe(v.string(), v.description('The name of the definition.')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/definition/devices/:DeviceDefinitionId',
    sValidator('param', v.object({ DeviceDefinitionId: v.string() })),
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
    '/greengrass/definition/functions/:FunctionDefinitionId',
    sValidator('param', v.object({ FunctionDefinitionId: v.string() })),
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
    '/greengrass/definition/functions/:FunctionDefinitionId',
    sValidator('param', v.object({ FunctionDefinitionId: v.string() })),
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
        v.object({ Name: v.pipe(v.string(), v.description('The name of the definition.')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/definition/functions/:FunctionDefinitionId',
    sValidator('param', v.object({ FunctionDefinitionId: v.string() })),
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
    '/greengrass/groups/:GroupId',
    sValidator('param', v.object({ GroupId: v.string() })),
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
    '/greengrass/groups/:GroupId',
    sValidator('param', v.object({ GroupId: v.string() })),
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
        v.object({ Name: v.pipe(v.string(), v.description('The name of the definition.')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/groups/:GroupId',
    sValidator('param', v.object({ GroupId: v.string() })),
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
    '/greengrass/definition/loggers/:LoggerDefinitionId',
    sValidator('param', v.object({ LoggerDefinitionId: v.string() })),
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
    '/greengrass/definition/loggers/:LoggerDefinitionId',
    sValidator('param', v.object({ LoggerDefinitionId: v.string() })),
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
        v.object({ Name: v.pipe(v.string(), v.description('The name of the definition.')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/definition/loggers/:LoggerDefinitionId',
    sValidator('param', v.object({ LoggerDefinitionId: v.string() })),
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
    '/greengrass/definition/resources/:ResourceDefinitionId',
    sValidator('param', v.object({ ResourceDefinitionId: v.string() })),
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
    '/greengrass/definition/resources/:ResourceDefinitionId',
    sValidator('param', v.object({ ResourceDefinitionId: v.string() })),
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
        v.object({ Name: v.pipe(v.string(), v.description('The name of the definition.')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/definition/resources/:ResourceDefinitionId',
    sValidator('param', v.object({ ResourceDefinitionId: v.string() })),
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
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId',
    sValidator('param', v.object({ SubscriptionDefinitionId: v.string() })),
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
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId',
    sValidator('param', v.object({ SubscriptionDefinitionId: v.string() })),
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
        v.object({ Name: v.pipe(v.string(), v.description('The name of the definition.')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId',
    sValidator('param', v.object({ SubscriptionDefinitionId: v.string() })),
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
    '/greengrass/bulk/deployments/:BulkDeploymentId/status',
    sValidator('param', v.object({ BulkDeploymentId: v.string() })),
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
    '/greengrass/things/:ThingName/connectivityInfo',
    sValidator('param', v.object({ ThingName: v.string() })),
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
    '/greengrass/things/:ThingName/connectivityInfo',
    sValidator('param', v.object({ ThingName: v.string() })),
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
          ConnectivityInfo: v.pipe(
            v.array(ConnectivityInfoSchema),
            v.description('A list of connectivity info.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/connectors/:ConnectorDefinitionId/versions/:ConnectorDefinitionVersionId',
    sValidator(
      'param',
      v.object({ ConnectorDefinitionId: v.string(), ConnectorDefinitionVersionId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ NextToken: v.string() }))),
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
    '/greengrass/definition/cores/:CoreDefinitionId/versions/:CoreDefinitionVersionId',
    sValidator(
      'param',
      v.object({ CoreDefinitionId: v.string(), CoreDefinitionVersionId: v.string() }),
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
    '/greengrass/groups/:GroupId/deployments/:DeploymentId/status',
    sValidator('param', v.object({ DeploymentId: v.string(), GroupId: v.string() })),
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
    '/greengrass/definition/devices/:DeviceDefinitionId/versions/:DeviceDefinitionVersionId',
    sValidator(
      'param',
      v.object({ DeviceDefinitionId: v.string(), DeviceDefinitionVersionId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ NextToken: v.string() }))),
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
    '/greengrass/definition/functions/:FunctionDefinitionId/versions/:FunctionDefinitionVersionId',
    sValidator(
      'param',
      v.object({ FunctionDefinitionId: v.string(), FunctionDefinitionVersionId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ NextToken: v.string() }))),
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
    '/greengrass/groups/:GroupId/certificateauthorities/:CertificateAuthorityId',
    sValidator('param', v.object({ CertificateAuthorityId: v.string(), GroupId: v.string() })),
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
    '/greengrass/groups/:GroupId/certificateauthorities/configuration/expiry',
    sValidator('param', v.object({ GroupId: v.string() })),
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
    '/greengrass/groups/:GroupId/certificateauthorities/configuration/expiry',
    sValidator('param', v.object({ GroupId: v.string() })),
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
          CertificateExpiryInMilliseconds: v.pipe(
            v.string(),
            v.description(
              'The amount of time remaining before the certificate expires, in milliseconds.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/groups/:GroupId/versions/:GroupVersionId',
    sValidator('param', v.object({ GroupId: v.string(), GroupVersionId: v.string() })),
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
    '/greengrass/definition/loggers/:LoggerDefinitionId/versions/:LoggerDefinitionVersionId',
    sValidator(
      'param',
      v.object({ LoggerDefinitionId: v.string(), LoggerDefinitionVersionId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ NextToken: v.string() }))),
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
    '/greengrass/definition/resources/:ResourceDefinitionId/versions/:ResourceDefinitionVersionId',
    sValidator(
      'param',
      v.object({ ResourceDefinitionId: v.string(), ResourceDefinitionVersionId: v.string() }),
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
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId/versions/:SubscriptionDefinitionVersionId',
    sValidator(
      'param',
      v.object({
        SubscriptionDefinitionId: v.string(),
        SubscriptionDefinitionVersionId: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ NextToken: v.string() }))),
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
    '/greengrass/things/:ThingName/runtimeconfig',
    sValidator('param', v.object({ ThingName: v.string() })),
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
    '/greengrass/things/:ThingName/runtimeconfig',
    sValidator('param', v.object({ ThingName: v.string() })),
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
          TelemetryConfiguration: v.pipe(
            v.partial(
              v.object({
                Telemetry: v.intersect([
                  TelemetrySchema,
                  v.pipe(v.any(), v.description('Configure telemetry to be on or off.')),
                ]),
              }),
            ),
            v.description('Configuration settings for running telemetry.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/bulk/deployments/:BulkDeploymentId/detailed-reports',
    sValidator('param', v.object({ BulkDeploymentId: v.string() })),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/bulk/deployments',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
    '/greengrass/bulk/deployments',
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ExecutionRoleArn: v.pipe(
          v.string(),
          v.description(
            "The ARN of the execution role to associate with the bulk deployment operation. This IAM role must allow the ''greengrass:CreateDeployment'' action for all group versions that are listed in the input file. This IAM role must have access to the S3 bucket containing the input file.",
          ),
        ),
        InputFileUri: v.pipe(
          v.string(),
          v.description(
            "The URI of the input file contained in the S3 bucket. The execution role must have ''getObject'' permissions on this bucket to access the input file. The input file is a JSON-serialized, line delimited file with UTF-8 encoding that provides a list of group and version IDs and the deployment type. This file must be less than 100 MB. Currently, AWS IoT Greengrass supports only ''NewDeployment'' deployment types.",
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/greengrass/groups/:GroupId/deployments/$reset',
    sValidator('param', v.object({ GroupId: v.string() })),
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
          'x-amzn-client-token': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Force: v.pipe(
            v.boolean(),
            v.description('If true, performs a best-effort only core reset.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/greengrass/bulk/deployments/:BulkDeploymentId/$stop',
    sValidator('param', v.object({ BulkDeploymentId: v.string() })),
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
