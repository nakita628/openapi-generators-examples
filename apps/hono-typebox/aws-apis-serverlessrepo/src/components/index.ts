import { Type, type Static } from 'typebox'

export const StringSchema = Type.String()

export type String = Static<typeof StringSchema>

export const BooleanSchema = Type.Boolean()

export type Boolean = Static<typeof BooleanSchema>

export const ListOfStringSchema = Type.Array(StringSchema)

export type ListOfString = Static<typeof ListOfStringSchema>

export const IntegerSchema = Type.Integer()

export type Integer = Static<typeof IntegerSchema>

export const ParameterDefinitionSchema = Type.Object(
  {
    AllowedPattern: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A regular expression that represents the patterns to allow for String types.',
        }),
      ]),
    ),
    AllowedValues: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: 'An array containing the list of values allowed for the parameter.',
        }),
      ]),
    ),
    ConstraintDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A string that explains a constraint when the constraint is violated. For example, without a constraint description,\n a parameter that has an allowed pattern of [A-Za-z0-9]+ displays the following error message when the user\n specifies an invalid value:</p><p>\n Malformed input-Parameter MyParameter must match pattern [A-Za-z0-9]+\n </p><p>By adding a constraint description, such as "must contain only uppercase and lowercase letters and numbers," you can display\n the following customized error message:</p><p>\n Malformed input-Parameter MyParameter must contain only uppercase and lowercase letters and numbers.\n </p>',
        }),
      ]),
    ),
    DefaultValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A value of the appropriate type for the template to use if no value is specified when a stack is created.\n If you define constraints for the parameter, you must specify a value that adheres to those constraints.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A string of up to 4,000 characters that describes the parameter.',
        }),
      ]),
    ),
    MaxLength: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'An integer value that determines the largest number of characters that you want to allow for String types.',
        }),
      ]),
    ),
    MaxValue: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'A numeric value that determines the largest numeric value that you want to allow for Number types.',
        }),
      ]),
    ),
    MinLength: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'An integer value that determines the smallest number of characters that you want to allow for String types.',
        }),
      ]),
    ),
    MinValue: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'A numeric value that determines the smallest numeric value that you want to allow for Number types.',
        }),
      ]),
    ),
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the parameter.' })]),
    NoEcho: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether to mask the parameter value whenever anyone makes a call that describes the stack. If you set the\n value to true, the parameter value is masked with asterisks (*****).',
        }),
      ]),
    ),
    ReferencedByResources: Type.Intersect([
      ListOfStringSchema,
      Type.Any({ description: 'A list of AWS SAM resources that use this parameter.' }),
    ]),
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The type of the parameter.</p><p>Valid values: String | Number | List&lt;Number> | CommaDelimitedList\n </p><p>\n String: A literal string.</p><p>For example, users can specify "MyUserName".</p><p>\n Number: An integer or float. AWS CloudFormation validates the parameter value as a number. However, when you use the\n parameter elsewhere in your template (for example, by using the Ref intrinsic function), the parameter value becomes a string.</p><p>For example, users might specify "8888".</p><p>\n List&lt;Number>: An array of integers or floats that are separated by commas. AWS CloudFormation validates the parameter value as numbers. However, when\n you use the parameter elsewhere in your template (for example, by using the Ref intrinsic function), the parameter value becomes a list of strings.</p><p>For example, users might specify "80,20", and then Ref results in ["80","20"].</p><p>\n CommaDelimitedList: An array of literal strings that are separated by commas. The total number of strings should be one more than the total number of commas.\n Also, each member string is space-trimmed.</p><p>For example, users might specify "test,dev,prod", and then Ref results in ["test","dev","prod"].</p>',
        }),
      ]),
    ),
  },
  { description: 'Parameters supported by the application.' },
)

export type ParameterDefinition = Static<typeof ParameterDefinitionSchema>

export const ListOfParameterDefinitionSchema = Type.Array(ParameterDefinitionSchema)

export type ListOfParameterDefinition = Static<typeof ListOfParameterDefinitionSchema>

