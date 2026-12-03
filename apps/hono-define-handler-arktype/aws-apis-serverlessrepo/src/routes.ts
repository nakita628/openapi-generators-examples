import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const ListOfStringSchema = type(StringSchema).array()

export type ListOfString = typeof ListOfStringSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const ParameterDefinitionSchema = type({
  'AllowedPattern?': type(StringSchema).and(
    type('unknown').describe(
      'A regular expression that represents the patterns to allow for String types.',
    ),
  ),
  'AllowedValues?': type(ListOfStringSchema).and(
    type('unknown').describe('An array containing the list of values allowed for the parameter.'),
  ),
  'ConstraintDescription?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A string that explains a constraint when the constraint is violated. For example, without a constraint description,\n a parameter that has an allowed pattern of [A-Za-z0-9]+ displays the following error message when the user\n specifies an invalid value:</p><p>\n Malformed input-Parameter MyParameter must match pattern [A-Za-z0-9]+\n </p><p>By adding a constraint description, such as "must contain only uppercase and lowercase letters and numbers," you can display\n the following customized error message:</p><p>\n Malformed input-Parameter MyParameter must contain only uppercase and lowercase letters and numbers.\n </p>',
    ),
  ),
  'DefaultValue?': type(StringSchema).and(
    type('unknown').describe(
      'A value of the appropriate type for the template to use if no value is specified when a stack is created.\n If you define constraints for the parameter, you must specify a value that adheres to those constraints.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A string of up to 4,000 characters that describes the parameter.'),
  ),
  'MaxLength?': type(IntegerSchema).and(
    type('unknown').describe(
      'An integer value that determines the largest number of characters that you want to allow for String types.',
    ),
  ),
  'MaxValue?': type(IntegerSchema).and(
    type('unknown').describe(
      'A numeric value that determines the largest numeric value that you want to allow for Number types.',
    ),
  ),
  'MinLength?': type(IntegerSchema).and(
    type('unknown').describe(
      'An integer value that determines the smallest number of characters that you want to allow for String types.',
    ),
  ),
  'MinValue?': type(IntegerSchema).and(
    type('unknown').describe(
      'A numeric value that determines the smallest numeric value that you want to allow for Number types.',
    ),
  ),
  Name: type(StringSchema).and(type('unknown').describe('The name of the parameter.')),
  'NoEcho?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether to mask the parameter value whenever anyone makes a call that describes the stack. If you set the\n value to true, the parameter value is masked with asterisks (*****).',
    ),
  ),
  ReferencedByResources: type(ListOfStringSchema).and(
    type('unknown').describe('A list of AWS SAM resources that use this parameter.'),
  ),
  'Type?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of the parameter.</p><p>Valid values: String | Number | List&lt;Number> | CommaDelimitedList\n </p><p>\n String: A literal string.</p><p>For example, users can specify "MyUserName".</p><p>\n Number: An integer or float. AWS CloudFormation validates the parameter value as a number. However, when you use the\n parameter elsewhere in your template (for example, by using the Ref intrinsic function), the parameter value becomes a string.</p><p>For example, users might specify "8888".</p><p>\n List&lt;Number>: An array of integers or floats that are separated by commas. AWS CloudFormation validates the parameter value as numbers. However, when\n you use the parameter elsewhere in your template (for example, by using the Ref intrinsic function), the parameter value becomes a list of strings.</p><p>For example, users might specify "80,20", and then Ref results in ["80","20"].</p><p>\n CommaDelimitedList: An array of literal strings that are separated by commas. The total number of strings should be one more than the total number of commas.\n Also, each member string is space-trimmed.</p><p>For example, users might specify "test,dev,prod", and then Ref results in ["test","dev","prod"].</p>',
    ),
  ),
}).describe('Parameters supported by the application.')

export type ParameterDefinition = typeof ParameterDefinitionSchema.infer

export const ListOfParameterDefinitionSchema = type(ParameterDefinitionSchema).array()

export type ListOfParameterDefinition = typeof ListOfParameterDefinitionSchema.infer

