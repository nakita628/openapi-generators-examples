import { t, type UnwrapSchema } from 'elysia'
import {
  ApplicationPolicyStatementSchema,
  ParameterValueSchema,
  TagSchema,
  IntegerSchema,
  ListOfRollbackTriggerSchema,
  StringSchema,
} from '../../components/schemas'

export const ApplicationsModel = {
  ListApplicationsQuery: t.Object({
    maxItems: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    MaxItems: t.Optional(t.String()),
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
    author: t.String({
      description:
        '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
    }),
    description: t.String({
      description:
        '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
    }),
    homePageUrl: t.Optional(
      t.String({
        description:
          'A URL with more information about the application, for example the location of your GitHub repository for the application.',
      }),
    ),
    labels: t.Optional(
      t.Array(StringSchema, {
        description:
          '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
      }),
    ),
    licenseBody: t.Optional(
      t.String({
        description:
          '<p>A local text file that contains the license of the app that matches the spdxLicenseID value of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
      }),
    ),
    licenseUrl: t.Optional(
      t.String({
        description:
          '<p>A link to the S3 object that contains the license of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
      }),
    ),
    name: t.String({
      description:
        '<p>The name of the application that you want to publish.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
    }),
    readmeBody: t.Optional(
      t.String({
        description:
          '<p>A local text readme file in Markdown language that contains a more detailed description of the application and how it works.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
      }),
    ),
    readmeUrl: t.Optional(
      t.String({
        description:
          '<p>A link to the S3 object in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
      }),
    ),
    semanticVersion: t.Optional(
      t.String({
        description:
          '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      }),
    ),
    sourceCodeArchiveUrl: t.Optional(
      t.String({
        description:
          '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
      }),
    ),
    sourceCodeUrl: t.Optional(
      t.String({
        description:
          'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
      }),
    ),
    spdxLicenseId: t.Optional(
      t.String({
        description:
          'A valid identifier from <a href="https://spdx.org/licenses/">https://spdx.org/licenses/</a>.',
      }),
    ),
    templateBody: t.Optional(
      t.String({
        description:
          '<p>The local raw packaged AWS SAM template file of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
      }),
    ),
    templateUrl: t.Optional(
      t.String({
        description:
          '<p>A link to the S3 object containing the packaged AWS SAM template of your application.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
      }),
    ),
  }),
  CreateApplicationVersionParams: t.Object({
    applicationId: t.String(),
    semanticVersion: t.String(),
  }),
  CreateApplicationVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateApplicationVersionBody: t.Object({
    sourceCodeArchiveUrl: t.Optional(
      t.String({
        description:
          '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
      }),
    ),
    sourceCodeUrl: t.Optional(
      t.String({
        description:
          'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
      }),
    ),
    templateBody: t.Optional(
      t.String({ description: 'The raw packaged AWS SAM template of your application.' }),
    ),
    templateUrl: t.Optional(
      t.String({ description: 'A link to the packaged AWS SAM template of your application.' }),
    ),
  }),
  CreateCloudFormationChangeSetParams: t.Object({ applicationId: t.String() }),
  CreateCloudFormationChangeSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateCloudFormationChangeSetBody: t.Object({
    capabilities: t.Optional(
      t.Array(StringSchema, {
        description:
          '<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html">AWS::IAM::Group</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM::Policy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html">AWS::Lambda::Permission</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM:Policy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html">AWS::S3::BucketPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html">AWS::SQS::QueuePolicy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html">AWS::SNS:TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don\'t specify\n this parameter for an application that requires capabilities, the call will fail.</p>',
      }),
    ),
    changeSetName: t.Optional(
      t.String({
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      }),
    ),
    clientToken: t.Optional(
      t.String({
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      }),
    ),
    notificationArns: t.Optional(
      t.Array(StringSchema, {
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      }),
    ),
    parameterOverrides: t.Optional(
      t.Array(ParameterValueSchema, {
        description: 'A list of parameter values for the parameters of the application.',
      }),
    ),
    resourceTypes: t.Optional(
      t.Array(StringSchema, {
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      }),
    ),
    rollbackConfiguration: t.Optional(
      t.Object(
        {
          MonitoringTimeInMinutes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          RollbackTriggers: t.Optional(t.Intersect([ListOfRollbackTriggerSchema, t.Unknown()])),
        },
        {
          description:
            'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
        },
      ),
    ),
    semanticVersion: t.Optional(
      t.String({
        description:
          '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      }),
    ),
    stackName: t.String({
      description:
        'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
    }),
    tags: t.Optional(
      t.Array(TagSchema, {
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      }),
    ),
    templateId: t.Optional(
      t.String({
        description:
          '<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>',
      }),
    ),
  }),
  CreateCloudFormationTemplateParams: t.Object({ applicationId: t.String() }),
  CreateCloudFormationTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateCloudFormationTemplateBody: t.Object({
    semanticVersion: t.Optional(
      t.String({
        description:
          '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      }),
    ),
  }),
  GetApplicationParams: t.Object({ applicationId: t.String() }),
  GetApplicationQuery: t.Object({ semanticVersion: t.Optional(t.String()) }),
  GetApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteApplicationParams: t.Object({ applicationId: t.String() }),
  DeleteApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateApplicationParams: t.Object({ applicationId: t.String() }),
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
    author: t.Optional(
      t.String({
        description:
          '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
      }),
    ),
    homePageUrl: t.Optional(
      t.String({
        description:
          'A URL with more information about the application, for example the location of your GitHub repository for the application.',
      }),
    ),
    labels: t.Optional(
      t.Array(StringSchema, {
        description:
          '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
      }),
    ),
    readmeBody: t.Optional(
      t.String({
        description:
          '<p>A text readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
      }),
    ),
    readmeUrl: t.Optional(
      t.String({
        description:
          '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
      }),
    ),
  }),
  GetApplicationPolicyParams: t.Object({ applicationId: t.String() }),
  GetApplicationPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutApplicationPolicyParams: t.Object({ applicationId: t.String() }),
  PutApplicationPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutApplicationPolicyBody: t.Object({
    statements: t.Array(ApplicationPolicyStatementSchema, {
      description: 'An array of policy statements applied to the application.',
    }),
  }),
  GetCloudFormationTemplateParams: t.Object({ applicationId: t.String(), templateId: t.String() }),
  GetCloudFormationTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListApplicationDependenciesParams: t.Object({ applicationId: t.String() }),
  ListApplicationDependenciesQuery: t.Object({
    maxItems: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    semanticVersion: t.Optional(t.String()),
    MaxItems: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListApplicationDependenciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListApplicationVersionsParams: t.Object({ applicationId: t.String() }),
  ListApplicationVersionsQuery: t.Object({
    maxItems: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    MaxItems: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListApplicationVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UnshareApplicationParams: t.Object({ applicationId: t.String() }),
  UnshareApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UnshareApplicationBody: t.Object({
    organizationId: t.String({
      description: 'The AWS Organization ID to unshare the application from.',
    }),
  }),
} as const

export type ApplicationsModel = {
  [k in keyof typeof ApplicationsModel]: UnwrapSchema<(typeof ApplicationsModel)[k]>
}