export const CapabilitySchema = Type.Union(
  [
    Type.Literal('CAPABILITY_IAM'),
    Type.Literal('CAPABILITY_NAMED_IAM'),
    Type.Literal('CAPABILITY_AUTO_EXPAND'),
    Type.Literal('CAPABILITY_RESOURCE_POLICY'),
  ],
  { description: 'Values that must be specified in order to deploy some applications.' },
)

export type Capability = Static<typeof CapabilitySchema>

export const ListOfCapabilitySchema = Type.Array(CapabilitySchema)

export type ListOfCapability = Static<typeof ListOfCapabilitySchema>

export const VersionSchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The application Amazon Resource Name (ARN).' }),
    ]),
    CreationTime: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The date and time this resource was created.' }),
    ]),
    ParameterDefinitions: Type.Intersect([
      ListOfParameterDefinitionSchema,
      Type.Any({ description: 'An array of parameter types supported by the application.' }),
    ]),
    RequiredCapabilities: Type.Intersect([
      ListOfCapabilitySchema,
      Type.Any({
        description:
          '<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html">AWS::IAM::Group</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM::Policy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html">AWS::Lambda::Permission</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM:Policy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html">AWS::S3::BucketPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html">AWS::SQS::QueuePolicy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html">AWS::SNS::TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don\'t specify\n this parameter for an application that requires capabilities, the call will fail.</p>',
      }),
    ]),
    ResourcesSupported: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Whether all of the AWS resources contained in this application are supported in the region\n in which it is being retrieved.',
      }),
    ]),
    SemanticVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      }),
    ]),
    SourceCodeArchiveUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
        }),
      ]),
    ),
    SourceCodeUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
        }),
      ]),
    ),
    TemplateUrl: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A link to the packaged AWS SAM template of your application.' }),
    ]),
  },
  { description: 'Application version details.' },
)

export type Version = Static<typeof VersionSchema>

export const CreateApplicationResponseSchema = Type.Object({
  ApplicationId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The application Amazon Resource Name (ARN).' }),
    ]),
  ),
  Author: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
      }),
    ]),
  ),
  CreationTime: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The date and time this resource was created.' }),
    ]),
  ),
  Description: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
      }),
    ]),
  ),
  HomePageUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A URL with more information about the application, for example the location of your GitHub repository for the application.',
      }),
    ]),
  ),
  IsVerifiedAuthor: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          "Whether the author of this application has been verified. This means means that AWS has made a good faith review, as a reasonable and prudent service provider, of the information provided by the requester and has confirmed that the requester's identity is as claimed.",
      }),
    ]),
  ),
  Labels: Type.Optional(
    Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
      }),
    ]),
  ),
  LicenseUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A link to a license file of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p>',
      }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the application.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
      }),
    ]),
  ),
  ReadmeUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
      }),
    ]),
  ),
  SpdxLicenseId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A valid identifier from https://spdx.org/licenses/.' }),
    ]),
  ),
  VerifiedAuthorUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The URL to the public profile of a verified author. This URL is submitted by the author.',
      }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([
      VersionSchema,
      Type.Any({ description: 'Version information about the application.' }),
    ]),
  ),
})

export type CreateApplicationResponse = Static<typeof CreateApplicationResponseSchema>

export const TooManyRequestsExceptionSchema = Type.Any()

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = Type.Any()

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = Type.Any()

export type InternalServerErrorException = Static<typeof InternalServerErrorExceptionSchema>

