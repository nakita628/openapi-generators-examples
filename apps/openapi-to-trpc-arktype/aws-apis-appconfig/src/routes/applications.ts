import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApplicationSchema,
  ApplicationsSchema,
  ConfigurationProfileSchema,
  ConfigurationProfilesSchema,
  ConfigurationSchema,
  DeploymentSchema,
  DeploymentsSchema,
  EnvironmentSchema,
  EnvironmentsSchema,
  HostedConfigurationVersionSchema,
  HostedConfigurationVersionsSchema,
  MonitorSchema,
  TagValueSchema,
  ValidatorSchema,
} from '../components'

const t = initTRPC.create()

export const applicationsRouter = t.router({
  getApplications: t.procedure
    .input(
      type({
        'max_results?': 'number.integer >= 1 & number.integer <= 50',
        'next_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplications: t.procedure
    .input(
      type({
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A name for the application.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description of the application.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata to assign to the application. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        ),
      }),
    )
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdConfigurationprofiles: t.procedure
    .input(
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        'max_results?': 'number.integer >= 1 & number.integer <= 50',
        'next_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'type?': type('string').and(/^[a-zA-Z\.]+/),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ConfigurationProfilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdConfigurationprofiles: t.procedure
    .input(
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('A name for the configuration profile.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description of the configuration profile.'),
        LocationUri: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            '<p>A URI to locate the configuration. You can specify the following:</p> <ul> <li> <p>For the AppConfig hosted configuration store and for feature flags, specify <code>hosted</code>.</p> </li> <li> <p>For an Amazon Web Services Systems Manager Parameter Store parameter, specify either the parameter name in the format <code>ssm-parameter://&lt;parameter name&gt;</code> or the ARN.</p> </li> <li> <p>For an Secrets Manager secret, specify the URI in the following format: <code>secrets-manager</code>://&lt;secret name&gt;.</p> </li> <li> <p>For an Amazon S3 object, specify the URI in the following format: <code>s3://&lt;bucket&gt;/&lt;objectKey&gt; </code>. Here is an example: <code>s3://my-bucket/my-app/us-east-1/my-config.json</code> </p> </li> <li> <p>For an SSM document, specify either the document name in the format <code>ssm-document://&lt;document name&gt;</code> or the Amazon Resource Name (ARN).</p> </li> </ul>',
          ),
        'RetrievalRoleArn?': type('string')
          .and(
            /^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            '<p>The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.</p> <important> <p>A retrieval role ARN is not required for configurations stored in the AppConfig hosted configuration store. It is required for all other sources that store your configuration. </p> </important>',
          ),
        'Validators?': type(type(ValidatorSchema).array())
          .and(type('0 <= unknown[] <= 2'))
          .describe('A list of methods for validating the configuration.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata to assign to the configuration profile. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        ),
        'Type?': type('string')
          .and(/^[a-zA-Z\.]+/)
          .describe(
            '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
          ),
      }),
    )
    .output(ConfigurationProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdEnvironments: t.procedure
    .input(
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        'max_results?': 'number.integer >= 1 & number.integer <= 50',
        'next_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(EnvironmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdEnvironments: t.procedure
    .input(
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A name for the environment.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description of the environment.'),
        'Monitors?': type(type(MonitorSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe('Amazon CloudWatch alarms to monitor during the deployment process.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata to assign to the environment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        ),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsContentType:
    t.procedure
      .input(
        type({
          ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
          ConfigurationProfileId: type('string').and(/[a-z0-9]{4,7}/),
          Content: type('string').describe(
            'The content of the configuration or the configuration data.',
          ),
        }),
      )
      .output(HostedConfigurationVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApplicationsApplicationId: t.procedure
    .input(type({ ApplicationId: type('string').and(/[a-z0-9]{4,7}/) }))
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationId: t.procedure
    .input(type({ ApplicationId: type('string').and(/[a-z0-9]{4,7}/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationId: t.procedure
    .input(
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the application.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description of the application.'),
      }),
    )
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdConfigurationprofilesConfigurationProfileId: t.procedure
    .input(
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        ConfigurationProfileId: type('string').and(/[a-z0-9]{4,7}/),
      }),
    )
    .output(ConfigurationProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileId: t.procedure
    .input(
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        ConfigurationProfileId: type('string').and(/[a-z0-9]{4,7}/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationIdConfigurationprofilesConfigurationProfileId: t.procedure
    .input(
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        ConfigurationProfileId: type('string').and(/[a-z0-9]{4,7}/),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the configuration profile.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description of the configuration profile.'),
        'RetrievalRoleArn?': type('string')
          .and(
            /^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
          ),
        'Validators?': type(type(ValidatorSchema).array())
          .and(type('0 <= unknown[] <= 2'))
          .describe('A list of methods for validating the configuration.'),
      }),
    )
    .output(ConfigurationProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdEnvironmentsEnvironmentId: t.procedure
    .input(
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        EnvironmentId: type('string').and(/[a-z0-9]{4,7}/),
      }),
    )
    .output(EnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdEnvironmentsEnvironmentId: t.procedure
    .input(
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        EnvironmentId: type('string').and(/[a-z0-9]{4,7}/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationIdEnvironmentsEnvironmentId: t.procedure
    .input(
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        EnvironmentId: type('string').and(/[a-z0-9]{4,7}/),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the environment.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description of the environment.'),
        'Monitors?': type(type(MonitorSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe('Amazon CloudWatch alarms to monitor during the deployment process.'),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumber:
    t.procedure
      .input(
        type({
          ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
          ConfigurationProfileId: type('string').and(/[a-z0-9]{4,7}/),
          VersionNumber: 'number.integer',
        }),
      )
      .output(HostedConfigurationVersionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumber:
    t.procedure
      .input(
        type({
          ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
          ConfigurationProfileId: type('string').and(/[a-z0-9]{4,7}/),
          VersionNumber: 'number.integer',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApplicationsApplicationEnvironmentsEnvironmentConfigurationsConfigurationClientId: t.procedure
    .input(
      type({
        Application: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        Environment: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        Configuration: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        client_id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'client_configuration_version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      }),
    )
    .output(ConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumber: t.procedure
    .input(
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        EnvironmentId: type('string').and(/[a-z0-9]{4,7}/),
        DeploymentNumber: 'number.integer',
      }),
    )
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumber: t.procedure
    .input(
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        EnvironmentId: type('string').and(/[a-z0-9]{4,7}/),
        DeploymentNumber: 'number.integer',
      }),
    )
    .output(DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdEnvironmentsEnvironmentIdDeployments: t.procedure
    .input(
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        EnvironmentId: type('string').and(/[a-z0-9]{4,7}/),
        'max_results?': 'number.integer >= 1 & number.integer <= 50',
        'next_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(DeploymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdEnvironmentsEnvironmentIdDeployments: t.procedure
    .input(
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        EnvironmentId: type('string').and(/[a-z0-9]{4,7}/),
        DeploymentStrategyId: type('string')
          .and(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/)
          .describe('The deployment strategy ID.'),
        ConfigurationProfileId: type('string')
          .and(/[a-z0-9]{4,7}/)
          .describe('The configuration profile ID.'),
        ConfigurationVersion: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The configuration version to deploy. If deploying an AppConfig hosted configuration version, you can specify either the version number or version label.',
          ),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description of the deployment.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata to assign to the deployment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        ),
        'KmsKeyIdentifier?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
          ),
      }),
    )
    .output(DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversions:
    t.procedure
      .input(
        type({
          ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
          ConfigurationProfileId: type('string').and(/[a-z0-9]{4,7}/),
          'max_results?': 'number.integer >= 1 & number.integer <= 50',
          'next_token?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            ),
          'version_label?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
          'MaxResults?': 'string',
          'NextToken?': 'string',
        }),
      )
      .output(HostedConfigurationVersionsSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdValidatorsConfigurationVersion:
    t.procedure
      .input(
        type({
          ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
          ConfigurationProfileId: type('string').and(/[a-z0-9]{4,7}/),
          configuration_version: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