export const CapabilitySchema = type(
  "'CAPABILITY_IAM' | 'CAPABILITY_NAMED_IAM' | 'CAPABILITY_AUTO_EXPAND' | 'CAPABILITY_RESOURCE_POLICY'",
).describe('Values that must be specified in order to deploy some applications.')

export type Capability = typeof CapabilitySchema.infer

export const ListOfCapabilitySchema = type(CapabilitySchema).array()

export type ListOfCapability = typeof ListOfCapabilitySchema.infer

export const VersionSchema = type({
  ApplicationId: type(StringSchema).and(
    type('unknown').describe('The application Amazon Resource Name (ARN).'),
  ),
  CreationTime: type(StringSchema).and(
    type('unknown').describe('The date and time this resource was created.'),
  ),
  ParameterDefinitions: type(ListOfParameterDefinitionSchema).and(
    type('unknown').describe('An array of parameter types supported by the application.'),
  ),
  RequiredCapabilities: type(ListOfCapabilitySchema).and(
    type('unknown').describe(
      '<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html">AWS::IAM::Group</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM::Policy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html">AWS::Lambda::Permission</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM:Policy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html">AWS::S3::BucketPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html">AWS::SQS::QueuePolicy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html">AWS::SNS::TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don\'t specify\n this parameter for an application that requires capabilities, the call will fail.</p>',
    ),
  ),
  ResourcesSupported: type(BooleanSchema).and(
    type('unknown').describe(
      'Whether all of the AWS resources contained in this application are supported in the region\n in which it is being retrieved.',
    ),
  ),
  SemanticVersion: type(StringSchema).and(
    type('unknown').describe(
      '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
    ),
  ),
  'SourceCodeArchiveUrl?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
    ),
  ),
  'SourceCodeUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
    ),
  ),
  TemplateUrl: type(StringSchema).and(
    type('unknown').describe('A link to the packaged AWS SAM template of your application.'),
  ),
}).describe('Application version details.')

export type Version = typeof VersionSchema.infer

export const CreateApplicationResponseSchema = type({
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe('The application Amazon Resource Name (ARN).'),
  ),
  'Author?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
    ),
  ),
  'CreationTime?': type(StringSchema).and(
    type('unknown').describe('The date and time this resource was created.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
    ),
  ),
  'HomePageUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A URL with more information about the application, for example the location of your GitHub repository for the application.',
    ),
  ),
  'IsVerifiedAuthor?': type(BooleanSchema).and(
    type('unknown').describe(
      "Whether the author of this application has been verified. This means means that AWS has made a good faith review, as a reasonable and prudent service provider, of the information provided by the requester and has confirmed that the requester's identity is as claimed.",
    ),
  ),
  'Labels?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
    ),
  ),
  'LicenseUrl?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A link to a license file of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p>',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the application.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
    ),
  ),
  'ReadmeUrl?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
    ),
  ),
  'SpdxLicenseId?': type(StringSchema).and(
    type('unknown').describe('A valid identifier from https://spdx.org/licenses/.'),
  ),
  'VerifiedAuthorUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL to the public profile of a verified author. This URL is submitted by the author.',
    ),
  ),
  'Version?': type(VersionSchema).and(
    type('unknown').describe('Version information about the application.'),
  ),
})

export type CreateApplicationResponse = typeof CreateApplicationResponseSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown')

export type InternalServerErrorException = typeof InternalServerErrorExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenException = typeof ForbiddenExceptionSchema.infer

export const CreateApplicationVersionResponseSchema = type({
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe('The application Amazon Resource Name (ARN).'),
  ),
  'CreationTime?': type(StringSchema).and(
    type('unknown').describe('The date and time this resource was created.'),
  ),
  'ParameterDefinitions?': type(ListOfParameterDefinitionSchema).and(
    type('unknown').describe('An array of parameter types supported by the application.'),
  ),
  'RequiredCapabilities?': type(ListOfCapabilitySchema).and(
    type('unknown').describe(
      '<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html">AWS::IAM::Group</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM::Policy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html">AWS::Lambda::Permission</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM:Policy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html">AWS::S3::BucketPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html">AWS::SQS::QueuePolicy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html">AWS::SNS::TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don\'t specify\n this parameter for an application that requires capabilities, the call will fail.</p>',
    ),
  ),
  'ResourcesSupported?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether all of the AWS resources contained in this application are supported in the region\n in which it is being retrieved.',
    ),
  ),
  'SemanticVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
    ),
  ),
  'SourceCodeArchiveUrl?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
    ),
  ),
  'SourceCodeUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
    ),
  ),
  'TemplateUrl?': type(StringSchema).and(
    type('unknown').describe('A link to the packaged AWS SAM template of your application.'),
  ),
})

