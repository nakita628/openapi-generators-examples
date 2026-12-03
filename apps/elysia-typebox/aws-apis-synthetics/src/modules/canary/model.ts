import { t, type UnwrapSchema } from 'elysia'
import {
  BaseScreenshotsSchema,
  BlobSchema,
  CodeHandlerSchema,
  EnvironmentVariablesMapSchema,
  MaxFifteenMinutesInSecondsSchema,
  MaxOneYearInSecondsSchema,
  MaxSize3008Schema,
  NullableBooleanSchema,
  S3EncryptionConfigSchema,
  SecurityGroupIdsSchema,
  StringSchema,
  SubnetIdsSchema,
  TagValueSchema,
} from '../../components/schemas'

export const CanaryModel = {
  CreateCanaryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateCanaryBody: t.Object({
    Name: t.String({
      pattern: '^[0-9a-z_\\-]+$',
      minLength: 1,
      maxLength: 21,
      description:
        '<p>The name for this canary. Be sure to give it a descriptive name that distinguishes it from other canaries in your account.</p> <p>Do not include secrets or proprietary information in your canary names. The canary name makes up part of the canary ARN, and the ARN is included in outbound calls over the internet. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/servicelens_canaries_security.html">Security Considerations for Synthetics Canaries</a>.</p>',
    }),
    Code: t.Object(
      {
        S3Bucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        S3Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        S3Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        ZipFile: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
        Handler: t.Optional(t.Intersect([CodeHandlerSchema, t.Unknown()])),
      },
      {
        description:
          'Use this structure to input your script code for the canary. This structure contains the Lambda handler with the location where the canary should start running the script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. If the script was passed into the canary directly, the script code is contained in the value of <code>Zipfile</code>. ',
      },
    ),
    ArtifactS3Location: t.String({
      minLength: 1,
      maxLength: 1024,
      description:
        "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
    }),
    ExecutionRoleArn: t.String({
      pattern: 'arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
      minLength: 1,
      maxLength: 2048,
      description:
        '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:PutLogEvents</code> </p> </li> </ul>',
    }),
    Schedule: t.Object(
      {
        Expression: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        DurationInSeconds: t.Optional(t.Intersect([MaxOneYearInSecondsSchema, t.Unknown()])),
      },
      {
        description:
          'This structure specifies how often a canary is to make runs and the date and time when it should stop making runs.',
      },
    ),
    RunConfig: t.Optional(
      t.Object(
        {
          TimeoutInSeconds: t.Optional(
            t.Intersect([MaxFifteenMinutesInSecondsSchema, t.Unknown()]),
          ),
          MemoryInMB: t.Optional(t.Intersect([MaxSize3008Schema, t.Unknown()])),
          ActiveTracing: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
          EnvironmentVariables: t.Optional(
            t.Intersect([EnvironmentVariablesMapSchema, t.Unknown()]),
          ),
        },
        { description: 'A structure that contains input information for a canary run.' },
      ),
    ),
    SuccessRetentionPeriodInDays: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1024,
        description:
          'The number of days to retain data about successful runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
      }),
    ),
    FailureRetentionPeriodInDays: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1024,
        description:
          'The number of days to retain data about failed runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
      }),
    ),
    RuntimeVersion: t.String({
      minLength: 1,
      maxLength: 1024,
      description:
        'Specifies the runtime version to use for the canary. For a list of valid runtime versions and more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
    }),
    VpcConfig: t.Optional(
      t.Object(
        {
          SubnetIds: t.Optional(t.Intersect([SubnetIdsSchema, t.Unknown()])),
          SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
        },
        {
          description:
            'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
        },
      ),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          '<p>A list of key-value pairs to associate with the canary. You can associate as many as 50 tags with a canary.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
      }),
    ),
    ArtifactConfig: t.Optional(
      t.Object(
        { S3Encryption: t.Optional(t.Intersect([S3EncryptionConfigSchema, t.Unknown()])) },
        {
          description:
            'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
        },
      ),
    ),
  }),
  GetCanaryParams: t.Object({
    name: t.String({ pattern: '^[0-9a-z_\\-]+$', minLength: 1, maxLength: 21 }),
  }),
  GetCanaryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteCanaryParams: t.Object({
    name: t.String({ pattern: '^[0-9a-z_\\-]+$', minLength: 1, maxLength: 21 }),
  }),
  DeleteCanaryQuery: t.Object({ deleteLambda: t.Optional(t.Boolean()) }),
  DeleteCanaryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateCanaryParams: t.Object({
    name: t.String({ pattern: '^[0-9a-z_\\-]+$', minLength: 1, maxLength: 21 }),
  }),
  UpdateCanaryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateCanaryBody: t.Object({
    Code: t.Optional(
      t.Object(
        {
          S3Bucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          S3Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          S3Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          ZipFile: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
          Handler: t.Optional(t.Intersect([CodeHandlerSchema, t.Unknown()])),
        },
        {
          description:
            'Use this structure to input your script code for the canary. This structure contains the Lambda handler with the location where the canary should start running the script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. If the script was passed into the canary directly, the script code is contained in the value of <code>Zipfile</code>. ',
        },
      ),
    ),
    ExecutionRoleArn: t.Optional(
      t.String({
        pattern: 'arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
        minLength: 1,
        maxLength: 2048,
        description:
          '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> </ul>',
      }),
    ),
    RuntimeVersion: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description:
          'Specifies the runtime version to use for the canary. For a list of valid runtime versions and for more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
      }),
    ),
    Schedule: t.Optional(
      t.Object(
        {
          Expression: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          DurationInSeconds: t.Optional(t.Intersect([MaxOneYearInSecondsSchema, t.Unknown()])),
        },
        {
          description:
            'This structure specifies how often a canary is to make runs and the date and time when it should stop making runs.',
        },
      ),
    ),
    RunConfig: t.Optional(
      t.Object(
        {
          TimeoutInSeconds: t.Optional(
            t.Intersect([MaxFifteenMinutesInSecondsSchema, t.Unknown()]),
          ),
          MemoryInMB: t.Optional(t.Intersect([MaxSize3008Schema, t.Unknown()])),
          ActiveTracing: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
          EnvironmentVariables: t.Optional(
            t.Intersect([EnvironmentVariablesMapSchema, t.Unknown()]),
          ),
        },
        { description: 'A structure that contains input information for a canary run.' },
      ),
    ),
    SuccessRetentionPeriodInDays: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1024,
        description: 'The number of days to retain data about successful runs of this canary.',
      }),
    ),
    FailureRetentionPeriodInDays: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1024,
        description: 'The number of days to retain data about failed runs of this canary.',
      }),
    ),
    VpcConfig: t.Optional(
      t.Object(
        {
          SubnetIds: t.Optional(t.Intersect([SubnetIdsSchema, t.Unknown()])),
          SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
        },
        {
          description:
            'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
        },
      ),
    ),
    VisualReference: t.Optional(
      t.Object(
        {
          BaseScreenshots: t.Optional(t.Intersect([BaseScreenshotsSchema, t.Unknown()])),
          BaseCanaryRunId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            '<p>An object that specifies what screenshots to use as a baseline for visual monitoring by this canary. It can optionally also specify parts of the screenshots to ignore during the visual monitoring comparison.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Library_SyntheticsLogger_VisualTesting.html"> Visual monitoring</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Blueprints_VisualTesting.html"> Visual monitoring blueprint</a> </p>',
        },
      ),
    ),
    ArtifactS3Location: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1024,
        description:
          "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
      }),
    ),
    ArtifactConfig: t.Optional(
      t.Object(
        { S3Encryption: t.Optional(t.Intersect([S3EncryptionConfigSchema, t.Unknown()])) },
        {
          description:
            'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
        },
      ),
    ),
  }),
  GetCanaryRunsParams: t.Object({
    name: t.String({ pattern: '^[0-9a-z_\\-]+$', minLength: 1, maxLength: 21 }),
  }),
  GetCanaryRunsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetCanaryRunsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetCanaryRunsBody: t.Object({
    NextToken: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 252,
        description:
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>GetCanaryRuns</code> operation to retrieve the next set of results.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Specify this parameter to limit how many runs are returned each time you use the <code>GetCanaryRuns</code> operation. If you omit this parameter, the default of 100 is used.',
      }),
    ),
  }),
  StartCanaryParams: t.Object({
    name: t.String({ pattern: '^[0-9a-z_\\-]+$', minLength: 1, maxLength: 21 }),
  }),
  StartCanaryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StopCanaryParams: t.Object({
    name: t.String({ pattern: '^[0-9a-z_\\-]+$', minLength: 1, maxLength: 21 }),
  }),
  StopCanaryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type CanaryModel = { [k in keyof typeof CanaryModel]: UnwrapSchema<(typeof CanaryModel)[k]> }