export const ConflictExceptionSchema = Type.Any()

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ForbiddenExceptionSchema = Type.Any()

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const CreateApplicationVersionResponseSchema = Type.Object({
  ApplicationId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The application Amazon Resource Name (ARN).' }),
    ]),
  ),
  CreationTime: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The date and time this resource was created.' }),
    ]),
  ),
  ParameterDefinitions: Type.Optional(
    Type.Intersect([
      ListOfParameterDefinitionSchema,
      Type.Any({ description: 'An array of parameter types supported by the application.' }),
    ]),
  ),
  RequiredCapabilities: Type.Optional(
    Type.Intersect([
      ListOfCapabilitySchema,
      Type.Any({
        description:
          '<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html">AWS::IAM::Group</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM::Policy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html">AWS::Lambda::Permission</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM:Policy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html">AWS::S3::BucketPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html">AWS::SQS::QueuePolicy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html">AWS::SNS::TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don\'t specify\n this parameter for an application that requires capabilities, the call will fail.</p>',
      }),
    ]),
  ),
  ResourcesSupported: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Whether all of the AWS resources contained in this application are supported in the region\n in which it is being retrieved.',
      }),
    ]),
  ),
  SemanticVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      }),
    ]),
  ),
  SourceCodeArchiveUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
      }),
    ]),
  ),
  SourceCodeUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
      }),
    ]),
  ),
  TemplateUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A link to the packaged AWS SAM template of your application.' }),
    ]),
  ),
})

export type CreateApplicationVersionResponse = Static<typeof CreateApplicationVersionResponseSchema>

export const CreateCloudFormationChangeSetResponseSchema = Type.Object({
  ApplicationId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The application Amazon Resource Name (ARN).' }),
    ]),
  ),
  ChangeSetId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the change set.</p><p>Length constraints: Minimum length of 1.</p><p>Pattern: ARN:[-a-zA-Z0-9:/]*</p>',
      }),
    ]),
  ),
  SemanticVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      }),
    ]),
  ),
  StackId: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The unique ID of the stack.' })]),
  ),
})

export type CreateCloudFormationChangeSetResponse = Static<
  typeof CreateCloudFormationChangeSetResponseSchema
>

export const ParameterValueSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The key associated with the parameter. If you don't specify a key and value for a particular parameter, AWS CloudFormation\n uses the default value that is specified in your template.",
      }),
    ]),
    Value: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The input value associated with the parameter.' }),
    ]),
  },
  { description: 'Parameter value of the application.' },
)

export type ParameterValue = Static<typeof ParameterValueSchema>

export const RollbackTriggerSchema = Type.Object(
  {
    Arn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackTrigger">RollbackTrigger</a>\n </i> Data Type.',
      }),
    ]),
    Type: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackTrigger">RollbackTrigger</a>\n </i> Data Type.',
      }),
    ]),
  },
  {
    description:
      'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackTrigger">RollbackTrigger</a>\n </i> Data Type.',
  },
)

export type RollbackTrigger = Static<typeof RollbackTriggerSchema>

export const ListOfRollbackTriggerSchema = Type.Array(RollbackTriggerSchema)

export type ListOfRollbackTrigger = Static<typeof ListOfRollbackTriggerSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/Tag">Tag</a>\n </i> Data Type.',
      }),
    ]),
    Value: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/Tag">\n Tag</a>\n </i>\n Data Type.',
      }),
    ]),
  },
  {
    description:
      'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/Tag">Tag</a>\n </i> Data Type.',
  },
)

export type Tag = Static<typeof TagSchema>

export const StatusSchema = Type.Union([
  Type.Literal('PREPARING'),
  Type.Literal('ACTIVE'),
  Type.Literal('EXPIRED'),
])

export type Status = Static<typeof StatusSchema>

export const CreateCloudFormationTemplateResponseSchema = Type.Object({
  ApplicationId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The application Amazon Resource Name (ARN).' }),
    ]),
  ),
  CreationTime: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The date and time this resource was created.' }),
    ]),
  ),
  ExpirationTime: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The date and time this template expires. Templates\n expire 1 hour after creation.',
      }),
    ]),
  ),
  SemanticVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      }),
    ]),
  ),
  Status: Type.Optional(
    Type.Intersect([
      StatusSchema,
      Type.Any({
        description:
          '<p>Status of the template creation workflow.</p><p>Possible values: PREPARING | ACTIVE | EXPIRED\n </p>',
      }),
    ]),
  ),
  TemplateId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>',
      }),
    ]),
  ),
  TemplateUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A link to the template that can be used to deploy the application using\n AWS CloudFormation.',
      }),
    ]),
  ),
})

export type CreateCloudFormationTemplateResponse = Static<
  typeof CreateCloudFormationTemplateResponseSchema