export type CreateApplicationVersionResponse = typeof CreateApplicationVersionResponseSchema.infer

export const CreateCloudFormationChangeSetResponseSchema = type({
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe('The application Amazon Resource Name (ARN).'),
  ),
  'ChangeSetId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the change set.</p><p>Length constraints: Minimum length of 1.</p><p>Pattern: ARN:[-a-zA-Z0-9:/]*</p>',
    ),
  ),
  'SemanticVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
    ),
  ),
  'StackId?': type(StringSchema).and(type('unknown').describe('The unique ID of the stack.')),
})

export type CreateCloudFormationChangeSetResponse =
  typeof CreateCloudFormationChangeSetResponseSchema.infer

export const ParameterValueSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(
      "The key associated with the parameter. If you don't specify a key and value for a particular parameter, AWS CloudFormation\n uses the default value that is specified in your template.",
    ),
  ),
  Value: type(StringSchema).and(
    type('unknown').describe('The input value associated with the parameter.'),
  ),
}).describe('Parameter value of the application.')

export type ParameterValue = typeof ParameterValueSchema.infer

export const RollbackTriggerSchema = type({
  Arn: type(StringSchema).and(
    type('unknown').describe(
      'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackTrigger">RollbackTrigger</a>\n </i> Data Type.',
    ),
  ),
  Type: type(StringSchema).and(
    type('unknown').describe(
      'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackTrigger">RollbackTrigger</a>\n </i> Data Type.',
    ),
  ),
}).describe(
  'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackTrigger">RollbackTrigger</a>\n </i> Data Type.',
)

export type RollbackTrigger = typeof RollbackTriggerSchema.infer

export const ListOfRollbackTriggerSchema = type(RollbackTriggerSchema).array()

export type ListOfRollbackTrigger = typeof ListOfRollbackTriggerSchema.infer

export const TagSchema = type({
  Key: type(StringSchema).and(
    type('unknown').describe(
      'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/Tag">Tag</a>\n </i> Data Type.',
    ),
  ),
  Value: type(StringSchema).and(
    type('unknown').describe(
      'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/Tag">\n Tag</a>\n </i>\n Data Type.',
    ),
  ),
}).describe(
  'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/Tag">Tag</a>\n </i> Data Type.',
)

export type Tag = typeof TagSchema.infer

export const StatusSchema = type("'PREPARING' | 'ACTIVE' | 'EXPIRED'")

export type Status = typeof StatusSchema.infer

export const CreateCloudFormationTemplateResponseSchema = type({
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe('The application Amazon Resource Name (ARN).'),
  ),
  'CreationTime?': type(StringSchema).and(
    type('unknown').describe('The date and time this resource was created.'),
  ),
  'ExpirationTime?': type(StringSchema).and(
    type('unknown').describe(
      'The date and time this template expires. Templates\n expire 1 hour after creation.',
    ),
  ),
  'SemanticVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
    ),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>Status of the template creation workflow.</p><p>Possible values: PREPARING | ACTIVE | EXPIRED\n </p>',
    ),
  ),
  'TemplateId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>',
    ),
  ),
  'TemplateUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A link to the template that can be used to deploy the application using\n AWS CloudFormation.',
    ),
  ),
})

