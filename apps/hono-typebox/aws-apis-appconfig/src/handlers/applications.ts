import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagValueSchema, ValidatorSchema, MonitorSchema } from '../components'

export const applicationsHandler = new Hono()
  .get(
    '/applications',
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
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
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_token: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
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
    '/applications',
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
        Name: Type.String({
          minLength: 1,
          maxLength: 64,
          description: 'A name for the application.',
        }),
        Description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 1024,
            description: 'A description of the application.',
          }),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 50,
            description:
              'Metadata to assign to the application. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:ApplicationId/configurationprofiles',
    tbValidator('param', Type.Object({ ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }) })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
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
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_token: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
        type: Type.Optional(Type.String({ pattern: '^[a-zA-Z\\.]+' })),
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
    '/applications/:ApplicationId/configurationprofiles',
    tbValidator('param', Type.Object({ ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }) })),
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
        Name: Type.String({
          minLength: 1,
          maxLength: 128,
          description: 'A name for the configuration profile.',
        }),
        Description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 1024,
            description: 'A description of the configuration profile.',
          }),
        ),
        LocationUri: Type.String({
          minLength: 1,
          maxLength: 2048,
          description:
            '<p>A URI to locate the configuration. You can specify the following:</p> <ul> <li> <p>For the AppConfig hosted configuration store and for feature flags, specify <code>hosted</code>.</p> </li> <li> <p>For an Amazon Web Services Systems Manager Parameter Store parameter, specify either the parameter name in the format <code>ssm-parameter://&lt;parameter name&gt;</code> or the ARN.</p> </li> <li> <p>For an Secrets Manager secret, specify the URI in the following format: <code>secrets-manager</code>://&lt;secret name&gt;.</p> </li> <li> <p>For an Amazon S3 object, specify the URI in the following format: <code>s3://&lt;bucket&gt;/&lt;objectKey&gt; </code>. Here is an example: <code>s3://my-bucket/my-app/us-east-1/my-config.json</code> </p> </li> <li> <p>For an SSM document, specify either the document name in the format <code>ssm-document://&lt;document name&gt;</code> or the Amazon Resource Name (ARN).</p> </li> </ul>',
        }),
        RetrievalRoleArn: Type.Optional(
          Type.String({
            pattern:
              '^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\\d{12}:role[/].*)$',
            minLength: 20,
            maxLength: 2048,
            description:
              '<p>The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.</p> <important> <p>A retrieval role ARN is not required for configurations stored in the AppConfig hosted configuration store. It is required for all other sources that store your configuration. </p> </important>',
          }),
        ),
        Validators: Type.Optional(
          Type.Array(ValidatorSchema, {
            minItems: 0,
            maxItems: 2,
            description: 'A list of methods for validating the configuration.',
          }),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 50,
            description:
              'Metadata to assign to the configuration profile. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
          }),
        ),
        Type: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z\\.]+',
            description:
              '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:ApplicationId/environments',
    tbValidator('param', Type.Object({ ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }) })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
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
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_token: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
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
    '/applications/:ApplicationId/environments',
    tbValidator('param', Type.Object({ ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }) })),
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
        Name: Type.String({
          minLength: 1,
          maxLength: 64,
          description: 'A name for the environment.',
        }),
        Description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 1024,
            description: 'A description of the environment.',
          }),
        ),
        Monitors: Type.Optional(
          Type.Array(MonitorSchema, {
            minItems: 0,
            maxItems: 5,
            description: 'Amazon CloudWatch alarms to monitor during the deployment process.',
          }),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 50,
            description:
              'Metadata to assign to the environment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions#Content-Type',
    tbValidator(
      'param',
      Type.Object({
        ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        ConfigurationProfileId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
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
        description: Type.Optional(Type.String({ minLength: 0, maxLength: 1024 })),
        'content-type': Type.String({ minLength: 1, maxLength: 255 }),
        'latest-version-number': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        versionlabel: Type.Optional(
          Type.String({ pattern: '.*[^0-9].*', minLength: 1, maxLength: 64 }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Content: Type.String({
          description: 'The content of the configuration or the configuration data.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:ApplicationId',
    tbValidator('param', Type.Object({ ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }) })),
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
    '/applications/:ApplicationId',
    tbValidator('param', Type.Object({ ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }) })),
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
  .patch(
    '/applications/:ApplicationId',
    tbValidator('param', Type.Object({ ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }) })),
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
        Name: Type.Optional(
          Type.String({ minLength: 1, maxLength: 64, description: 'The name of the application.' }),
        ),
        Description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 1024,
            description: 'A description of the application.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId',
    tbValidator(
      'param',
      Type.Object({
        ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        ConfigurationProfileId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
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
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId',
    tbValidator(
      'param',
      Type.Object({
        ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        ConfigurationProfileId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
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
  .patch(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId',
    tbValidator(
      'param',
      Type.Object({
        ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        ConfigurationProfileId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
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
    tbValidator(
      'json',
      Type.Object({
        Name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 64,
            description: 'The name of the configuration profile.',
          }),
        ),
        Description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 1024,
            description: 'A description of the configuration profile.',
          }),
        ),
        RetrievalRoleArn: Type.Optional(
          Type.String({
            pattern:
              '^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\\d{12}:role[/].*)$',
            minLength: 20,
            maxLength: 2048,
            description:
              'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
          }),
        ),
        Validators: Type.Optional(
          Type.Array(ValidatorSchema, {
            minItems: 0,
            maxItems: 2,
            description: 'A list of methods for validating the configuration.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:ApplicationId/environments/:EnvironmentId',
    tbValidator(
      'param',
      Type.Object({
        ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        EnvironmentId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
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
    '/applications/:ApplicationId/environments/:EnvironmentId',
    tbValidator(
      'param',
      Type.Object({
        ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        EnvironmentId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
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
  .patch(
    '/applications/:ApplicationId/environments/:EnvironmentId',
    tbValidator(
      'param',
      Type.Object({
        ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        EnvironmentId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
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
    tbValidator(
      'json',
      Type.Object({
        Name: Type.Optional(
          Type.String({ minLength: 1, maxLength: 64, description: 'The name of the environment.' }),
        ),
        Description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 1024,
            description: 'A description of the environment.',
          }),
        ),
        Monitors: Type.Optional(
          Type.Array(MonitorSchema, {
            minItems: 0,
            maxItems: 5,
            description: 'Amazon CloudWatch alarms to monitor during the deployment process.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions/:VersionNumber',
    tbValidator(
      'param',
      Type.Object({
        ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        ConfigurationProfileId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        VersionNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions/:VersionNumber',
    tbValidator(
      'param',
      Type.Object({
        ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        ConfigurationProfileId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        VersionNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
    '/applications/:Application/environments/:Environment/configurations/:Configuration#client_id',
    tbValidator(
      'param',
      Type.Object({
        Application: Type.String({ minLength: 1, maxLength: 64 }),
        Environment: Type.String({ minLength: 1, maxLength: 64 }),
        Configuration: Type.String({ minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        client_id: Type.String({ minLength: 1, maxLength: 64 }),
        client_configuration_version: Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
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
    '/applications/:ApplicationId/environments/:EnvironmentId/deployments/:DeploymentNumber',
    tbValidator(
      'param',
      Type.Object({
        ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        EnvironmentId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        DeploymentNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
    '/applications/:ApplicationId/environments/:EnvironmentId/deployments/:DeploymentNumber',
    tbValidator(
      'param',
      Type.Object({
        ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        EnvironmentId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        DeploymentNumber: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
    '/applications/:ApplicationId/environments/:EnvironmentId/deployments',
    tbValidator(
      'param',
      Type.Object({
        ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        EnvironmentId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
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
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_token: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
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
    '/applications/:ApplicationId/environments/:EnvironmentId/deployments',
    tbValidator(
      'param',
      Type.Object({
        ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        EnvironmentId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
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
    tbValidator(
      'json',
      Type.Object({
        DeploymentStrategyId: Type.String({
          pattern: '(^[a-z0-9]{4,7}$|^AppConfig\\.[A-Za-z0-9]{9,40}$)',
          description: 'The deployment strategy ID.',
        }),
        ConfigurationProfileId: Type.String({
          pattern: '[a-z0-9]{4,7}',
          description: 'The configuration profile ID.',
        }),
        ConfigurationVersion: Type.String({
          minLength: 1,
          maxLength: 1024,
          description:
            'The configuration version to deploy. If deploying an AppConfig hosted configuration version, you can specify either the version number or version label.',
        }),
        Description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 1024,
            description: 'A description of the deployment.',
          }),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 50,
            description:
              'Metadata to assign to the deployment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
          }),
        ),
        KmsKeyIdentifier: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 2048,
            description:
              'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions',
    tbValidator(
      'param',
      Type.Object({
        ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        ConfigurationProfileId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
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
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_token: Type.Optional(Type.String({ minLength: 1, maxLength: 2048 })),
        version_label: Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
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
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/validators#configuration_version',
    tbValidator(
      'param',
      Type.Object({
        ApplicationId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
        ConfigurationProfileId: Type.String({ pattern: '[a-z0-9]{4,7}' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ configuration_version: Type.String({ minLength: 1, maxLength: 1024 }) }),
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