>

export const NotFoundExceptionSchema = Type.Any()

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const GetApplicationResponseSchema = Type.Object({
  ApplicationId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The application Amazon Resource Name (ARN).' }),
    ]),
  ),
  Author: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
      }),
    ]),
  ),
  CreationTime: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The date and time this resource was created.' }),
    ]),
  ),
  Description: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
      }),
    ]),
  ),
  HomePageUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A URL with more information about the application, for example the location of your GitHub repository for the application.',
      }),
    ]),
  ),
  IsVerifiedAuthor: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          "Whether the author of this application has been verified. This means means that AWS has made a good faith review, as a reasonable and prudent service provider, of the information provided by the requester and has confirmed that the requester's identity is as claimed.",
      }),
    ]),
  ),
  Labels: Type.Optional(
    Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
      }),
    ]),
  ),
  LicenseUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A link to a license file of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p>',
      }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the application.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
      }),
    ]),
  ),
  ReadmeUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
      }),
    ]),
  ),
  SpdxLicenseId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A valid identifier from https://spdx.org/licenses/.' }),
    ]),
  ),
  VerifiedAuthorUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The URL to the public profile of a verified author. This URL is submitted by the author.',
      }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([
      VersionSchema,
      Type.Any({ description: 'Version information about the application.' }),
    ]),
  ),
})

export type GetApplicationResponse = Static<typeof GetApplicationResponseSchema>

export const ApplicationPolicyStatementSchema = Type.Object(
  {
    Actions: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'For the list of actions supported for this operation, see <a href="https://docs.aws.amazon.com/serverlessrepo/latest/devguide/access-control-resource-based.html#application-permissions">Application \n Permissions</a>.',
      }),
    ]),
    PrincipalOrgIDs: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'An array of PrinciplalOrgIDs, which corresponds to AWS IAM <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#principal-org-id">aws:PrincipalOrgID</a> global condition key.',
        }),
      ]),
    ),
    Principals: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description: 'An array of AWS account IDs, or * to make the application public.',
      }),
    ]),
    StatementId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A unique ID for the statement.' })]),
    ),
  },
  { description: 'Policy statement applied to the application.' },
)

export type ApplicationPolicyStatement = Static<typeof ApplicationPolicyStatementSchema>

export const ListOfApplicationPolicyStatementSchema = Type.Array(ApplicationPolicyStatementSchema)

export type ListOfApplicationPolicyStatement = Static<typeof ListOfApplicationPolicyStatementSchema>

export const GetApplicationPolicyResponseSchema = Type.Object({
  Statements: Type.Optional(
    Type.Intersect([
      ListOfApplicationPolicyStatementSchema,
      Type.Any({ description: 'An array of policy statements applied to the application.' }),
    ]),
  ),
})

export type GetApplicationPolicyResponse = Static<typeof GetApplicationPolicyResponseSchema>

export const GetCloudFormationTemplateResponseSchema = Type.Object({
  ApplicationId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The application Amazon Resource Name (ARN).' }),
    ]),
  ),
  CreationTime: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The date and time this resource was created.' }),
    ]),
  ),
  ExpirationTime: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The date and time this template expires. Templates\n expire 1 hour after creation.',
      }),
    ]),
  ),
  SemanticVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      }),
    ]),
  ),
  Status: Type.Optional(
    Type.Intersect([
      StatusSchema,
      Type.Any({
        description:
          '<p>Status of the template creation workflow.</p><p>Possible values: PREPARING | ACTIVE | EXPIRED\n </p>',
      }),
    ]),
  ),
  TemplateId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>',
      }),
    ]),
  ),
  TemplateUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A link to the template that can be used to deploy the application using\n AWS CloudFormation.',
      }),
    ]),
  ),
})

export type GetCloudFormationTemplateResponse = Static<
  typeof GetCloudFormationTemplateResponseSchema
>

export const ApplicationDependencySummarySchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the nested application.' }),
    ]),
    SemanticVersion: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The semantic version of the nested application.' }),
    ]),
  },
  { description: 'A nested application summary.' },
)