export type CreateCloudFormationTemplateResponse =
  typeof CreateCloudFormationTemplateResponseSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const GetApplicationResponseSchema = type({
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe('The application Amazon Resource Name (ARN).'),
  ),
  'Author?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
    ),
  ),
  'CreationTime?': type(StringSchema).and(
    type('unknown').describe('The date and time this resource was created.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
    ),
  ),
  'HomePageUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A URL with more information about the application, for example the location of your GitHub repository for the application.',
    ),
  ),
  'IsVerifiedAuthor?': type(BooleanSchema).and(
    type('unknown').describe(
      "Whether the author of this application has been verified. This means means that AWS has made a good faith review, as a reasonable and prudent service provider, of the information provided by the requester and has confirmed that the requester's identity is as claimed.",
    ),
  ),
  'Labels?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
    ),
  ),
  'LicenseUrl?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A link to a license file of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p>',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the application.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
    ),
  ),
  'ReadmeUrl?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
    ),
  ),
  'SpdxLicenseId?': type(StringSchema).and(
    type('unknown').describe('A valid identifier from https://spdx.org/licenses/.'),
  ),
  'VerifiedAuthorUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL to the public profile of a verified author. This URL is submitted by the author.',
    ),
  ),
  'Version?': type(VersionSchema).and(
    type('unknown').describe('Version information about the application.'),
  ),
})

export type GetApplicationResponse = typeof GetApplicationResponseSchema.infer

export const ApplicationPolicyStatementSchema = type({
  Actions: type(ListOfStringSchema).and(
    type('unknown').describe(
      'For the list of actions supported for this operation, see <a href="https://docs.aws.amazon.com/serverlessrepo/latest/devguide/access-control-resource-based.html#application-permissions">Application \n Permissions</a>.',
    ),
  ),
  'PrincipalOrgIDs?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'An array of PrinciplalOrgIDs, which corresponds to AWS IAM <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#principal-org-id">aws:PrincipalOrgID</a> global condition key.',
    ),
  ),
  Principals: type(ListOfStringSchema).and(
    type('unknown').describe('An array of AWS account IDs, or * to make the application public.'),
  ),
  'StatementId?': type(StringSchema).and(
    type('unknown').describe('A unique ID for the statement.'),
  ),
}).describe('Policy statement applied to the application.')

export type ApplicationPolicyStatement = typeof ApplicationPolicyStatementSchema.infer

export const ListOfApplicationPolicyStatementSchema = type(ApplicationPolicyStatementSchema).array()

export type ListOfApplicationPolicyStatement = typeof ListOfApplicationPolicyStatementSchema.infer

export const GetApplicationPolicyResponseSchema = type({
  'Statements?': type(ListOfApplicationPolicyStatementSchema).and(
    type('unknown').describe('An array of policy statements applied to the application.'),
  ),
})

export type GetApplicationPolicyResponse = typeof GetApplicationPolicyResponseSchema.infer

export const GetCloudFormationTemplateResponseSchema = type({
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe('The application Amazon Resource Name (ARN).'),
  ),
  'CreationTime?': type(StringSchema).and(
    type('unknown').describe('The date and time this resource was created.'),
  ),
  'ExpirationTime?': type(StringSchema).and(
    type('unknown').describe(
      'The date and time this template expires. Templates\n expire 1 hour after creation.',
    ),
  ),
  'SemanticVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
    ),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>Status of the template creation workflow.</p><p>Possible values: PREPARING | ACTIVE | EXPIRED\n </p>',
    ),
  ),
  'TemplateId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>',
    ),
  ),
  'TemplateUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A link to the template that can be used to deploy the application using\n AWS CloudFormation.',
    ),
  ),
})

export type GetCloudFormationTemplateResponse = typeof GetCloudFormationTemplateResponseSchema.infer

export const ApplicationDependencySummarySchema = type({
  ApplicationId: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the nested application.'),
  ),
  SemanticVersion: type(StringSchema).and(
    type('unknown').describe('The semantic version of the nested application.'),
  ),
}).describe('A nested application summary.')

export type ApplicationDependencySummary = typeof ApplicationDependencySummarySchema.infer

export const ListOfApplicationDependencySummarySchema = type(
  ApplicationDependencySummarySchema,
).array()

export type ListOfApplicationDependencySummary =
  typeof ListOfApplicationDependencySummarySchema.infer

export const ListApplicationDependenciesResponseSchema = type({
  'Dependencies?': type(ListOfApplicationDependencySummarySchema).and(
    type('unknown').describe('An array of application summaries nested in the application.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to request the next page of results.'),
  ),
})

