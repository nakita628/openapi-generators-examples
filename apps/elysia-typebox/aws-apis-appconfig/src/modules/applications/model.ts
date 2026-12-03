import { t, type UnwrapSchema } from 'elysia'
import { MonitorSchema, TagValueSchema, ValidatorSchema } from '../../components/schemas'

export const ApplicationsModel = {
  ListApplicationsQuery: t.Object({
    max_results: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    next_token: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListApplicationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateApplicationBody: t.Object({
    Name: t.String({ minLength: 1, maxLength: 64, description: 'A name for the application.' }),
    Description: t.Optional(
      t.String({ minLength: 0, maxLength: 1024, description: 'A description of the application.' }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'Metadata to assign to the application. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
      }),
    ),
  }),
  ListConfigurationProfilesParams: t.Object({
    ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
  }),
  ListConfigurationProfilesQuery: t.Object({
    max_results: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    next_token: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    type: t.Optional(t.String({ pattern: '^[a-zA-Z\\.]+' })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListConfigurationProfilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConfigurationProfileParams: t.Object({
    ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
  }),
  CreateConfigurationProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConfigurationProfileBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 128,
      description: 'A name for the configuration profile.',
    }),
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1024,
        description: 'A description of the configuration profile.',
      }),
    ),
    LocationUri: t.String({
      minLength: 1,
      maxLength: 2048,
      description:
        '<p>A URI to locate the configuration. You can specify the following:</p> <ul> <li> <p>For the AppConfig hosted configuration store and for feature flags, specify <code>hosted</code>.</p> </li> <li> <p>For an Amazon Web Services Systems Manager Parameter Store parameter, specify either the parameter name in the format <code>ssm-parameter://&lt;parameter name&gt;</code> or the ARN.</p> </li> <li> <p>For an Secrets Manager secret, specify the URI in the following format: <code>secrets-manager</code>://&lt;secret name&gt;.</p> </li> <li> <p>For an Amazon S3 object, specify the URI in the following format: <code>s3://&lt;bucket&gt;/&lt;objectKey&gt; </code>. Here is an example: <code>s3://my-bucket/my-app/us-east-1/my-config.json</code> </p> </li> <li> <p>For an SSM document, specify either the document name in the format <code>ssm-document://&lt;document name&gt;</code> or the Amazon Resource Name (ARN).</p> </li> </ul>',
    }),
    RetrievalRoleArn: t.Optional(
      t.String({
        pattern:
          '^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\\d{12}:role[/].*)$',
        minLength: 20,
        maxLength: 2048,
        description:
          '<p>The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.</p> <important> <p>A retrieval role ARN is not required for configurations stored in the AppConfig hosted configuration store. It is required for all other sources that store your configuration. </p> </important>',
      }),
    ),
    Validators: t.Optional(
      t.Array(ValidatorSchema, {
        minItems: 0,
        maxItems: 2,
        description: 'A list of methods for validating the configuration.',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'Metadata to assign to the configuration profile. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
      }),
    ),
    Type: t.Optional(
      t.String({
        pattern: '^[a-zA-Z\\.]+',
        description:
          '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
      }),
    ),
  }),
  ListEnvironmentsParams: t.Object({ ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }) }),
  ListEnvironmentsQuery: t.Object({
    max_results: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    next_token: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListEnvironmentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateEnvironmentParams: t.Object({ ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }) }),
  CreateEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateEnvironmentBody: t.Object({
    Name: t.String({ minLength: 1, maxLength: 64, description: 'A name for the environment.' }),
    Description: t.Optional(
      t.String({ minLength: 0, maxLength: 1024, description: 'A description of the environment.' }),
    ),
    Monitors: t.Optional(
      t.Array(MonitorSchema, {
        minItems: 0,
        maxItems: 5,
        description: 'Amazon CloudWatch alarms to monitor during the deployment process.',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'Metadata to assign to the environment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
      }),
    ),
  }),
  CreateHostedConfigurationVersionParams: t.Object({
    ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    ConfigurationProfileId: t.String({ pattern: '[a-z0-9]{4,7}' }),
  }),
  CreateHostedConfigurationVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    description: t.Optional(t.String({ minLength: 0, maxLength: 1024 })),
    'content-type': t.String({ minLength: 1, maxLength: 255 }),
    'latest-version-number': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    versionlabel: t.Optional(t.String({ pattern: '.*[^0-9].*', minLength: 1, maxLength: 64 })),
  }),
  CreateHostedConfigurationVersionBody: t.Object({
    Content: t.String({
      description: 'The content of the configuration or the configuration data.',
    }),
  }),
  GetApplicationParams: t.Object({ ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }) }),
  GetApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteApplicationParams: t.Object({ ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }) }),
  DeleteApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateApplicationParams: t.Object({ ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }) }),
  UpdateApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateApplicationBody: t.Object({
    Name: t.Optional(
      t.String({ minLength: 1, maxLength: 64, description: 'The name of the application.' }),
    ),
    Description: t.Optional(
      t.String({ minLength: 0, maxLength: 1024, description: 'A description of the application.' }),
    ),
  }),
  GetConfigurationProfileParams: t.Object({
    ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    ConfigurationProfileId: t.String({ pattern: '[a-z0-9]{4,7}' }),
  }),
  GetConfigurationProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteConfigurationProfileParams: t.Object({
    ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    ConfigurationProfileId: t.String({ pattern: '[a-z0-9]{4,7}' }),
  }),
  DeleteConfigurationProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConfigurationProfileParams: t.Object({
    ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    ConfigurationProfileId: t.String({ pattern: '[a-z0-9]{4,7}' }),
  }),
  UpdateConfigurationProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConfigurationProfileBody: t.Object({
    Name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        description: 'The name of the configuration profile.',
      }),
    ),
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1024,
        description: 'A description of the configuration profile.',
      }),
    ),
    RetrievalRoleArn: t.Optional(
      t.String({
        pattern:
          '^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\\d{12}:role[/].*)$',
        minLength: 20,
        maxLength: 2048,
        description:
          'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
      }),
    ),
    Validators: t.Optional(
      t.Array(ValidatorSchema, {
        minItems: 0,
        maxItems: 2,
        description: 'A list of methods for validating the configuration.',
      }),
    ),
  }),
  GetEnvironmentParams: t.Object({
    ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    EnvironmentId: t.String({ pattern: '[a-z0-9]{4,7}' }),
  }),
  GetEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteEnvironmentParams: t.Object({
    ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    EnvironmentId: t.String({ pattern: '[a-z0-9]{4,7}' }),
  }),
  DeleteEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEnvironmentParams: t.Object({
    ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    EnvironmentId: t.String({ pattern: '[a-z0-9]{4,7}' }),
  }),
  UpdateEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEnvironmentBody: t.Object({
    Name: t.Optional(
      t.String({ minLength: 1, maxLength: 64, description: 'The name of the environment.' }),
    ),
    Description: t.Optional(
      t.String({ minLength: 0, maxLength: 1024, description: 'A description of the environment.' }),
    ),
    Monitors: t.Optional(
      t.Array(MonitorSchema, {
        minItems: 0,
        maxItems: 5,
        description: 'Amazon CloudWatch alarms to monitor during the deployment process.',
      }),
    ),
  }),
  GetHostedConfigurationVersionParams: t.Object({
    ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    ConfigurationProfileId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    VersionNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetHostedConfigurationVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteHostedConfigurationVersionParams: t.Object({
    ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    ConfigurationProfileId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    VersionNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  DeleteHostedConfigurationVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDeploymentParams: t.Object({
    ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    EnvironmentId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    DeploymentNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StopDeploymentParams: t.Object({
    ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    EnvironmentId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    DeploymentNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  StopDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDeploymentsParams: t.Object({
    ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    EnvironmentId: t.String({ pattern: '[a-z0-9]{4,7}' }),
  }),
  ListDeploymentsQuery: t.Object({
    max_results: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    next_token: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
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
  StartDeploymentParams: t.Object({
    ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    EnvironmentId: t.String({ pattern: '[a-z0-9]{4,7}' }),
  }),
  StartDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartDeploymentBody: t.Object({
    DeploymentStrategyId: t.String({
      pattern: '(^[a-z0-9]{4,7}$|^AppConfig\\.[A-Za-z0-9]{9,40}$)',
      description: 'The deployment strategy ID.',
    }),
    ConfigurationProfileId: t.String({
      pattern: '[a-z0-9]{4,7}',
      description: 'The configuration profile ID.',
    }),
    ConfigurationVersion: t.String({
      minLength: 1,
      maxLength: 1024,
      description:
        'The configuration version to deploy. If deploying an AppConfig hosted configuration version, you can specify either the version number or version label.',
    }),
    Description: t.Optional(
      t.String({ minLength: 0, maxLength: 1024, description: 'A description of the deployment.' }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'Metadata to assign to the deployment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
      }),
    ),
    KmsKeyIdentifier: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2048,
        description:
          'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
      }),
    ),
  }),
  ListHostedConfigurationVersionsParams: t.Object({
    ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    ConfigurationProfileId: t.String({ pattern: '[a-z0-9]{4,7}' }),
  }),
  ListHostedConfigurationVersionsQuery: t.Object({
    max_results: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    next_token: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    version_label: t.Optional(t.String({ minLength: 1, maxLength: 64 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListHostedConfigurationVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ValidateConfigurationParams: t.Object({
    ApplicationId: t.String({ pattern: '[a-z0-9]{4,7}' }),
    ConfigurationProfileId: t.String({ pattern: '[a-z0-9]{4,7}' }),
  }),
  ValidateConfigurationQuery: t.Object({
    configuration_version: t.String({ minLength: 1, maxLength: 1024 }),
  }),
  ValidateConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ApplicationsModel = {
  [k in keyof typeof ApplicationsModel]: UnwrapSchema<(typeof ApplicationsModel)[k]>
}