export type ApplicationDependencySummary = Static<typeof ApplicationDependencySummarySchema>

export const ListOfApplicationDependencySummarySchema = Type.Array(
  ApplicationDependencySummarySchema,
)

export type ListOfApplicationDependencySummary = Static<
  typeof ListOfApplicationDependencySummarySchema
>

export const ListApplicationDependenciesResponseSchema = Type.Object({
  Dependencies: Type.Optional(
    Type.Intersect([
      ListOfApplicationDependencySummarySchema,
      Type.Any({ description: 'An array of application summaries nested in the application.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The token to request the next page of results.' }),
    ]),
  ),
})

export type ListApplicationDependenciesResponse = Static<
  typeof ListApplicationDependenciesResponseSchema
>

export const VersionSummarySchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The application Amazon Resource Name (ARN).' }),
    ]),
    CreationTime: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The date and time this resource was created.' }),
    ]),
    SemanticVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      }),
    ]),
    SourceCodeUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
        }),
      ]),
    ),
  },
  { description: 'An application version summary.' },
)

export type VersionSummary = Static<typeof VersionSummarySchema>

export const ListOfVersionSummarySchema = Type.Array(VersionSummarySchema)

export type ListOfVersionSummary = Static<typeof ListOfVersionSummarySchema>

export const ListApplicationVersionsResponseSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The token to request the next page of results.' }),
    ]),
  ),
  Versions: Type.Optional(
    Type.Intersect([
      ListOfVersionSummarySchema,
      Type.Any({ description: 'An array of version summaries for the application.' }),
    ]),
  ),
})

export type ListApplicationVersionsResponse = Static<typeof ListApplicationVersionsResponseSchema>

export const ApplicationSummarySchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The application Amazon Resource Name (ARN).' }),
    ]),
    Author: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
      }),
    ]),
    CreationTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The date and time this resource was created.' }),
      ]),
    ),
    Description: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
      }),
    ]),
    HomePageUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A URL with more information about the application, for example the location of your GitHub repository for the application.',
        }),
      ]),
    ),
    Labels: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the application.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
      }),
    ]),
    SpdxLicenseId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A valid identifier from <a href="https://spdx.org/licenses/">https://spdx.org/licenses/</a>.',
        }),
      ]),
    ),
  },
  { description: 'Summary of details about the application.' },
)

export type ApplicationSummary = Static<typeof ApplicationSummarySchema>

export const ListOfApplicationSummarySchema = Type.Array(ApplicationSummarySchema)

export type ListOfApplicationSummary = Static<typeof ListOfApplicationSummarySchema>

export const ListApplicationsResponseSchema = Type.Object({
  Applications: Type.Optional(
    Type.Intersect([
      ListOfApplicationSummarySchema,
      Type.Any({ description: 'An array of application summaries.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The token to request the next page of results.' }),
    ]),
  ),
})

export type ListApplicationsResponse = Static<typeof ListApplicationsResponseSchema>

export const PutApplicationPolicyResponseSchema = Type.Object({
  Statements: Type.Optional(
    Type.Intersect([
      ListOfApplicationPolicyStatementSchema,
      Type.Any({ description: 'An array of policy statements applied to the application.' }),
    ]),
  ),
})

export type PutApplicationPolicyResponse = Static<typeof PutApplicationPolicyResponseSchema>

export const UpdateApplicationResponseSchema = Type.Object({
  ApplicationId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The application Amazon Resource Name (ARN).' }),
    ]),
  ),
  Author: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
      }),
    ]),
  ),
  CreationTime: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The date and time this resource was created.' }),
    ]),
  ),
  Description: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
      }),
    ]),
  ),
  HomePageUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A URL with more information about the application, for example the location of your GitHub repository for the application.',
      }),
    ]),
  ),
  IsVerifiedAuthor: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          "Whether the author of this application has been verified. This means means that AWS has made a good faith review, as a reasonable and prudent service provider, of the information provided by the requester and has confirmed that the requester's identity is as claimed.",
      }),
    ]),
  ),
  Labels: Type.Optional(
    Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
      }),
    ]),
  ),
  LicenseUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A link to a license file of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p>',
      }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the application.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
      }),
    ]),
  ),
  ReadmeUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
      }),
    ]),
  ),
  SpdxLicenseId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A valid identifier from https://spdx.org/licenses/.' }),
    ]),
  ),
  VerifiedAuthorUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The URL to the public profile of a verified author. This URL is submitted by the author.',
      }),
    ]),
  ),
  Version: Type.Optional(
    Type.Intersect([
      VersionSchema,
      Type.Any({ description: 'Version information about the application.' }),
    ]),
  ),
})