export type ListApplicationDependenciesResponse =
  typeof ListApplicationDependenciesResponseSchema.infer

export const VersionSummarySchema = type({
  ApplicationId: type(StringSchema).and(
    type('unknown').describe('The application Amazon Resource Name (ARN).'),
  ),
  CreationTime: type(StringSchema).and(
    type('unknown').describe('The date and time this resource was created.'),
  ),
  SemanticVersion: type(StringSchema).and(
    type('unknown').describe(
      '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
    ),
  ),
  'SourceCodeUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
    ),
  ),
}).describe('An application version summary.')

export type VersionSummary = typeof VersionSummarySchema.infer

export const ListOfVersionSummarySchema = type(VersionSummarySchema).array()

export type ListOfVersionSummary = typeof ListOfVersionSummarySchema.infer

export const ListApplicationVersionsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to request the next page of results.'),
  ),
  'Versions?': type(ListOfVersionSummarySchema).and(
    type('unknown').describe('An array of version summaries for the application.'),
  ),
})

export type ListApplicationVersionsResponse = typeof ListApplicationVersionsResponseSchema.infer

export const ApplicationSummarySchema = type({
  ApplicationId: type(StringSchema).and(
    type('unknown').describe('The application Amazon Resource Name (ARN).'),
  ),
  Author: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
    ),
  ),
  'CreationTime?': type(StringSchema).and(
    type('unknown').describe('The date and time this resource was created.'),
  ),
  Description: type(StringSchema).and(
    type('unknown').describe(
      '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
    ),
  ),
  'HomePageUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A URL with more information about the application, for example the location of your GitHub repository for the application.',
    ),
  ),
  'Labels?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the application.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
    ),
  ),
  'SpdxLicenseId?': type(StringSchema).and(
    type('unknown').describe(
      'A valid identifier from <a href="https://spdx.org/licenses/">https://spdx.org/licenses/</a>.',
    ),
  ),
}).describe('Summary of details about the application.')

export type ApplicationSummary = typeof ApplicationSummarySchema.infer

export const ListOfApplicationSummarySchema = type(ApplicationSummarySchema).array()

export type ListOfApplicationSummary = typeof ListOfApplicationSummarySchema.infer

export const ListApplicationsResponseSchema = type({
  'Applications?': type(ListOfApplicationSummarySchema).and(
    type('unknown').describe('An array of application summaries.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to request the next page of results.'),
  ),
})

export type ListApplicationsResponse = typeof ListApplicationsResponseSchema.infer

export const PutApplicationPolicyResponseSchema = type({
  'Statements?': type(ListOfApplicationPolicyStatementSchema).and(
    type('unknown').describe('An array of policy statements applied to the application.'),
  ),
})

export type PutApplicationPolicyResponse = typeof PutApplicationPolicyResponseSchema.infer

export const UpdateApplicationResponseSchema = type({
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe('The application Amazon Resource Name (ARN).'),
  ),
  'Author?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
    ),
  ),
  'CreationTime?': type(StringSchema).and(
    type('unknown').describe('The date and time this resource was created.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
    ),
  ),
  'HomePageUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A URL with more information about the application, for example the location of your GitHub repository for the application.',
    ),
  ),
  'IsVerifiedAuthor?': type(BooleanSchema).and(
    type('unknown').describe(
      "Whether the author of this application has been verified. This means means that AWS has made a good faith review, as a reasonable and prudent service provider, of the information provided by the requester and has confirmed that the requester's identity is as claimed.",
    ),
  ),
  'Labels?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
    ),
  ),
  'LicenseUrl?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A link to a license file of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p>',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the application.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
    ),
  ),
  'ReadmeUrl?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
    ),
  ),
  'SpdxLicenseId?': type(StringSchema).and(
    type('unknown').describe('A valid identifier from https://spdx.org/licenses/.'),
  ),
  'VerifiedAuthorUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL to the public profile of a verified author. This URL is submitted by the author.',
    ),
  ),
  'Version?': type(VersionSchema).and(
    type('unknown').describe('Version information about the application.'),
  ),
})

