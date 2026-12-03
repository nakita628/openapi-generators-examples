import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  StringSchema,
  BlobSchema,
  CodeHandlerSchema,
  MaxOneYearInSecondsSchema,
  MaxFifteenMinutesInSecondsSchema,
  MaxSize3008Schema,
  NullableBooleanSchema,
  EnvironmentVariablesMapSchema,
  SubnetIdsSchema,
  SecurityGroupIdsSchema,
  TagValueSchema,
  S3EncryptionConfigSchema,
  BaseScreenshotsSchema,
} from '../components'

export const canaryHandler = new Hono()
  .post(
    '/canary',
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
          pattern: '^[0-9a-z_\\-]+$',
          minLength: 1,
          maxLength: 21,
          description:
            '<p>The name for this canary. Be sure to give it a descriptive name that distinguishes it from other canaries in your account.</p> <p>Do not include secrets or proprietary information in your canary names. The canary name makes up part of the canary ARN, and the ARN is included in outbound calls over the internet. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/servicelens_canaries_security.html">Security Considerations for Synthetics Canaries</a>.</p>',
        }),
        Code: Type.Object(
          {
            S3Bucket: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    'If your canary script is located in S3, specify the bucket name here. Do not include <code>s3://</code> as the start of the bucket name.',
                }),
              ]),
            ),
            S3Key: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    'The S3 key of your script. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingObjects.html">Working with Amazon S3 Objects</a>.',
                }),
              ]),
            ),
            S3Version: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({ description: 'The S3 version ID of your script.' }),
              ]),
            ),
            ZipFile: Type.Optional(
              Type.Intersect([
                BlobSchema,
                Type.Any({
                  description:
                    '<p>If you input your canary script directly into the canary instead of referring to an S3 location, the value of this parameter is the base64-encoded contents of the .zip file that contains the script. It must be smaller than 225 Kb.</p> <p>For large canary scripts, we recommend that you use an S3 location instead of inputting it directly with this parameter.</p>',
                }),
              ]),
            ),
            Handler: Type.Optional(
              Type.Intersect([
                CodeHandlerSchema,
                Type.Any({
                  description:
                    'The entry point to use for the source code when running the canary. For canaries that use the <code>syn-python-selenium-1.0</code> runtime or a <code>syn-nodejs.puppeteer</code> runtime earlier than <code>syn-nodejs.puppeteer-3.4</code>, the handler must be specified as <code> <i>fileName</i>.handler</code>. For <code>syn-python-selenium-1.1</code>, <code>syn-nodejs.puppeteer-3.4</code>, and later runtimes, the handler can be specified as <code> <i>fileName</i>.<i>functionName</i> </code>, or you can specify a folder where canary scripts reside as <code> <i>folder</i>/<i>fileName</i>.<i>functionName</i> </code>.',
                }),
              ]),
            ),
          },
          {
            description:
              'Use this structure to input your script code for the canary. This structure contains the Lambda handler with the location where the canary should start running the script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. If the script was passed into the canary directly, the script code is contained in the value of <code>Zipfile</code>. ',
          },
        ),
        ArtifactS3Location: Type.String({
          minLength: 1,
          maxLength: 1024,
          description:
            "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
        }),
        ExecutionRoleArn: Type.String({
          pattern: 'arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
          minLength: 1,
          maxLength: 2048,
          description:
            '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:PutLogEvents</code> </p> </li> </ul>',
        }),
        Schedule: Type.Object(
          {
            Expression: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    '<p>A <code>rate</code> expression or a <code>cron</code> expression that defines how often the canary is to run.</p> <p>For a rate expression, The syntax is <code>rate(<i>number unit</i>)</code>. <i>unit</i> can be <code>minute</code>, <code>minutes</code>, or <code>hour</code>. </p> <p>For example, <code>rate(1 minute)</code> runs the canary once a minute, <code>rate(10 minutes)</code> runs it once every 10 minutes, and <code>rate(1 hour)</code> runs it once every hour. You can specify a frequency between <code>rate(1 minute)</code> and <code>rate(1 hour)</code>.</p> <p>Specifying <code>rate(0 minute)</code> or <code>rate(0 hour)</code> is a special value that causes the canary to run only once when it is started.</p> <p>Use <code>cron(<i>expression</i>)</code> to specify a cron expression. You can\'t schedule a canary to wait for more than a year before running. For information about the syntax for cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_cron.html"> Scheduling canary runs using cron</a>.</p>',
                }),
              ]),
            ),
            DurationInSeconds: Type.Optional(
              Type.Intersect([
                MaxOneYearInSecondsSchema,
                Type.Any({
                  description:
                    'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value. If you specify 0, the canary continues making runs until you stop it. If you omit this field, the default of 0 is used.',
                }),
              ]),
            ),
          },
          {
            description:
              'This structure specifies how often a canary is to make runs and the date and time when it should stop making runs.',
          },
        ),
        RunConfig: Type.Optional(
          Type.Object(
            {
              TimeoutInSeconds: Type.Optional(
                Type.Intersect([
                  MaxFifteenMinutesInSecondsSchema,
                  Type.Any({
                    description:
                      "<p>How long the canary is allowed to run before it must stop. You can't set this time to be longer than the frequency of the runs of this canary.</p> <p>If you omit this field, the frequency of the canary is used as this value, up to a maximum of 14 minutes.</p>",
                  }),
                ]),
              ),
              MemoryInMB: Type.Optional(
                Type.Intersect([
                  MaxSize3008Schema,
                  Type.Any({
                    description:
                      'The maximum amount of memory available to the canary while it is running, in MB. This value must be a multiple of 64.',
                  }),
                ]),
              ),
              ActiveTracing: Type.Optional(
                Type.Intersect([
                  NullableBooleanSchema,
                  Type.Any({
                    description:
                      '<p>Specifies whether this canary is to use active X-Ray tracing when it runs. Active tracing enables this canary run to be displayed in the ServiceLens and X-Ray service maps even if the canary does not hit an endpoint that has X-Ray tracing enabled. Using X-Ray tracing incurs charges. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_tracing.html"> Canaries and X-Ray tracing</a>.</p> <p>You can enable active tracing only for canaries that use version <code>syn-nodejs-2.0</code> or later for their canary runtime.</p>',
                  }),
                ]),
              ),
              EnvironmentVariables: Type.Optional(
                Type.Intersect([
                  EnvironmentVariablesMapSchema,
                  Type.Any({
                    description:
                      '<p>Specifies the keys and values to use for any environment variables used in the canary script. Use the following format:</p> <p>{ "key1" : "value1", "key2" : "value2", ...}</p> <p>Keys must start with a letter and be at least two characters. The total size of your environment variables cannot exceed 4 KB. You can\'t specify any Lambda reserved environment variables as the keys for your environment variables. For more information about reserved keys, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime"> Runtime environment variables</a>.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
                  }),
                ]),
              ),
            },
            { description: 'A structure that contains input information for a canary run.' },
          ),
        ),
        SuccessRetentionPeriodInDays: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1024,
            description:
              'The number of days to retain data about successful runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
          }),
        ),
        FailureRetentionPeriodInDays: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1024,
            description:
              'The number of days to retain data about failed runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
          }),
        ),
        RuntimeVersion: Type.String({
          minLength: 1,
          maxLength: 1024,
          description:
            'Specifies the runtime version to use for the canary. For a list of valid runtime versions and more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
        }),
        VpcConfig: Type.Optional(
          Type.Object(
            {
              SubnetIds: Type.Optional(
                Type.Intersect([
                  SubnetIdsSchema,
                  Type.Any({ description: 'The IDs of the subnets where this canary is to run.' }),
                ]),
              ),
              SecurityGroupIds: Type.Optional(
                Type.Intersect([
                  SecurityGroupIdsSchema,
                  Type.Any({ description: 'The IDs of the security groups for this canary.' }),
                ]),
              ),
            },
            {
              description:
                'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
            },
          ),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description:
              '<p>A list of key-value pairs to associate with the canary. You can associate as many as 50 tags with a canary.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
          }),
        ),
        ArtifactConfig: Type.Optional(
          Type.Object(
            {
              S3Encryption: Type.Optional(
                Type.Intersect([
                  S3EncryptionConfigSchema,
                  Type.Any({
                    description:
                      'A structure that contains the configuration of the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3. Artifact encryption functionality is available only for canaries that use Synthetics runtime version syn-nodejs-puppeteer-3.3 or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> ',
                  }),
                ]),
              ),
            },
            {
              description:
                'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/canary/:name',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({ pattern: '^[0-9a-z_\\-]+$', minLength: 1, maxLength: 21 }),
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
    '/canary/:name',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({ pattern: '^[0-9a-z_\\-]+$', minLength: 1, maxLength: 21 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        deleteLambda: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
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
    '/canary/:name',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({ pattern: '^[0-9a-z_\\-]+$', minLength: 1, maxLength: 21 }),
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
        Code: Type.Optional(
          Type.Object(
            {
              S3Bucket: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'If your canary script is located in S3, specify the bucket name here. Do not include <code>s3://</code> as the start of the bucket name.',
                  }),
                ]),
              ),
              S3Key: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The S3 key of your script. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingObjects.html">Working with Amazon S3 Objects</a>.',
                  }),
                ]),
              ),
              S3Version: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The S3 version ID of your script.' }),
                ]),
              ),
              ZipFile: Type.Optional(
                Type.Intersect([
                  BlobSchema,
                  Type.Any({
                    description:
                      '<p>If you input your canary script directly into the canary instead of referring to an S3 location, the value of this parameter is the base64-encoded contents of the .zip file that contains the script. It must be smaller than 225 Kb.</p> <p>For large canary scripts, we recommend that you use an S3 location instead of inputting it directly with this parameter.</p>',
                  }),
                ]),
              ),
              Handler: Type.Optional(
                Type.Intersect([
                  CodeHandlerSchema,
                  Type.Any({
                    description:
                      'The entry point to use for the source code when running the canary. For canaries that use the <code>syn-python-selenium-1.0</code> runtime or a <code>syn-nodejs.puppeteer</code> runtime earlier than <code>syn-nodejs.puppeteer-3.4</code>, the handler must be specified as <code> <i>fileName</i>.handler</code>. For <code>syn-python-selenium-1.1</code>, <code>syn-nodejs.puppeteer-3.4</code>, and later runtimes, the handler can be specified as <code> <i>fileName</i>.<i>functionName</i> </code>, or you can specify a folder where canary scripts reside as <code> <i>folder</i>/<i>fileName</i>.<i>functionName</i> </code>.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Use this structure to input your script code for the canary. This structure contains the Lambda handler with the location where the canary should start running the script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. If the script was passed into the canary directly, the script code is contained in the value of <code>Zipfile</code>. ',
            },
          ),
        ),
        ExecutionRoleArn: Type.Optional(
          Type.String({
            pattern: 'arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
            minLength: 1,
            maxLength: 2048,
            description:
              '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> </ul>',
          }),
        ),
        RuntimeVersion: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 1024,
            description:
              'Specifies the runtime version to use for the canary. For a list of valid runtime versions and for more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
          }),
        ),
        Schedule: Type.Optional(
          Type.Object(
            {
              Expression: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      '<p>A <code>rate</code> expression or a <code>cron</code> expression that defines how often the canary is to run.</p> <p>For a rate expression, The syntax is <code>rate(<i>number unit</i>)</code>. <i>unit</i> can be <code>minute</code>, <code>minutes</code>, or <code>hour</code>. </p> <p>For example, <code>rate(1 minute)</code> runs the canary once a minute, <code>rate(10 minutes)</code> runs it once every 10 minutes, and <code>rate(1 hour)</code> runs it once every hour. You can specify a frequency between <code>rate(1 minute)</code> and <code>rate(1 hour)</code>.</p> <p>Specifying <code>rate(0 minute)</code> or <code>rate(0 hour)</code> is a special value that causes the canary to run only once when it is started.</p> <p>Use <code>cron(<i>expression</i>)</code> to specify a cron expression. You can\'t schedule a canary to wait for more than a year before running. For information about the syntax for cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_cron.html"> Scheduling canary runs using cron</a>.</p>',
                  }),
                ]),
              ),
              DurationInSeconds: Type.Optional(
                Type.Intersect([
                  MaxOneYearInSecondsSchema,
                  Type.Any({
                    description:
                      'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value. If you specify 0, the canary continues making runs until you stop it. If you omit this field, the default of 0 is used.',
                  }),
                ]),
              ),
            },
            {
              description:
                'This structure specifies how often a canary is to make runs and the date and time when it should stop making runs.',
            },
          ),
        ),
        RunConfig: Type.Optional(
          Type.Object(
            {
              TimeoutInSeconds: Type.Optional(
                Type.Intersect([
                  MaxFifteenMinutesInSecondsSchema,
                  Type.Any({
                    description:
                      "<p>How long the canary is allowed to run before it must stop. You can't set this time to be longer than the frequency of the runs of this canary.</p> <p>If you omit this field, the frequency of the canary is used as this value, up to a maximum of 14 minutes.</p>",
                  }),
                ]),
              ),
              MemoryInMB: Type.Optional(
                Type.Intersect([
                  MaxSize3008Schema,
                  Type.Any({
                    description:
                      'The maximum amount of memory available to the canary while it is running, in MB. This value must be a multiple of 64.',
                  }),
                ]),
              ),
              ActiveTracing: Type.Optional(
                Type.Intersect([
                  NullableBooleanSchema,
                  Type.Any({
                    description:
                      '<p>Specifies whether this canary is to use active X-Ray tracing when it runs. Active tracing enables this canary run to be displayed in the ServiceLens and X-Ray service maps even if the canary does not hit an endpoint that has X-Ray tracing enabled. Using X-Ray tracing incurs charges. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_tracing.html"> Canaries and X-Ray tracing</a>.</p> <p>You can enable active tracing only for canaries that use version <code>syn-nodejs-2.0</code> or later for their canary runtime.</p>',
                  }),
                ]),
              ),
              EnvironmentVariables: Type.Optional(
                Type.Intersect([
                  EnvironmentVariablesMapSchema,
                  Type.Any({
                    description:
                      '<p>Specifies the keys and values to use for any environment variables used in the canary script. Use the following format:</p> <p>{ "key1" : "value1", "key2" : "value2", ...}</p> <p>Keys must start with a letter and be at least two characters. The total size of your environment variables cannot exceed 4 KB. You can\'t specify any Lambda reserved environment variables as the keys for your environment variables. For more information about reserved keys, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime"> Runtime environment variables</a>.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
                  }),
                ]),
              ),
            },
            { description: 'A structure that contains input information for a canary run.' },
          ),
        ),
        SuccessRetentionPeriodInDays: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1024,
            description: 'The number of days to retain data about successful runs of this canary.',
          }),
        ),
        FailureRetentionPeriodInDays: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1024,
            description: 'The number of days to retain data about failed runs of this canary.',
          }),
        ),
        VpcConfig: Type.Optional(
          Type.Object(
            {
              SubnetIds: Type.Optional(
                Type.Intersect([
                  SubnetIdsSchema,
                  Type.Any({ description: 'The IDs of the subnets where this canary is to run.' }),
                ]),
              ),
              SecurityGroupIds: Type.Optional(
                Type.Intersect([
                  SecurityGroupIdsSchema,
                  Type.Any({ description: 'The IDs of the security groups for this canary.' }),
                ]),
              ),
            },
            {
              description:
                'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
            },
          ),
        ),
        VisualReference: Type.Optional(
          Type.Object(
            {
              BaseScreenshots: Type.Optional(
                Type.Intersect([
                  BaseScreenshotsSchema,
                  Type.Any({
                    description:
                      "An array of screenshots that will be used as the baseline for visual monitoring in future runs of this canary. If there is a screenshot that you don't want to be used for visual monitoring, remove it from this array.",
                  }),
                ]),
              ),
              BaseCanaryRunId: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'Specifies which canary run to use the screenshots from as the baseline for future visual monitoring with this canary. Valid values are <code>nextrun</code> to use the screenshots from the next run after this update is made, <code>lastrun</code> to use the screenshots from the most recent run before this update was made, or the value of <code>Id</code> in the <a href="https://docs.aws.amazon.com/AmazonSynthetics/latest/APIReference/API_CanaryRun.html"> CanaryRun</a> from any past run of this canary.',
                  }),
                ]),
              ),
            },
            {
              description:
                '<p>An object that specifies what screenshots to use as a baseline for visual monitoring by this canary. It can optionally also specify parts of the screenshots to ignore during the visual monitoring comparison.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Library_SyntheticsLogger_VisualTesting.html"> Visual monitoring</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Blueprints_VisualTesting.html"> Visual monitoring blueprint</a> </p>',
            },
          ),
        ),
        ArtifactS3Location: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 1024,
            description:
              "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
          }),
        ),
        ArtifactConfig: Type.Optional(
          Type.Object(
            {
              S3Encryption: Type.Optional(
                Type.Intersect([
                  S3EncryptionConfigSchema,
                  Type.Any({
                    description:
                      'A structure that contains the configuration of the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3. Artifact encryption functionality is available only for canaries that use Synthetics runtime version syn-nodejs-puppeteer-3.3 or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> ',
                  }),
                ]),
              ),
            },
            {
              description:
                'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/canary/:name/runs',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({ pattern: '^[0-9a-z_\\-]+$', minLength: 1, maxLength: 21 }),
      }),
    ),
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
    tbValidator(
      'json',
      Type.Object({
        NextToken: Type.Optional(
          Type.String({
            minLength: 4,
            maxLength: 252,
            description:
              'A token that indicates that there is more data available. You can use this token in a subsequent <code>GetCanaryRuns</code> operation to retrieve the next set of results.',
          }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description:
              'Specify this parameter to limit how many runs are returned each time you use the <code>GetCanaryRuns</code> operation. If you omit this parameter, the default of 100 is used.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/canary/:name/start',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({ pattern: '^[0-9a-z_\\-]+$', minLength: 1, maxLength: 21 }),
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
    '/canary/:name/stop',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({ pattern: '^[0-9a-z_\\-]+$', minLength: 1, maxLength: 21 }),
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
