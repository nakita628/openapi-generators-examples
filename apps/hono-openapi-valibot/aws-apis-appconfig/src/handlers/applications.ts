import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApplicationSchema,
  TagValueSchema,
  BadRequestExceptionSchema,
  InternalServerExceptionSchema,
  ConfigurationProfileSchema,
  ValidatorSchema,
  ResourceNotFoundExceptionSchema,
  EnvironmentSchema,
  MonitorSchema,
  ConflictExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  HostedConfigurationVersionSchema,
  PayloadTooLargeExceptionSchema,
  ConfigurationSchema,
  DeploymentSchema,
  ApplicationsSchema,
  ConfigurationProfilesSchema,
  DeploymentsSchema,
  EnvironmentsSchema,
  HostedConfigurationVersionsSchema,
} from '../components'

export const applicationsHandler = new Hono()
  .get(
    '/applications',
    describeRoute({
      operationId: 'ListApplications',
      description: 'Lists all applications in your Amazon Web Services account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ApplicationsSchema) } },
        },
        '480': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          next_token: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    validator(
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
    '/applications',
    describeRoute({
      operationId: 'CreateApplication',
      description:
        'Creates an application. In AppConfig, an application is simply an organizational construct like a folder. This organizational construct has a relationship with some unit of executable code. For example, you could create an application called MyMobileApp to organize and manage configuration data for a mobile application installed by your users.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ApplicationSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('A name for the application.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('A description of the application.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Metadata to assign to the application. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:ApplicationId/configurationprofiles',
    describeRoute({
      operationId: 'ListConfigurationProfiles',
      description: 'Lists the configuration profiles for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ConfigurationProfilesSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) })),
    validator(
      'query',
      v.partial(
        v.object({
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          next_token: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          type: v.pipe(v.string(), v.regex(/^[a-zA-Z\.]+/)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    validator(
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
    '/applications/:ApplicationId/configurationprofiles',
    describeRoute({
      operationId: 'CreateConfigurationProfile',
      description:
        '<p>Creates a configuration profile, which is information that enables AppConfig to access the configuration source. Valid configuration sources include the following:</p> <ul> <li> <p>Configuration data in YAML, JSON, and other formats stored in the AppConfig hosted configuration store</p> </li> <li> <p>Configuration data stored as objects in an Amazon Simple Storage Service (Amazon S3) bucket</p> </li> <li> <p>Pipelines stored in CodePipeline</p> </li> <li> <p>Secrets stored in Secrets Manager</p> </li> <li> <p>Standard and secure string parameters stored in Amazon Web Services Systems Manager Parameter Store</p> </li> <li> <p>Configuration data in SSM documents stored in the Systems Manager document store</p> </li> </ul> <p>A configuration profile includes the following information:</p> <ul> <li> <p>The URI location of the configuration data.</p> </li> <li> <p>The Identity and Access Management (IAM) role that provides access to the configuration data.</p> </li> <li> <p>A validator for the configuration data. Available validators include either a JSON Schema or an Amazon Web Services Lambda function.</p> </li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-configuration-and-profile.html">Create a Configuration and a Configuration Profile</a> in the <i>AppConfig User Guide</i>.</p>',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ConfigurationProfileSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) })),
    validator(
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
    validator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('A name for the configuration profile.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('A description of the configuration profile.'),
          ),
        ),
        LocationUri: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            '<p>A URI to locate the configuration. You can specify the following:</p> <ul> <li> <p>For the AppConfig hosted configuration store and for feature flags, specify <code>hosted</code>.</p> </li> <li> <p>For an Amazon Web Services Systems Manager Parameter Store parameter, specify either the parameter name in the format <code>ssm-parameter://&lt;parameter name&gt;</code> or the ARN.</p> </li> <li> <p>For an Secrets Manager secret, specify the URI in the following format: <code>secrets-manager</code>://&lt;secret name&gt;.</p> </li> <li> <p>For an Amazon S3 object, specify the URI in the following format: <code>s3://&lt;bucket&gt;/&lt;objectKey&gt; </code>. Here is an example: <code>s3://my-bucket/my-app/us-east-1/my-config.json</code> </p> </li> <li> <p>For an SSM document, specify either the document name in the format <code>ssm-document://&lt;document name&gt;</code> or the Amazon Resource Name (ARN).</p> </li> </ul>',
          ),
        ),
        RetrievalRoleArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/,
              ),
              v.minCodePoints(20),
              v.maxCodePoints(2048),
            ),
            v.description(
              '<p>The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.</p> <important> <p>A retrieval role ARN is not required for configurations stored in the AppConfig hosted configuration store. It is required for all other sources that store your configuration. </p> </important>',
            ),
          ),
        ),
        Validators: v.optional(
          v.pipe(
            v.pipe(v.array(ValidatorSchema), v.minLength(0), v.maxLength(2)),
            v.description('A list of methods for validating the configuration.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Metadata to assign to the configuration profile. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
            ),
          ),
        ),
        Type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z\.]+/)),
            v.description(
              '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:ApplicationId/environments',
    describeRoute({
      operationId: 'ListEnvironments',
      description: 'Lists the environments for an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(EnvironmentsSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) })),
    validator(
      'query',
      v.partial(
        v.object({
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          next_token: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    validator(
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
    '/applications/:ApplicationId/environments',
    describeRoute({
      operationId: 'CreateEnvironment',
      description:
        'Creates an environment. For each application, you define one or more environments. An environment is a deployment group of AppConfig targets, such as applications in a <code>Beta</code> or <code>Production</code> environment. You can also define environments for application subcomponents such as the <code>Web</code>, <code>Mobile</code> and <code>Back-end</code> components for your application. You can configure Amazon CloudWatch alarms for each environment. The system monitors alarms during a configuration deployment. If an alarm is triggered, the system rolls back the configuration.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(EnvironmentSchema) } },
        },
        '480': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) })),
    validator(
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
    validator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('A name for the environment.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('A description of the environment.'),
          ),
        ),
        Monitors: v.optional(
          v.pipe(
            v.pipe(v.array(MonitorSchema), v.minLength(0), v.maxLength(5)),
            v.description('Amazon CloudWatch alarms to monitor during the deployment process.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Metadata to assign to the environment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions#Content-Type',
    describeRoute({
      operationId: 'CreateHostedConfigurationVersion',
      description: 'Creates a new configuration in the AppConfig hosted configuration store.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(HostedConfigurationVersionSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
        'content-type': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        'latest-version-number': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        versionlabel: v.optional(
          v.pipe(v.string(), v.regex(/.*[^0-9].*/), v.minCodePoints(1), v.maxCodePoints(64)),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        Content: v.pipe(
          v.string(),
          v.description('The content of the configuration or the configuration data.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:ApplicationId',
    describeRoute({
      operationId: 'GetApplication',
      description: 'Retrieves information about an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ApplicationSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) })),
    validator(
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
    '/applications/:ApplicationId',
    describeRoute({
      operationId: 'DeleteApplication',
      description:
        'Deletes an application. Deleting an application does not delete a configuration from a host.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) })),
    validator(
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
  .patch(
    '/applications/:ApplicationId',
    describeRoute({
      operationId: 'UpdateApplication',
      description: 'Updates an application.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ApplicationSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) })),
    validator(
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
    validator(
      'json',
      v.partial(
        v.object({
          Name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('The name of the application.'),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('A description of the application.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId',
    describeRoute({
      operationId: 'GetConfigurationProfile',
      description: 'Retrieves information about a configuration profile.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ConfigurationProfileSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    ),
    validator(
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
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId',
    describeRoute({
      operationId: 'DeleteConfigurationProfile',
      description:
        'Deletes a configuration profile. Deleting a configuration profile does not delete a configuration from a host.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    ),
    validator(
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
  .patch(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId',
    describeRoute({
      operationId: 'UpdateConfigurationProfile',
      description: 'Updates a configuration profile.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ConfigurationProfileSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    ),
    validator(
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
    validator(
      'json',
      v.partial(
        v.object({
          Name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('The name of the configuration profile.'),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('A description of the configuration profile.'),
          ),
          RetrievalRoleArn: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/,
              ),
              v.minCodePoints(20),
              v.maxCodePoints(2048),
            ),
            v.description(
              'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
            ),
          ),
          Validators: v.pipe(
            v.pipe(v.array(ValidatorSchema), v.minLength(0), v.maxLength(2)),
            v.description('A list of methods for validating the configuration.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:ApplicationId/environments/:EnvironmentId',
    describeRoute({
      operationId: 'GetEnvironment',
      description:
        'Retrieves information about an environment. An environment is a deployment group of AppConfig applications, such as applications in a <code>Production</code> environment or in an <code>EU_Region</code> environment. Each configuration deployment targets an environment. You can enable one or more Amazon CloudWatch alarms for an environment. If an alarm is triggered during a deployment, AppConfig roles back the configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(EnvironmentSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    ),
    validator(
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
    '/applications/:ApplicationId/environments/:EnvironmentId',
    describeRoute({
      operationId: 'DeleteEnvironment',
      description:
        'Deletes an environment. Deleting an environment does not delete a configuration from a host.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    ),
    validator(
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
  .patch(
    '/applications/:ApplicationId/environments/:EnvironmentId',
    describeRoute({
      operationId: 'UpdateEnvironment',
      description: 'Updates an environment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(EnvironmentSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    ),
    validator(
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
    validator(
      'json',
      v.partial(
        v.object({
          Name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('The name of the environment.'),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('A description of the environment.'),
          ),
          Monitors: v.pipe(
            v.pipe(v.array(MonitorSchema), v.minLength(0), v.maxLength(5)),
            v.description('Amazon CloudWatch alarms to monitor during the deployment process.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions/:VersionNumber',
    describeRoute({
      operationId: 'GetHostedConfigurationVersion',
      description: 'Retrieves information about a specific configuration version.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(HostedConfigurationVersionSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        VersionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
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
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions/:VersionNumber',
    describeRoute({
      operationId: 'DeleteHostedConfigurationVersion',
      description:
        'Deletes a version of a configuration from the AppConfig hosted configuration store.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        VersionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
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
    '/applications/:Application/environments/:Environment/configurations/:Configuration#client_id',
    describeRoute({
      deprecated: true,
      operationId: 'GetConfiguration',
      description:
        '<p>(Deprecated) Retrieves the latest deployed configuration.</p> <important> <p>Note the following important information.</p> <ul> <li> <p>This API action is deprecated. Calls to receive configuration data should use the <a href="https://docs.aws.amazon.com/appconfig/2019-10-09/APIReference/API_appconfigdata_StartConfigurationSession.html">StartConfigurationSession</a> and <a href="https://docs.aws.amazon.com/appconfig/2019-10-09/APIReference/API_appconfigdata_GetLatestConfiguration.html">GetLatestConfiguration</a> APIs instead. </p> </li> <li> <p> <code>GetConfiguration</code> is a priced call. For more information, see <a href="https://aws.amazon.com/systems-manager/pricing/">Pricing</a>.</p> </li> </ul> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ConfigurationSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        Application: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        Environment: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        Configuration: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      }),
    ),
    validator(
      'query',
      v.object({
        client_id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        client_configuration_version: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        ),
      }),
    ),
    validator(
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
    '/applications/:ApplicationId/environments/:EnvironmentId/deployments/:DeploymentNumber',
    describeRoute({
      operationId: 'GetDeployment',
      description: 'Retrieves information about a configuration deployment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeploymentSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        DeploymentNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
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
    '/applications/:ApplicationId/environments/:EnvironmentId/deployments/:DeploymentNumber',
    describeRoute({
      operationId: 'StopDeployment',
      description:
        'Stops a deployment. This API action works only on deployments that have a status of <code>DEPLOYING</code>. This action moves the deployment to a status of <code>ROLLED_BACK</code>.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeploymentSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        DeploymentNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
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
    '/applications/:ApplicationId/environments/:EnvironmentId/deployments',
    describeRoute({
      operationId: 'ListDeployments',
      description:
        'Lists the deployments for an environment in descending deployment number order.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeploymentsSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          next_token: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    validator(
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
    '/applications/:ApplicationId/environments/:EnvironmentId/deployments',
    describeRoute({
      operationId: 'StartDeployment',
      description: 'Starts a deployment.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeploymentSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    ),
    validator(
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
    validator(
      'json',
      v.object({
        DeploymentStrategyId: v.pipe(
          v.pipe(v.string(), v.regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/)),
          v.description('The deployment strategy ID.'),
        ),
        ConfigurationProfileId: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          v.description('The configuration profile ID.'),
        ),
        ConfigurationVersion: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            'The configuration version to deploy. If deploying an AppConfig hosted configuration version, you can specify either the version number or version label.',
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('A description of the deployment.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Metadata to assign to the deployment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
            ),
          ),
        ),
        KmsKeyIdentifier: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description(
              'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions',
    describeRoute({
      operationId: 'ListHostedConfigurationVersions',
      description:
        'Lists configurations stored in the AppConfig hosted configuration store by version.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(HostedConfigurationVersionsSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          next_token: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          version_label: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    validator(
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
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/validators#configuration_version',
    describeRoute({
      operationId: 'ValidateConfiguration',
      description: 'Uses the validators in a configuration profile to validate a configuration.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    ),
    validator(
      'query',
      v.object({
        configuration_version: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      }),
    ),
    validator(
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