export type UpdateApplicationResponse = typeof UpdateApplicationResponseSchema.infer

export const CreateApplicationRequestSchema = type({
  Author: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
    ),
  ),
  Description: type(StringSchema).and(
    type('unknown').describe(
      '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
    ),
  ),
  'HomePageUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A URL with more information about the application, for example the location of your GitHub repository for the application.',
    ),
  ),
  'Labels?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
    ),
  ),
  'LicenseBody?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A local text file that contains the license of the app that matches the spdxLicenseID value of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
    ),
  ),
  'LicenseUrl?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A link to the S3 object that contains the license of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the application that you want to publish.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
    ),
  ),
  'ReadmeBody?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A local text readme file in Markdown language that contains a more detailed description of the application and how it works.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
    ),
  ),
  'ReadmeUrl?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A link to the S3 object in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
    ),
  ),
  'SemanticVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
    ),
  ),
  'SourceCodeArchiveUrl?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
    ),
  ),
  'SourceCodeUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
    ),
  ),
  'SpdxLicenseId?': type(StringSchema).and(
    type('unknown').describe(
      'A valid identifier from <a href="https://spdx.org/licenses/">https://spdx.org/licenses/</a>.',
    ),
  ),
  'TemplateBody?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The local raw packaged AWS SAM template file of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
    ),
  ),
  'TemplateUrl?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A link to the S3 object containing the packaged AWS SAM template of your application.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
    ),
  ),
})

export type CreateApplicationRequest = typeof CreateApplicationRequestSchema.infer

export const CreateApplicationVersionRequestSchema = type({
  'SourceCodeArchiveUrl?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
    ),
  ),
  'SourceCodeUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
    ),
  ),
  'TemplateBody?': type(StringSchema).and(
    type('unknown').describe('The raw packaged AWS SAM template of your application.'),
  ),
  'TemplateUrl?': type(StringSchema).and(
    type('unknown').describe('A link to the packaged AWS SAM template of your application.'),
  ),
})

export type CreateApplicationVersionRequest = typeof CreateApplicationVersionRequestSchema.infer

export const ListOfParameterValueSchema = type(ParameterValueSchema).array()

export type ListOfParameterValue = typeof ListOfParameterValueSchema.infer

export const RollbackConfigurationSchema = type({
  'MonitoringTimeInMinutes?': type(IntegerSchema).and(
    type('unknown').describe(
      'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
    ),
  ),
  'RollbackTriggers?': type(ListOfRollbackTriggerSchema).and(
    type('unknown').describe(
      'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
    ),
  ),
}).describe(
  'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
)

export type RollbackConfiguration = typeof RollbackConfigurationSchema.infer

export const ListOfTagSchema = type(TagSchema).array()

export type ListOfTag = typeof ListOfTagSchema.infer

export const CreateCloudFormationChangeSetRequestSchema = type({
  'Capabilities?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html">AWS::IAM::Group</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM::Policy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html">AWS::Lambda::Permission</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM:Policy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html">AWS::S3::BucketPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html">AWS::SQS::QueuePolicy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html">AWS::SNS:TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don\'t specify\n this parameter for an application that requires capabilities, the call will fail.</p>',
    ),
  ),
  'ChangeSetName?': type(StringSchema).and(
    type('unknown').describe(
      'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
    ),
  ),
  'ClientToken?': type(StringSchema).and(
    type('unknown').describe(
      'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
    ),
  ),
  'NotificationArns?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
    ),
  ),
  'ParameterOverrides?': type(ListOfParameterValueSchema).and(
    type('unknown').describe('A list of parameter values for the parameters of the application.'),
  ),
  'ResourceTypes?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
    ),
  ),
  'RollbackConfiguration?': type(RollbackConfigurationSchema).and(
    type('unknown').describe(
      'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
    ),
  ),
  'SemanticVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
    ),
  ),
  StackName: type(StringSchema).and(
    type('unknown').describe(
      'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
    ),
  ),
  'Tags?': type(ListOfTagSchema).and(
    type('unknown').describe(
      'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
    ),
  ),
  'TemplateId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>',
    ),
  ),
})