export type UpdateApplicationResponse = Static<typeof UpdateApplicationResponseSchema>

export const CreateApplicationRequestSchema = Type.Object({
  Author: Type.Intersect([
    StringSchema,
    Type.Any({
      description:
        '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
    }),
  ]),
  Description: Type.Intersect([
    StringSchema,
    Type.Any({
      description:
        '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
    }),
  ]),
  HomePageUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A URL with more information about the application, for example the location of your GitHub repository for the application.',
      }),
    ]),
  ),
  Labels: Type.Optional(
    Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
      }),
    ]),
  ),
  LicenseBody: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A local text file that contains the license of the app that matches the spdxLicenseID value of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
      }),
    ]),
  ),
  LicenseUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A link to the S3 object that contains the license of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
      }),
    ]),
  ),
  Name: Type.Intersect([
    StringSchema,
    Type.Any({
      description:
        '<p>The name of the application that you want to publish.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
    }),
  ]),
  ReadmeBody: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A local text readme file in Markdown language that contains a more detailed description of the application and how it works.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
      }),
    ]),
  ),
  ReadmeUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A link to the S3 object in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
      }),
    ]),
  ),
  SemanticVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      }),
    ]),
  ),
  SourceCodeArchiveUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
      }),
    ]),
  ),
  SourceCodeUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
      }),
    ]),
  ),
  SpdxLicenseId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A valid identifier from <a href="https://spdx.org/licenses/">https://spdx.org/licenses/</a>.',
      }),
    ]),
  ),
  TemplateBody: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The local raw packaged AWS SAM template file of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
      }),
    ]),
  ),
  TemplateUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A link to the S3 object containing the packaged AWS SAM template of your application.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
      }),
    ]),
  ),
})

export type CreateApplicationRequest = Static<typeof CreateApplicationRequestSchema>

export const CreateApplicationVersionRequestSchema = Type.Object({
  SourceCodeArchiveUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
      }),
    ]),
  ),
  SourceCodeUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
      }),
    ]),
  ),
  TemplateBody: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The raw packaged AWS SAM template of your application.' }),
    ]),
  ),
  TemplateUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A link to the packaged AWS SAM template of your application.' }),
    ]),
  ),
})

export type CreateApplicationVersionRequest = Static<typeof CreateApplicationVersionRequestSchema>

export const ListOfParameterValueSchema = Type.Array(ParameterValueSchema)

export type ListOfParameterValue = Static<typeof ListOfParameterValueSchema>

export const RollbackConfigurationSchema = Type.Object(
  {
    MonitoringTimeInMinutes: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
        }),
      ]),
    ),
    RollbackTriggers: Type.Optional(
      Type.Intersect([
        ListOfRollbackTriggerSchema,
        Type.Any({
          description:
            'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
        }),
      ]),
    ),
  },
  {
    description:
      'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
  },
)

export type RollbackConfiguration = Static<typeof RollbackConfigurationSchema>

export const ListOfTagSchema = Type.Array(TagSchema)

export type ListOfTag = Static<typeof ListOfTagSchema>

