import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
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
    '/greengrass/groups/:GroupId/role',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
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
            'The ARN of the role you wish to associate with this group. The existence of the role is not validated.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/groups/:GroupId/role',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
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
          description: 'The ARN of the service role you wish to associate with your account.',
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
  .get(
    '/greengrass/definition/connectors',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/definition/connectors',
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InitialVersion: Type.Optional(
          Type.Object(
            {
              Connectors: Type.Optional(
                Type.Intersect([
                  ListOfConnectorSchema,
                  Type.Any({
                    description:
                      'A list of references to connectors in this version, with their corresponding configuration settings.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Information about the connector definition version, which is a container for connectors.',
            },
          ),
        ),
        Name: Type.Optional(Type.String({ description: 'The name of the connector definition.' })),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'The key-value pair for the resource tag.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/connectors/:ConnectorDefinitionId/versions',
    tbValidator('param', Type.Object({ ConnectorDefinitionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/definition/connectors/:ConnectorDefinitionId/versions',
    tbValidator('param', Type.Object({ ConnectorDefinitionId: Type.String() })),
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Connectors: Type.Optional(
          Type.Array(ConnectorSchema, {
            description:
              'A list of references to connectors in this version, with their corresponding configuration settings.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/cores',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/definition/cores',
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InitialVersion: Type.Optional(
          Type.Object(
            {
              Cores: Type.Optional(
                Type.Intersect([
                  ListOfCoreSchema,
                  Type.Any({ description: 'A list of cores in the core definition version.' }),
                ]),
              ),
            },
            { description: 'Information about a core definition version.' },
          ),
        ),
        Name: Type.Optional(Type.String({ description: 'The name of the core definition.' })),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'The key-value pair for the resource tag.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/cores/:CoreDefinitionId/versions',
    tbValidator('param', Type.Object({ CoreDefinitionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/definition/cores/:CoreDefinitionId/versions',
    tbValidator('param', Type.Object({ CoreDefinitionId: Type.String() })),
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Cores: Type.Optional(
          Type.Array(CoreSchema, {
            description: 'A list of cores in the core definition version.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/groups/:GroupId/deployments',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/groups/:GroupId/deployments',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        DeploymentId: Type.Optional(
          Type.String({
            description: 'The ID of the deployment if you wish to redeploy a previous deployment.',
          }),
        ),
        DeploymentType: Type.Union(
          [
            Type.Literal('NewDeployment'),
            Type.Literal('Redeployment'),
            Type.Literal('ResetDeployment'),
            Type.Literal('ForceResetDeployment'),
          ],
          {
            description:
              "The type of deployment. When used for ''CreateDeployment'', only ''NewDeployment'' and ''Redeployment'' are valid.",
          },
        ),
        GroupVersionId: Type.Optional(
          Type.String({ description: 'The ID of the group version to be deployed.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/devices',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/definition/devices',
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InitialVersion: Type.Optional(
          Type.Object(
            {
              Devices: Type.Optional(
                Type.Intersect([
                  ListOfDeviceSchema,
                  Type.Any({ description: 'A list of devices in the definition version.' }),
                ]),
              ),
            },
            { description: 'Information about a device definition version.' },
          ),
        ),
        Name: Type.Optional(Type.String({ description: 'The name of the device definition.' })),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'The key-value pair for the resource tag.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/devices/:DeviceDefinitionId/versions',
    tbValidator('param', Type.Object({ DeviceDefinitionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/definition/devices/:DeviceDefinitionId/versions',
    tbValidator('param', Type.Object({ DeviceDefinitionId: Type.String() })),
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Devices: Type.Optional(
          Type.Array(DeviceSchema, { description: 'A list of devices in the definition version.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/functions',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/definition/functions',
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InitialVersion: Type.Optional(
          Type.Object(
            {
              DefaultConfig: Type.Optional(
                Type.Intersect([
                  FunctionDefaultConfigSchema,
                  Type.Any({
                    description:
                      'The default configuration that applies to all Lambda functions in this function definition version. Individual Lambda functions can override these settings.',
                  }),
                ]),
              ),
              Functions: Type.Optional(
                Type.Intersect([
                  ListOfFunctionSchema,
                  Type.Any({
                    description: 'A list of Lambda functions in this function definition version.',
                  }),
                ]),
              ),
            },
            { description: 'Information about a function definition version.' },
          ),
        ),
        Name: Type.Optional(Type.String({ description: 'The name of the function definition.' })),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'The key-value pair for the resource tag.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/functions/:FunctionDefinitionId/versions',
    tbValidator('param', Type.Object({ FunctionDefinitionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/definition/functions/:FunctionDefinitionId/versions',
    tbValidator('param', Type.Object({ FunctionDefinitionId: Type.String() })),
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        DefaultConfig: Type.Optional(
          Type.Object(
            { Execution: Type.Optional(FunctionDefaultExecutionConfigSchema) },
            {
              description:
                'The default configuration that applies to all Lambda functions in the group. Individual Lambda functions can override these settings.',
            },
          ),
        ),
        Functions: Type.Optional(
          Type.Array(FunctionSchema, {
            description: 'A list of Lambda functions in this function definition version.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/groups',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/groups',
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InitialVersion: Type.Optional(
          Type.Object(
            {
              ConnectorDefinitionVersionArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description: 'The ARN of the connector definition version for this group.',
                  }),
                ]),
              ),
              CoreDefinitionVersionArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description: 'The ARN of the core definition version for this group.',
                  }),
                ]),
              ),
              DeviceDefinitionVersionArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description: 'The ARN of the device definition version for this group.',
                  }),
                ]),
              ),
              FunctionDefinitionVersionArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description: 'The ARN of the function definition version for this group.',
                  }),
                ]),
              ),
              LoggerDefinitionVersionArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description: 'The ARN of the logger definition version for this group.',
                  }),
                ]),
              ),
              ResourceDefinitionVersionArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description: 'The ARN of the resource definition version for this group.',
                  }),
                ]),
              ),
              SubscriptionDefinitionVersionArn: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description: 'The ARN of the subscription definition version for this group.',
                  }),
                ]),
              ),
            },
            { description: 'Information about a group version.' },
          ),
        ),
        Name: Type.String({ description: 'The name of the group.' }),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'The key-value pair for the resource tag.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/groups/:GroupId/certificateauthorities',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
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
    '/greengrass/groups/:GroupId/certificateauthorities',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/groups/:GroupId/versions',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/groups/:GroupId/versions',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ConnectorDefinitionVersionArn: Type.Optional(
          Type.String({
            description: 'The ARN of the connector definition version for this group.',
          }),
        ),
        CoreDefinitionVersionArn: Type.Optional(
          Type.String({ description: 'The ARN of the core definition version for this group.' }),
        ),
        DeviceDefinitionVersionArn: Type.Optional(
          Type.String({ description: 'The ARN of the device definition version for this group.' }),
        ),
        FunctionDefinitionVersionArn: Type.Optional(
          Type.String({
            description: 'The ARN of the function definition version for this group.',
          }),
        ),
        LoggerDefinitionVersionArn: Type.Optional(
          Type.String({ description: 'The ARN of the logger definition version for this group.' }),
        ),
        ResourceDefinitionVersionArn: Type.Optional(
          Type.String({
            description: 'The ARN of the resource definition version for this group.',
          }),
        ),
        SubscriptionDefinitionVersionArn: Type.Optional(
          Type.String({
            description: 'The ARN of the subscription definition version for this group.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/loggers',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/definition/loggers',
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InitialVersion: Type.Optional(
          Type.Object(
            {
              Loggers: Type.Optional(
                Type.Intersect([
                  ListOfLoggerSchema,
                  Type.Any({ description: 'A list of loggers.' }),
                ]),
              ),
            },
            { description: 'Information about a logger definition version.' },
          ),
        ),
        Name: Type.Optional(Type.String({ description: 'The name of the logger definition.' })),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'The key-value pair for the resource tag.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/loggers/:LoggerDefinitionId/versions',
    tbValidator('param', Type.Object({ LoggerDefinitionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/definition/loggers/:LoggerDefinitionId/versions',
    tbValidator('param', Type.Object({ LoggerDefinitionId: Type.String() })),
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Loggers: Type.Optional(Type.Array(LoggerSchema, { description: 'A list of loggers.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/resources',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/definition/resources',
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InitialVersion: Type.Optional(
          Type.Object(
            {
              Resources: Type.Optional(
                Type.Intersect([
                  ListOfResourceSchema,
                  Type.Any({ description: 'A list of resources.' }),
                ]),
              ),
            },
            { description: 'Information about a resource definition version.' },
          ),
        ),
        Name: Type.Optional(Type.String({ description: 'The name of the resource definition.' })),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'The key-value pair for the resource tag.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/resources/:ResourceDefinitionId/versions',
    tbValidator('param', Type.Object({ ResourceDefinitionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/definition/resources/:ResourceDefinitionId/versions',
    tbValidator('param', Type.Object({ ResourceDefinitionId: Type.String() })),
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Resources: Type.Optional(
          Type.Array(ResourceSchema, { description: 'A list of resources.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/greengrass/updates',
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        S3UrlSignerRole: Type.String({
          description:
            'The IAM Role that Greengrass will use to create pre-signed URLs pointing towards the update artifact.',
        }),
        SoftwareToUpdate: Type.Union([Type.Literal('core'), Type.Literal('ota_agent')], {
          description: 'The piece of software on the Greengrass core that will be updated.',
        }),
        UpdateAgentLogLevel: Type.Optional(
          Type.Union(
            [
              Type.Literal('NONE'),
              Type.Literal('TRACE'),
              Type.Literal('DEBUG'),
              Type.Literal('VERBOSE'),
              Type.Literal('INFO'),
              Type.Literal('WARN'),
              Type.Literal('ERROR'),
              Type.Literal('FATAL'),
            ],
            {
              description:
                'The minimum level of log statements that should be logged by the OTA Agent during an update.',
            },
          ),
        ),
        UpdateTargets: Type.Array(StringSchema, {
          description:
            'The ARNs of the targets (IoT things or IoT thing groups) that this update will be applied to.',
        }),
        UpdateTargetsArchitecture: Type.Union(
          [
            Type.Literal('armv6l'),
            Type.Literal('armv7l'),
            Type.Literal('x86_64'),
            Type.Literal('aarch64'),
          ],
          { description: 'The architecture of the cores which are the targets of an update.' },
        ),
        UpdateTargetsOperatingSystem: Type.Union(
          [
            Type.Literal('ubuntu'),
            Type.Literal('raspbian'),
            Type.Literal('amazon_linux'),
            Type.Literal('openwrt'),
          ],
          { description: 'The operating system of the cores which are the targets of an update.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/subscriptions',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/definition/subscriptions',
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InitialVersion: Type.Optional(
          Type.Object(
            {
              Subscriptions: Type.Optional(
                Type.Intersect([
                  ListOfSubscriptionSchema,
                  Type.Any({ description: 'A list of subscriptions.' }),
                ]),
              ),
            },
            { description: 'Information about a subscription definition version.' },
          ),
        ),
        Name: Type.Optional(
          Type.String({ description: 'The name of the subscription definition.' }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'The key-value pair for the resource tag.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId/versions',
    tbValidator('param', Type.Object({ SubscriptionDefinitionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId/versions',
    tbValidator('param', Type.Object({ SubscriptionDefinitionId: Type.String() })),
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Subscriptions: Type.Optional(
          Type.Array(SubscriptionSchema, { description: 'A list of subscriptions.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/connectors/:ConnectorDefinitionId',
    tbValidator('param', Type.Object({ ConnectorDefinitionId: Type.String() })),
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
    '/greengrass/definition/connectors/:ConnectorDefinitionId',
    tbValidator('param', Type.Object({ ConnectorDefinitionId: Type.String() })),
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
        Name: Type.Optional(Type.String({ description: 'The name of the definition.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/definition/connectors/:ConnectorDefinitionId',
    tbValidator('param', Type.Object({ ConnectorDefinitionId: Type.String() })),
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
    '/greengrass/definition/cores/:CoreDefinitionId',
    tbValidator('param', Type.Object({ CoreDefinitionId: Type.String() })),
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
    '/greengrass/definition/cores/:CoreDefinitionId',
    tbValidator('param', Type.Object({ CoreDefinitionId: Type.String() })),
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
        Name: Type.Optional(Type.String({ description: 'The name of the definition.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/definition/cores/:CoreDefinitionId',
    tbValidator('param', Type.Object({ CoreDefinitionId: Type.String() })),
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
    '/greengrass/definition/devices/:DeviceDefinitionId',
    tbValidator('param', Type.Object({ DeviceDefinitionId: Type.String() })),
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
    '/greengrass/definition/devices/:DeviceDefinitionId',
    tbValidator('param', Type.Object({ DeviceDefinitionId: Type.String() })),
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
        Name: Type.Optional(Type.String({ description: 'The name of the definition.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/definition/devices/:DeviceDefinitionId',
    tbValidator('param', Type.Object({ DeviceDefinitionId: Type.String() })),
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
    '/greengrass/definition/functions/:FunctionDefinitionId',
    tbValidator('param', Type.Object({ FunctionDefinitionId: Type.String() })),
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
    '/greengrass/definition/functions/:FunctionDefinitionId',
    tbValidator('param', Type.Object({ FunctionDefinitionId: Type.String() })),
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
        Name: Type.Optional(Type.String({ description: 'The name of the definition.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/definition/functions/:FunctionDefinitionId',
    tbValidator('param', Type.Object({ FunctionDefinitionId: Type.String() })),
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
    '/greengrass/groups/:GroupId',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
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
    '/greengrass/groups/:GroupId',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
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
        Name: Type.Optional(Type.String({ description: 'The name of the definition.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/groups/:GroupId',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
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
    '/greengrass/definition/loggers/:LoggerDefinitionId',
    tbValidator('param', Type.Object({ LoggerDefinitionId: Type.String() })),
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
    '/greengrass/definition/loggers/:LoggerDefinitionId',
    tbValidator('param', Type.Object({ LoggerDefinitionId: Type.String() })),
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
        Name: Type.Optional(Type.String({ description: 'The name of the definition.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/definition/loggers/:LoggerDefinitionId',
    tbValidator('param', Type.Object({ LoggerDefinitionId: Type.String() })),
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
    '/greengrass/definition/resources/:ResourceDefinitionId',
    tbValidator('param', Type.Object({ ResourceDefinitionId: Type.String() })),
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
    '/greengrass/definition/resources/:ResourceDefinitionId',
    tbValidator('param', Type.Object({ ResourceDefinitionId: Type.String() })),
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
        Name: Type.Optional(Type.String({ description: 'The name of the definition.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/definition/resources/:ResourceDefinitionId',
    tbValidator('param', Type.Object({ ResourceDefinitionId: Type.String() })),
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
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId',
    tbValidator('param', Type.Object({ SubscriptionDefinitionId: Type.String() })),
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
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId',
    tbValidator('param', Type.Object({ SubscriptionDefinitionId: Type.String() })),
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
        Name: Type.Optional(Type.String({ description: 'The name of the definition.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId',
    tbValidator('param', Type.Object({ SubscriptionDefinitionId: Type.String() })),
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
    '/greengrass/bulk/deployments/:BulkDeploymentId/status',
    tbValidator('param', Type.Object({ BulkDeploymentId: Type.String() })),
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
    '/greengrass/things/:ThingName/connectivityInfo',
    tbValidator('param', Type.Object({ ThingName: Type.String() })),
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
    '/greengrass/things/:ThingName/connectivityInfo',
    tbValidator('param', Type.Object({ ThingName: Type.String() })),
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
        ConnectivityInfo: Type.Optional(
          Type.Array(ConnectivityInfoSchema, { description: 'A list of connectivity info.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/definition/connectors/:ConnectorDefinitionId/versions/:ConnectorDefinitionVersionId',
    tbValidator(
      'param',
      Type.Object({
        ConnectorDefinitionId: Type.String(),
        ConnectorDefinitionVersionId: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ NextToken: Type.Optional(Type.String()) })),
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
    '/greengrass/definition/cores/:CoreDefinitionId/versions/:CoreDefinitionVersionId',
    tbValidator(
      'param',
      Type.Object({ CoreDefinitionId: Type.String(), CoreDefinitionVersionId: Type.String() }),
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
    '/greengrass/groups/:GroupId/deployments/:DeploymentId/status',
    tbValidator('param', Type.Object({ DeploymentId: Type.String(), GroupId: Type.String() })),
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
    '/greengrass/definition/devices/:DeviceDefinitionId/versions/:DeviceDefinitionVersionId',
    tbValidator(
      'param',
      Type.Object({ DeviceDefinitionId: Type.String(), DeviceDefinitionVersionId: Type.String() }),
    ),
    tbValidator('query', Type.Object({ NextToken: Type.Optional(Type.String()) })),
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
    '/greengrass/definition/functions/:FunctionDefinitionId/versions/:FunctionDefinitionVersionId',
    tbValidator(
      'param',
      Type.Object({
        FunctionDefinitionId: Type.String(),
        FunctionDefinitionVersionId: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ NextToken: Type.Optional(Type.String()) })),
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
    '/greengrass/groups/:GroupId/certificateauthorities/:CertificateAuthorityId',
    tbValidator(
      'param',
      Type.Object({ CertificateAuthorityId: Type.String(), GroupId: Type.String() }),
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
    '/greengrass/groups/:GroupId/certificateauthorities/configuration/expiry',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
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
    '/greengrass/groups/:GroupId/certificateauthorities/configuration/expiry',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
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
        CertificateExpiryInMilliseconds: Type.Optional(
          Type.String({
            description:
              'The amount of time remaining before the certificate expires, in milliseconds.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/groups/:GroupId/versions/:GroupVersionId',
    tbValidator('param', Type.Object({ GroupId: Type.String(), GroupVersionId: Type.String() })),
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
    '/greengrass/definition/loggers/:LoggerDefinitionId/versions/:LoggerDefinitionVersionId',
    tbValidator(
      'param',
      Type.Object({ LoggerDefinitionId: Type.String(), LoggerDefinitionVersionId: Type.String() }),
    ),
    tbValidator('query', Type.Object({ NextToken: Type.Optional(Type.String()) })),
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
    '/greengrass/definition/resources/:ResourceDefinitionId/versions/:ResourceDefinitionVersionId',
    tbValidator(
      'param',
      Type.Object({
        ResourceDefinitionId: Type.String(),
        ResourceDefinitionVersionId: Type.String(),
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
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId/versions/:SubscriptionDefinitionVersionId',
    tbValidator(
      'param',
      Type.Object({
        SubscriptionDefinitionId: Type.String(),
        SubscriptionDefinitionVersionId: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ NextToken: Type.Optional(Type.String()) })),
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
    '/greengrass/things/:ThingName/runtimeconfig',
    tbValidator('param', Type.Object({ ThingName: Type.String() })),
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
    '/greengrass/things/:ThingName/runtimeconfig',
    tbValidator('param', Type.Object({ ThingName: Type.String() })),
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
        TelemetryConfiguration: Type.Optional(
          Type.Object(
            {
              Telemetry: Type.Optional(
                Type.Intersect([
                  TelemetrySchema,
                  Type.Any({ description: 'Configure telemetry to be on or off.' }),
                ]),
              ),
            },
            { description: 'Configuration settings for running telemetry.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/greengrass/bulk/deployments/:BulkDeploymentId/detailed-reports',
    tbValidator('param', Type.Object({ BulkDeploymentId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/bulk/deployments',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/greengrass/bulk/deployments',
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ExecutionRoleArn: Type.String({
          description:
            "The ARN of the execution role to associate with the bulk deployment operation. This IAM role must allow the ''greengrass:CreateDeployment'' action for all group versions that are listed in the input file. This IAM role must have access to the S3 bucket containing the input file.",
        }),
        InputFileUri: Type.String({
          description:
            "The URI of the input file contained in the S3 bucket. The execution role must have ''getObject'' permissions on this bucket to access the input file. The input file is a JSON-serialized, line delimited file with UTF-8 encoding that provides a list of group and version IDs and the deployment type. This file must be less than 100 MB. Currently, AWS IoT Greengrass supports only ''NewDeployment'' deployment types.",
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'The key-value pair for the resource tag.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/greengrass/groups/:GroupId/deployments/$reset',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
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
        'x-amzn-client-token': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Force: Type.Optional(
          Type.Boolean({ description: 'If true, performs a best-effort only core reset.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/greengrass/bulk/deployments/:BulkDeploymentId/$stop',
    tbValidator('param', Type.Object({ BulkDeploymentId: Type.String() })),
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