export type CreateCloudFormationChangeSetRequest =
  typeof CreateCloudFormationChangeSetRequestSchema.infer

export const CreateCloudFormationTemplateRequestSchema = type({
  'SemanticVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
    ),
  ),
})

export type CreateCloudFormationTemplateRequest =
  typeof CreateCloudFormationTemplateRequestSchema.infer

export const DeleteApplicationRequestSchema = type({})

export type DeleteApplicationRequest = typeof DeleteApplicationRequestSchema.infer

export const GetApplicationPolicyRequestSchema = type({})

export type GetApplicationPolicyRequest = typeof GetApplicationPolicyRequestSchema.infer

export const GetApplicationRequestSchema = type({})

export type GetApplicationRequest = typeof GetApplicationRequestSchema.infer

export const GetCloudFormationTemplateRequestSchema = type({})

export type GetCloudFormationTemplateRequest = typeof GetCloudFormationTemplateRequestSchema.infer

export const MaxItemsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxItems = typeof MaxItemsSchema.infer

export const ListApplicationDependenciesRequestSchema = type({})

export type ListApplicationDependenciesRequest =
  typeof ListApplicationDependenciesRequestSchema.infer

export const ListApplicationVersionsRequestSchema = type({})

export type ListApplicationVersionsRequest = typeof ListApplicationVersionsRequestSchema.infer

export const ListApplicationsRequestSchema = type({})

export type ListApplicationsRequest = typeof ListApplicationsRequestSchema.infer

export const PutApplicationPolicyRequestSchema = type({
  Statements: type(ListOfApplicationPolicyStatementSchema).and(
    type('unknown').describe('An array of policy statements applied to the application.'),
  ),
})

export type PutApplicationPolicyRequest = typeof PutApplicationPolicyRequestSchema.infer

export const UnshareApplicationRequestSchema = type({
  OrganizationId: type(StringSchema).and(
    type('unknown').describe('The AWS Organization ID to unshare the application from.'),
  ),
})

export type UnshareApplicationRequest = typeof UnshareApplicationRequestSchema.infer

export const UpdateApplicationRequestSchema = type({
  'Author?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
    ),
  ),
  'HomePageUrl?': type(StringSchema).and(
    type('unknown').describe(
      'A URL with more information about the application, for example the location of your GitHub repository for the application.',
    ),
  ),
  'Labels?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
    ),
  ),
  'ReadmeBody?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A text readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
    ),
  ),
  'ReadmeUrl?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
    ),
  ),
})

export type UpdateApplicationRequest = typeof UpdateApplicationRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getApplicationsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
      'MaxItems?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListApplicationsResponseSchema['~standard'] },
})

export const postApplicationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      author: type('string').describe(
        '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
      ),
      description: type('string').describe(
        '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
      ),
      'homePageUrl?': type('string').describe(
        'A URL with more information about the application, for example the location of your GitHub repository for the application.',
      ),
      'labels?': type(StringSchema)
        .array()
        .describe(
          '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
        ),
      'licenseBody?': type('string').describe(
        '<p>A local text file that contains the license of the app that matches the spdxLicenseID value of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
      ),
      'licenseUrl?': type('string').describe(
        '<p>A link to the S3 object that contains the license of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
      ),
      name: type('string').describe(
        '<p>The name of the application that you want to publish.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
      ),
      'readmeBody?': type('string').describe(
        '<p>A local text readme file in Markdown language that contains a more detailed description of the application and how it works.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
      ),
      'readmeUrl?': type('string').describe(
        '<p>A link to the S3 object in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
      ),
      'semanticVersion?': type('string').describe(
        '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      ),
      'sourceCodeArchiveUrl?': type('string').describe(
        '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
      ),
      'sourceCodeUrl?': type('string').describe(
        'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
      ),
      'spdxLicenseId?': type('string').describe(
        'A valid identifier from <a href="https://spdx.org/licenses/">https://spdx.org/licenses/</a>.',
      ),
      'templateBody?': type('string').describe(
        '<p>The local raw packaged AWS SAM template file of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
      ),
      'templateUrl?': type('string').describe(
        '<p>A link to the S3 object containing the packaged AWS SAM template of your application.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateApplicationResponseSchema['~standard'] },
})