export const CreateCloudFormationChangeSetRequestSchema = Type.Object({
  Capabilities: Type.Optional(
    Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          '<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html">AWS::IAM::Group</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM::Policy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html">AWS::Lambda::Permission</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM:Policy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html">AWS::S3::BucketPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html">AWS::SQS::QueuePolicy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html">AWS::SNS:TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don\'t specify\n this parameter for an application that requires capabilities, the call will fail.</p>',
      }),
    ]),
  ),
  ChangeSetName: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      }),
    ]),
  ),
  ClientToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      }),
    ]),
  ),
  Description: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      }),
    ]),
  ),
  NotificationArns: Type.Optional(
    Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      }),
    ]),
  ),
  ParameterOverrides: Type.Optional(
    Type.Intersect([
      ListOfParameterValueSchema,
      Type.Any({
        description: 'A list of parameter values for the parameters of the application.',
      }),
    ]),
  ),
  ResourceTypes: Type.Optional(
    Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      }),
    ]),
  ),
  RollbackConfiguration: Type.Optional(
    Type.Intersect([
      RollbackConfigurationSchema,
      Type.Any({
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      }),
    ]),
  ),
  SemanticVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      }),
    ]),
  ),
  StackName: Type.Intersect([
    StringSchema,
    Type.Any({
      description:
        'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
    }),
  ]),
  Tags: Type.Optional(
    Type.Intersect([
      ListOfTagSchema,
      Type.Any({
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      }),
    ]),
  ),
  TemplateId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>',
      }),
    ]),
  ),
})

export type CreateCloudFormationChangeSetRequest = Static<
  typeof CreateCloudFormationChangeSetRequestSchema
>

export const CreateCloudFormationTemplateRequestSchema = Type.Object({
  SemanticVersion: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      }),
    ]),
  ),
})

export type CreateCloudFormationTemplateRequest = Static<
  typeof CreateCloudFormationTemplateRequestSchema
>

export const DeleteApplicationRequestSchema = Type.Object({})

export type DeleteApplicationRequest = Static<typeof DeleteApplicationRequestSchema>

export const GetApplicationPolicyRequestSchema = Type.Object({})

export type GetApplicationPolicyRequest = Static<typeof GetApplicationPolicyRequestSchema>

export const GetApplicationRequestSchema = Type.Object({})

export type GetApplicationRequest = Static<typeof GetApplicationRequestSchema>

export const GetCloudFormationTemplateRequestSchema = Type.Object({})

export type GetCloudFormationTemplateRequest = Static<typeof GetCloudFormationTemplateRequestSchema>

export const MaxItemsSchema = Type.Integer({ minimum: 1, maximum: 100 })

export type MaxItems = Static<typeof MaxItemsSchema>

export const ListApplicationDependenciesRequestSchema = Type.Object({})

export type ListApplicationDependenciesRequest = Static<
  typeof ListApplicationDependenciesRequestSchema
>

export const ListApplicationVersionsRequestSchema = Type.Object({})

export type ListApplicationVersionsRequest = Static<typeof ListApplicationVersionsRequestSchema>

export const ListApplicationsRequestSchema = Type.Object({})

export type ListApplicationsRequest = Static<typeof ListApplicationsRequestSchema>

export const PutApplicationPolicyRequestSchema = Type.Object({
  Statements: Type.Intersect([
    ListOfApplicationPolicyStatementSchema,
    Type.Any({ description: 'An array of policy statements applied to the application.' }),
  ]),
})

export type PutApplicationPolicyRequest = Static<typeof PutApplicationPolicyRequestSchema>

export const UnshareApplicationRequestSchema = Type.Object({
  OrganizationId: Type.Intersect([
    StringSchema,
    Type.Any({ description: 'The AWS Organization ID to unshare the application from.' }),
  ]),
})

export type UnshareApplicationRequest = Static<typeof UnshareApplicationRequestSchema>

export const UpdateApplicationRequestSchema = Type.Object({
  Author: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
      }),
    ]),
  ),
  Description: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
      }),
    ]),
  ),
  HomePageUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A URL with more information about the application, for example the location of your GitHub repository for the application.',
      }),
    ]),
  ),
  Labels: Type.Optional(
    Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
      }),
    ]),
  ),
  ReadmeBody: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A text readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
      }),
    ]),
  ),
  ReadmeUrl: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
      }),
    ]),
  ),
})

export type UpdateApplicationRequest = Static<typeof UpdateApplicationRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