export const putApplicationsApplicationIdVersionsSemanticVersionHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string', semanticVersion: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'sourceCodeArchiveUrl?': type('string').describe(
        '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
      ),
      'sourceCodeUrl?': type('string').describe(
        'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
      ),
      'templateBody?': type('string').describe(
        'The raw packaged AWS SAM template of your application.',
      ),
      'templateUrl?': type('string').describe(
        'A link to the packaged AWS SAM template of your application.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateApplicationVersionResponseSchema['~standard'] },
})

export const postApplicationsApplicationIdChangesetsHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'capabilities?': type(StringSchema)
        .array()
        .describe(
          '<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html">AWS::IAM::Group</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM::Policy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html">AWS::Lambda::Permission</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM:Policy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html">AWS::S3::BucketPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html">AWS::SQS::QueuePolicy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html">AWS::SNS:TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don\'t specify\n this parameter for an application that requires capabilities, the call will fail.</p>',
        ),
      'changeSetName?': type('string').describe(
        'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      ),
      'clientToken?': type('string').describe(
        'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      ),
      'description?': type('string').describe(
        'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      ),
      'notificationArns?': type(StringSchema)
        .array()
        .describe(
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        ),
      'parameterOverrides?': type(ParameterValueSchema)
        .array()
        .describe('A list of parameter values for the parameters of the application.'),
      'resourceTypes?': type(StringSchema)
        .array()
        .describe(
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        ),
      'rollbackConfiguration?': type({
        'MonitoringTimeInMinutes?': type(IntegerSchema).and(
          type('unknown').describe(
            'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
          ),
        ),
        'RollbackTriggers?': type(ListOfRollbackTriggerSchema).and(
          type('unknown').describe(
            'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
          ),
        ),
      }).describe(
        'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
      ),
      'semanticVersion?': type('string').describe(
        '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      ),
      stackName: type('string').describe(
        'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      ),
      'tags?': type(TagSchema)
        .array()
        .describe(
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        ),
      'templateId?': type('string').describe(
        '<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateCloudFormationChangeSetResponseSchema['~standard'] },
})

export const postApplicationsApplicationIdTemplatesHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'semanticVersion?': type('string').describe(
        '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateCloudFormationTemplateResponseSchema['~standard'] },
})

export const getApplicationsApplicationIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  query: { '~standard': type({ 'semanticVersion?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetApplicationResponseSchema['~standard'] },
})

export const deleteApplicationsApplicationIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchApplicationsApplicationIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'author?': type('string').describe(
        '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
      ),
      'description?': type('string').describe(
        '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
      ),
      'homePageUrl?': type('string').describe(
        'A URL with more information about the application, for example the location of your GitHub repository for the application.',
      ),
      'labels?': type(StringSchema)
        .array()
        .describe(
          '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
        ),
      'readmeBody?': type('string').describe(
        '<p>A text readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
      ),
      'readmeUrl?': type('string').describe(
        '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateApplicationResponseSchema['~standard'] },
})

export const getApplicationsApplicationIdPolicyHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetApplicationPolicyResponseSchema['~standard'] },
})

export const putApplicationsApplicationIdPolicyHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      statements: type(ApplicationPolicyStatementSchema)
        .array()
        .describe('An array of policy statements applied to the application.'),
    })['~standard'],
  },
  response: { '~standard': PutApplicationPolicyResponseSchema['~standard'] },
})

export const getApplicationsApplicationIdTemplatesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string', templateId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCloudFormationTemplateResponseSchema['~standard'] },
})

export const getApplicationsApplicationIdDependenciesHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'maxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
      'semanticVersion?': 'string',
      'MaxItems?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListApplicationDependenciesResponseSchema['~standard'] },
})

export const getApplicationsApplicationIdVersionsHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'maxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
      'MaxItems?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListApplicationVersionsResponseSchema['~standard'] },
})

export const postApplicationsApplicationIdUnshareHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      organizationId: type('string').describe(
        'The AWS Organization ID to unshare the application from.',
      ),
    })['~standard'],
  },
})
