import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const ListOfStringSchema = z.array(StringSchema)

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const ParameterDefinitionSchema = z
  .object({
    AllowedPattern: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A regular expression that represents the patterns to allow for String types.',
          }),
      )
      .exactOptional(),
    AllowedValues: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description: 'An array containing the list of values allowed for the parameter.',
          }),
      )
      .exactOptional(),
    ConstraintDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A string that explains a constraint when the constraint is violated. For example, without a constraint description,\n a parameter that has an allowed pattern of [A-Za-z0-9]+ displays the following error message when the user\n specifies an invalid value:</p><p>\n Malformed input-Parameter MyParameter must match pattern [A-Za-z0-9]+\n </p><p>By adding a constraint description, such as "must contain only uppercase and lowercase letters and numbers," you can display\n the following customized error message:</p><p>\n Malformed input-Parameter MyParameter must contain only uppercase and lowercase letters and numbers.\n </p>',
          }),
      )
      .exactOptional(),
    DefaultValue: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A value of the appropriate type for the template to use if no value is specified when a stack is created.\n If you define constraints for the parameter, you must specify a value that adheres to those constraints.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A string of up to 4,000 characters that describes the parameter.',
          }),
      )
      .exactOptional(),
    MaxLength: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'An integer value that determines the largest number of characters that you want to allow for String types.',
          }),
      )
      .exactOptional(),
    MaxValue: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'A numeric value that determines the largest numeric value that you want to allow for Number types.',
          }),
      )
      .exactOptional(),
    MinLength: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'An integer value that determines the smallest number of characters that you want to allow for String types.',
          }),
      )
      .exactOptional(),
    MinValue: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'A numeric value that determines the smallest numeric value that you want to allow for Number types.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the parameter.' })),
    NoEcho: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether to mask the parameter value whenever anyone makes a call that describes the stack. If you set the\n value to true, the parameter value is masked with asterisks (*****).',
          }),
      )
      .exactOptional(),
    ReferencedByResources: z.intersection(
      ListOfStringSchema,
      z.any().meta({ description: 'A list of AWS SAM resources that use this parameter.' }),
    ),
    Type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of the parameter.</p><p>Valid values: String | Number | List&lt;Number> | CommaDelimitedList\n </p><p>\n String: A literal string.</p><p>For example, users can specify "MyUserName".</p><p>\n Number: An integer or float. AWS CloudFormation validates the parameter value as a number. However, when you use the\n parameter elsewhere in your template (for example, by using the Ref intrinsic function), the parameter value becomes a string.</p><p>For example, users might specify "8888".</p><p>\n List&lt;Number>: An array of integers or floats that are separated by commas. AWS CloudFormation validates the parameter value as numbers. However, when\n you use the parameter elsewhere in your template (for example, by using the Ref intrinsic function), the parameter value becomes a list of strings.</p><p>For example, users might specify "80,20", and then Ref results in ["80","20"].</p><p>\n CommaDelimitedList: An array of literal strings that are separated by commas. The total number of strings should be one more than the total number of commas.\n Also, each member string is space-trimmed.</p><p>For example, users might specify "test,dev,prod", and then Ref results in ["test","dev","prod"].</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Parameters supported by the application.' })

export type ParameterDefinition = z.infer<typeof ParameterDefinitionSchema>

export const ListOfParameterDefinitionSchema = z.array(ParameterDefinitionSchema)

export type ListOfParameterDefinition = z.infer<typeof ListOfParameterDefinitionSchema>

export const CapabilitySchema = z
  .enum([
    'CAPABILITY_IAM',
    'CAPABILITY_NAMED_IAM',
    'CAPABILITY_AUTO_EXPAND',
    'CAPABILITY_RESOURCE_POLICY',
  ])
  .meta({ description: 'Values that must be specified in order to deploy some applications.' })

export type Capability = z.infer<typeof CapabilitySchema>

export const ListOfCapabilitySchema = z.array(CapabilitySchema)

export type ListOfCapability = z.infer<typeof ListOfCapabilitySchema>

export const VersionSchema = z
  .object({
    ApplicationId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The application Amazon Resource Name (ARN).' }),
    ),
    CreationTime: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time this resource was created.' }),
    ),
    ParameterDefinitions: z.intersection(
      ListOfParameterDefinitionSchema,
      z.any().meta({ description: 'An array of parameter types supported by the application.' }),
    ),
    RequiredCapabilities: z.intersection(
      ListOfCapabilitySchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html">AWS::IAM::Group</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM::Policy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html">AWS::Lambda::Permission</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM:Policy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html">AWS::S3::BucketPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html">AWS::SQS::QueuePolicy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html">AWS::SNS::TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don\'t specify\n this parameter for an application that requires capabilities, the call will fail.</p>',
        }),
    ),
    ResourcesSupported: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Whether all of the AWS resources contained in this application are supported in the region\n in which it is being retrieved.',
        }),
    ),
    SemanticVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
        }),
    ),
    SourceCodeArchiveUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
          }),
      )
      .exactOptional(),
    SourceCodeUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
          }),
      )
      .exactOptional(),
    TemplateUrl: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A link to the packaged AWS SAM template of your application.' }),
    ),
  })
  .meta({ description: 'Application version details.' })

export type Version = z.infer<typeof VersionSchema>

export const CreateApplicationResponseSchema = z.object({
  ApplicationId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The application Amazon Resource Name (ARN).' }),
    )
    .exactOptional(),
  Author: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time this resource was created.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
        }),
    )
    .exactOptional(),
  HomePageUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A URL with more information about the application, for example the location of your GitHub repository for the application.',
        }),
    )
    .exactOptional(),
  IsVerifiedAuthor: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Whether the author of this application has been verified. This means means that AWS has made a good faith review, as a reasonable and prudent service provider, of the information provided by the requester and has confirmed that the requester's identity is as claimed.",
        }),
    )
    .exactOptional(),
  Labels: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
        }),
    )
    .exactOptional(),
  LicenseUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A link to a license file of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p>',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the application.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
        }),
    )
    .exactOptional(),
  ReadmeUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
        }),
    )
    .exactOptional(),
  SpdxLicenseId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A valid identifier from https://spdx.org/licenses/.' }),
    )
    .exactOptional(),
  VerifiedAuthorUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The URL to the public profile of a verified author. This URL is submitted by the author.',
        }),
    )
    .exactOptional(),
  Version: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'Version information about the application.' }),
    )
    .exactOptional(),
})

export type CreateApplicationResponse = z.infer<typeof CreateApplicationResponseSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = z.any()

export type InternalServerErrorException = z.infer<typeof InternalServerErrorExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ForbiddenExceptionSchema = z.any()

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const CreateApplicationVersionResponseSchema = z.object({
  ApplicationId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The application Amazon Resource Name (ARN).' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time this resource was created.' }),
    )
    .exactOptional(),
  ParameterDefinitions: z
    .intersection(
      ListOfParameterDefinitionSchema,
      z.any().meta({ description: 'An array of parameter types supported by the application.' }),
    )
    .exactOptional(),
  RequiredCapabilities: z
    .intersection(
      ListOfCapabilitySchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html">AWS::IAM::Group</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM::Policy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html">AWS::Lambda::Permission</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM:Policy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html">AWS::S3::BucketPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html">AWS::SQS::QueuePolicy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html">AWS::SNS::TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don\'t specify\n this parameter for an application that requires capabilities, the call will fail.</p>',
        }),
    )
    .exactOptional(),
  ResourcesSupported: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Whether all of the AWS resources contained in this application are supported in the region\n in which it is being retrieved.',
        }),
    )
    .exactOptional(),
  SemanticVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
        }),
    )
    .exactOptional(),
  SourceCodeArchiveUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
        }),
    )
    .exactOptional(),
  SourceCodeUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
        }),
    )
    .exactOptional(),
  TemplateUrl: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A link to the packaged AWS SAM template of your application.' }),
    )
    .exactOptional(),
})

export type CreateApplicationVersionResponse = z.infer<
  typeof CreateApplicationVersionResponseSchema
>

export const CreateCloudFormationChangeSetResponseSchema = z.object({
  ApplicationId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The application Amazon Resource Name (ARN).' }),
    )
    .exactOptional(),
  ChangeSetId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the change set.</p><p>Length constraints: Minimum length of 1.</p><p>Pattern: ARN:[-a-zA-Z0-9:/]*</p>',
        }),
    )
    .exactOptional(),
  SemanticVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
        }),
    )
    .exactOptional(),
  StackId: z
    .intersection(StringSchema, z.any().meta({ description: 'The unique ID of the stack.' }))
    .exactOptional(),
})

export type CreateCloudFormationChangeSetResponse = z.infer<
  typeof CreateCloudFormationChangeSetResponseSchema
>

export const ParameterValueSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The key associated with the parameter. If you don't specify a key and value for a particular parameter, AWS CloudFormation\n uses the default value that is specified in your template.",
        }),
    ),
    Value: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The input value associated with the parameter.' }),
    ),
  })
  .meta({ description: 'Parameter value of the application.' })

export type ParameterValue = z.infer<typeof ParameterValueSchema>

export const RollbackTriggerSchema = z
  .object({
    Arn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackTrigger">RollbackTrigger</a>\n </i> Data Type.',
        }),
    ),
    Type: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackTrigger">RollbackTrigger</a>\n </i> Data Type.',
        }),
    ),
  })
  .meta({
    description:
      'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackTrigger">RollbackTrigger</a>\n </i> Data Type.',
  })

export type RollbackTrigger = z.infer<typeof RollbackTriggerSchema>

export const ListOfRollbackTriggerSchema = z.array(RollbackTriggerSchema)

export type ListOfRollbackTrigger = z.infer<typeof ListOfRollbackTriggerSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/Tag">Tag</a>\n </i> Data Type.',
        }),
    ),
    Value: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/Tag">\n Tag</a>\n </i>\n Data Type.',
        }),
    ),
  })
  .meta({
    description:
      'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/Tag">Tag</a>\n </i> Data Type.',
  })

export type Tag = z.infer<typeof TagSchema>

export const StatusSchema = z.enum(['PREPARING', 'ACTIVE', 'EXPIRED'])

export type Status = z.infer<typeof StatusSchema>

export const CreateCloudFormationTemplateResponseSchema = z.object({
  ApplicationId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The application Amazon Resource Name (ARN).' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time this resource was created.' }),
    )
    .exactOptional(),
  ExpirationTime: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The date and time this template expires. Templates\n expire 1 hour after creation.',
        }),
    )
    .exactOptional(),
  SemanticVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>Status of the template creation workflow.</p><p>Possible values: PREPARING | ACTIVE | EXPIRED\n </p>',
        }),
    )
    .exactOptional(),
  TemplateId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>',
        }),
    )
    .exactOptional(),
  TemplateUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A link to the template that can be used to deploy the application using\n AWS CloudFormation.',
        }),
    )
    .exactOptional(),
})

export type CreateCloudFormationTemplateResponse = z.infer<
  typeof CreateCloudFormationTemplateResponseSchema
>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const GetApplicationResponseSchema = z.object({
  ApplicationId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The application Amazon Resource Name (ARN).' }),
    )
    .exactOptional(),
  Author: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time this resource was created.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
        }),
    )
    .exactOptional(),
  HomePageUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A URL with more information about the application, for example the location of your GitHub repository for the application.',
        }),
    )
    .exactOptional(),
  IsVerifiedAuthor: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Whether the author of this application has been verified. This means means that AWS has made a good faith review, as a reasonable and prudent service provider, of the information provided by the requester and has confirmed that the requester's identity is as claimed.",
        }),
    )
    .exactOptional(),
  Labels: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
        }),
    )
    .exactOptional(),
  LicenseUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A link to a license file of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p>',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the application.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
        }),
    )
    .exactOptional(),
  ReadmeUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
        }),
    )
    .exactOptional(),
  SpdxLicenseId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A valid identifier from https://spdx.org/licenses/.' }),
    )
    .exactOptional(),
  VerifiedAuthorUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The URL to the public profile of a verified author. This URL is submitted by the author.',
        }),
    )
    .exactOptional(),
  Version: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'Version information about the application.' }),
    )
    .exactOptional(),
})

export type GetApplicationResponse = z.infer<typeof GetApplicationResponseSchema>

export const ApplicationPolicyStatementSchema = z
  .object({
    Actions: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'For the list of actions supported for this operation, see <a href="https://docs.aws.amazon.com/serverlessrepo/latest/devguide/access-control-resource-based.html#application-permissions">Application \n Permissions</a>.',
        }),
    ),
    PrincipalOrgIDs: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'An array of PrinciplalOrgIDs, which corresponds to AWS IAM <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#principal-org-id">aws:PrincipalOrgID</a> global condition key.',
          }),
      )
      .exactOptional(),
    Principals: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({ description: 'An array of AWS account IDs, or * to make the application public.' }),
    ),
    StatementId: z
      .intersection(StringSchema, z.any().meta({ description: 'A unique ID for the statement.' }))
      .exactOptional(),
  })
  .meta({ description: 'Policy statement applied to the application.' })

export type ApplicationPolicyStatement = z.infer<typeof ApplicationPolicyStatementSchema>

export const ListOfApplicationPolicyStatementSchema = z.array(ApplicationPolicyStatementSchema)

export type ListOfApplicationPolicyStatement = z.infer<
  typeof ListOfApplicationPolicyStatementSchema
>

export const GetApplicationPolicyResponseSchema = z.object({
  Statements: z
    .intersection(
      ListOfApplicationPolicyStatementSchema,
      z.any().meta({ description: 'An array of policy statements applied to the application.' }),
    )
    .exactOptional(),
})

export type GetApplicationPolicyResponse = z.infer<typeof GetApplicationPolicyResponseSchema>

export const GetCloudFormationTemplateResponseSchema = z.object({
  ApplicationId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The application Amazon Resource Name (ARN).' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time this resource was created.' }),
    )
    .exactOptional(),
  ExpirationTime: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The date and time this template expires. Templates\n expire 1 hour after creation.',
        }),
    )
    .exactOptional(),
  SemanticVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>Status of the template creation workflow.</p><p>Possible values: PREPARING | ACTIVE | EXPIRED\n </p>',
        }),
    )
    .exactOptional(),
  TemplateId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>',
        }),
    )
    .exactOptional(),
  TemplateUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A link to the template that can be used to deploy the application using\n AWS CloudFormation.',
        }),
    )
    .exactOptional(),
})

export type GetCloudFormationTemplateResponse = z.infer<
  typeof GetCloudFormationTemplateResponseSchema
>

export const ApplicationDependencySummarySchema = z
  .object({
    ApplicationId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the nested application.' }),
    ),
    SemanticVersion: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The semantic version of the nested application.' }),
    ),
  })
  .meta({ description: 'A nested application summary.' })

export type ApplicationDependencySummary = z.infer<typeof ApplicationDependencySummarySchema>

export const ListOfApplicationDependencySummarySchema = z.array(ApplicationDependencySummarySchema)

export type ListOfApplicationDependencySummary = z.infer<
  typeof ListOfApplicationDependencySummarySchema
>

export const ListApplicationDependenciesResponseSchema = z.object({
  Dependencies: z
    .intersection(
      ListOfApplicationDependencySummarySchema,
      z.any().meta({ description: 'An array of application summaries nested in the application.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The token to request the next page of results.' }),
    )
    .exactOptional(),
})

export type ListApplicationDependenciesResponse = z.infer<
  typeof ListApplicationDependenciesResponseSchema
>

export const VersionSummarySchema = z
  .object({
    ApplicationId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The application Amazon Resource Name (ARN).' }),
    ),
    CreationTime: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time this resource was created.' }),
    ),
    SemanticVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
        }),
    ),
    SourceCodeUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An application version summary.' })

export type VersionSummary = z.infer<typeof VersionSummarySchema>

export const ListOfVersionSummarySchema = z.array(VersionSummarySchema)

export type ListOfVersionSummary = z.infer<typeof ListOfVersionSummarySchema>

export const ListApplicationVersionsResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The token to request the next page of results.' }),
    )
    .exactOptional(),
  Versions: z
    .intersection(
      ListOfVersionSummarySchema,
      z.any().meta({ description: 'An array of version summaries for the application.' }),
    )
    .exactOptional(),
})

export type ListApplicationVersionsResponse = z.infer<typeof ListApplicationVersionsResponseSchema>

export const ApplicationSummarySchema = z
  .object({
    ApplicationId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The application Amazon Resource Name (ARN).' }),
    ),
    Author: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
        }),
    ),
    CreationTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The date and time this resource was created.' }),
      )
      .exactOptional(),
    Description: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
        }),
    ),
    HomePageUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A URL with more information about the application, for example the location of your GitHub repository for the application.',
          }),
      )
      .exactOptional(),
    Labels: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the application.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
        }),
    ),
    SpdxLicenseId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A valid identifier from <a href="https://spdx.org/licenses/">https://spdx.org/licenses/</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary of details about the application.' })

export type ApplicationSummary = z.infer<typeof ApplicationSummarySchema>

export const ListOfApplicationSummarySchema = z.array(ApplicationSummarySchema)

export type ListOfApplicationSummary = z.infer<typeof ListOfApplicationSummarySchema>

export const ListApplicationsResponseSchema = z.object({
  Applications: z
    .intersection(
      ListOfApplicationSummarySchema,
      z.any().meta({ description: 'An array of application summaries.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The token to request the next page of results.' }),
    )
    .exactOptional(),
})

export type ListApplicationsResponse = z.infer<typeof ListApplicationsResponseSchema>

export const PutApplicationPolicyResponseSchema = z.object({
  Statements: z
    .intersection(
      ListOfApplicationPolicyStatementSchema,
      z.any().meta({ description: 'An array of policy statements applied to the application.' }),
    )
    .exactOptional(),
})

export type PutApplicationPolicyResponse = z.infer<typeof PutApplicationPolicyResponseSchema>

export const UpdateApplicationResponseSchema = z.object({
  ApplicationId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The application Amazon Resource Name (ARN).' }),
    )
    .exactOptional(),
  Author: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The date and time this resource was created.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
        }),
    )
    .exactOptional(),
  HomePageUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A URL with more information about the application, for example the location of your GitHub repository for the application.',
        }),
    )
    .exactOptional(),
  IsVerifiedAuthor: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Whether the author of this application has been verified. This means means that AWS has made a good faith review, as a reasonable and prudent service provider, of the information provided by the requester and has confirmed that the requester's identity is as claimed.",
        }),
    )
    .exactOptional(),
  Labels: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
        }),
    )
    .exactOptional(),
  LicenseUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A link to a license file of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p>',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the application.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
        }),
    )
    .exactOptional(),
  ReadmeUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
        }),
    )
    .exactOptional(),
  SpdxLicenseId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A valid identifier from https://spdx.org/licenses/.' }),
    )
    .exactOptional(),
  VerifiedAuthorUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The URL to the public profile of a verified author. This URL is submitted by the author.',
        }),
    )
    .exactOptional(),
  Version: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'Version information about the application.' }),
    )
    .exactOptional(),
})

export type UpdateApplicationResponse = z.infer<typeof UpdateApplicationResponseSchema>

export const CreateApplicationRequestSchema = z.object({
  Author: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
      }),
  ),
  Description: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
      }),
  ),
  HomePageUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A URL with more information about the application, for example the location of your GitHub repository for the application.',
        }),
    )
    .exactOptional(),
  Labels: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
        }),
    )
    .exactOptional(),
  LicenseBody: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A local text file that contains the license of the app that matches the spdxLicenseID value of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
        }),
    )
    .exactOptional(),
  LicenseUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A link to the S3 object that contains the license of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
        }),
    )
    .exactOptional(),
  Name: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the application that you want to publish.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
      }),
  ),
  ReadmeBody: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A local text readme file in Markdown language that contains a more detailed description of the application and how it works.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
        }),
    )
    .exactOptional(),
  ReadmeUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A link to the S3 object in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
        }),
    )
    .exactOptional(),
  SemanticVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
        }),
    )
    .exactOptional(),
  SourceCodeArchiveUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
        }),
    )
    .exactOptional(),
  SourceCodeUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
        }),
    )
    .exactOptional(),
  SpdxLicenseId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A valid identifier from <a href="https://spdx.org/licenses/">https://spdx.org/licenses/</a>.',
        }),
    )
    .exactOptional(),
  TemplateBody: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The local raw packaged AWS SAM template file of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
        }),
    )
    .exactOptional(),
  TemplateUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A link to the S3 object containing the packaged AWS SAM template of your application.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateApplicationRequest = z.infer<typeof CreateApplicationRequestSchema>

export const CreateApplicationVersionRequestSchema = z.object({
  SourceCodeArchiveUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
        }),
    )
    .exactOptional(),
  SourceCodeUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
        }),
    )
    .exactOptional(),
  TemplateBody: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The raw packaged AWS SAM template of your application.' }),
    )
    .exactOptional(),
  TemplateUrl: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A link to the packaged AWS SAM template of your application.' }),
    )
    .exactOptional(),
})

export type CreateApplicationVersionRequest = z.infer<typeof CreateApplicationVersionRequestSchema>

export const ListOfParameterValueSchema = z.array(ParameterValueSchema)

export type ListOfParameterValue = z.infer<typeof ListOfParameterValueSchema>

export const RollbackConfigurationSchema = z
  .object({
    MonitoringTimeInMinutes: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
          }),
      )
      .exactOptional(),
    RollbackTriggers: z
      .intersection(
        ListOfRollbackTriggerSchema,
        z
          .any()
          .meta({
            description:
              'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
  })

export type RollbackConfiguration = z.infer<typeof RollbackConfigurationSchema>

export const ListOfTagSchema = z.array(TagSchema)

export type ListOfTag = z.infer<typeof ListOfTagSchema>

export const CreateCloudFormationChangeSetRequestSchema = z.object({
  Capabilities: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html">AWS::IAM::Group</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM::Policy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html">AWS::Lambda::Permission</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM:Policy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html">AWS::S3::BucketPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html">AWS::SQS::QueuePolicy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html">AWS::SNS:TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don\'t specify\n this parameter for an application that requires capabilities, the call will fail.</p>',
        }),
    )
    .exactOptional(),
  ChangeSetName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        }),
    )
    .exactOptional(),
  ClientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        }),
    )
    .exactOptional(),
  NotificationArns: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        }),
    )
    .exactOptional(),
  ParameterOverrides: z
    .intersection(
      ListOfParameterValueSchema,
      z
        .any()
        .meta({ description: 'A list of parameter values for the parameters of the application.' }),
    )
    .exactOptional(),
  ResourceTypes: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        }),
    )
    .exactOptional(),
  RollbackConfiguration: z
    .intersection(
      RollbackConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        }),
    )
    .exactOptional(),
  SemanticVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
        }),
    )
    .exactOptional(),
  StackName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      }),
  ),
  Tags: z
    .intersection(
      ListOfTagSchema,
      z
        .any()
        .meta({
          description:
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        }),
    )
    .exactOptional(),
  TemplateId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>',
        }),
    )
    .exactOptional(),
})

export type CreateCloudFormationChangeSetRequest = z.infer<
  typeof CreateCloudFormationChangeSetRequestSchema
>

export const CreateCloudFormationTemplateRequestSchema = z.object({
  SemanticVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
        }),
    )
    .exactOptional(),
})

export type CreateCloudFormationTemplateRequest = z.infer<
  typeof CreateCloudFormationTemplateRequestSchema
>

export const DeleteApplicationRequestSchema = z.object({})

export type DeleteApplicationRequest = z.infer<typeof DeleteApplicationRequestSchema>

export const GetApplicationPolicyRequestSchema = z.object({})

export type GetApplicationPolicyRequest = z.infer<typeof GetApplicationPolicyRequestSchema>

export const GetApplicationRequestSchema = z.object({})

export type GetApplicationRequest = z.infer<typeof GetApplicationRequestSchema>

export const GetCloudFormationTemplateRequestSchema = z.object({})

export type GetCloudFormationTemplateRequest = z.infer<
  typeof GetCloudFormationTemplateRequestSchema
>

export const MaxItemsSchema = z.int().min(1).max(100)

export type MaxItems = z.infer<typeof MaxItemsSchema>

export const ListApplicationDependenciesRequestSchema = z.object({})

export type ListApplicationDependenciesRequest = z.infer<
  typeof ListApplicationDependenciesRequestSchema
>

export const ListApplicationVersionsRequestSchema = z.object({})

export type ListApplicationVersionsRequest = z.infer<typeof ListApplicationVersionsRequestSchema>

export const ListApplicationsRequestSchema = z.object({})

export type ListApplicationsRequest = z.infer<typeof ListApplicationsRequestSchema>

export const PutApplicationPolicyRequestSchema = z.object({
  Statements: z.intersection(
    ListOfApplicationPolicyStatementSchema,
    z.any().meta({ description: 'An array of policy statements applied to the application.' }),
  ),
})

export type PutApplicationPolicyRequest = z.infer<typeof PutApplicationPolicyRequestSchema>

export const UnshareApplicationRequestSchema = z.object({
  OrganizationId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The AWS Organization ID to unshare the application from.' }),
  ),
})

export type UnshareApplicationRequest = z.infer<typeof UnshareApplicationRequestSchema>

export const UpdateApplicationRequestSchema = z.object({
  Author: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
        }),
    )
    .exactOptional(),
  HomePageUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A URL with more information about the application, for example the location of your GitHub repository for the application.',
        }),
    )
    .exactOptional(),
  Labels: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
        }),
    )
    .exactOptional(),
  ReadmeBody: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A text readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
        }),
    )
    .exactOptional(),
  ReadmeUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateApplicationRequest = z.infer<typeof UpdateApplicationRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getApplicationsHandler = defineHandler({
  query: z.object({
    maxItems: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    MaxItems: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListApplicationsResponseSchema,
})

export const postApplicationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    author: z
      .string()
      .meta({
        description:
          '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
      }),
    description: z
      .string()
      .meta({
        description:
          '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
      }),
    homePageUrl: z
      .string()
      .meta({
        description:
          'A URL with more information about the application, for example the location of your GitHub repository for the application.',
      })
      .exactOptional(),
    labels: z
      .array(StringSchema)
      .meta({
        description:
          '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
      })
      .exactOptional(),
    licenseBody: z
      .string()
      .meta({
        description:
          '<p>A local text file that contains the license of the app that matches the spdxLicenseID value of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
      })
      .exactOptional(),
    licenseUrl: z
      .string()
      .meta({
        description:
          '<p>A link to the S3 object that contains the license of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          '<p>The name of the application that you want to publish.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
      }),
    readmeBody: z
      .string()
      .meta({
        description:
          '<p>A local text readme file in Markdown language that contains a more detailed description of the application and how it works.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
      })
      .exactOptional(),
    readmeUrl: z
      .string()
      .meta({
        description:
          '<p>A link to the S3 object in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
      })
      .exactOptional(),
    semanticVersion: z
      .string()
      .meta({
        description:
          '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      })
      .exactOptional(),
    sourceCodeArchiveUrl: z
      .string()
      .meta({
        description:
          '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
      })
      .exactOptional(),
    sourceCodeUrl: z
      .string()
      .meta({
        description:
          'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
      })
      .exactOptional(),
    spdxLicenseId: z
      .string()
      .meta({
        description:
          'A valid identifier from <a href="https://spdx.org/licenses/">https://spdx.org/licenses/</a>.',
      })
      .exactOptional(),
    templateBody: z
      .string()
      .meta({
        description:
          '<p>The local raw packaged AWS SAM template file of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
      })
      .exactOptional(),
    templateUrl: z
      .string()
      .meta({
        description:
          '<p>A link to the S3 object containing the packaged AWS SAM template of your application.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
      })
      .exactOptional(),
  }),
  response: CreateApplicationResponseSchema,
})

export const putApplicationsApplicationIdVersionsSemanticVersionHandler = defineHandler({
  param: z.object({ applicationId: z.string(), semanticVersion: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    sourceCodeArchiveUrl: z
      .string()
      .meta({
        description:
          '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
      })
      .exactOptional(),
    sourceCodeUrl: z
      .string()
      .meta({
        description:
          'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
      })
      .exactOptional(),
    templateBody: z
      .string()
      .meta({ description: 'The raw packaged AWS SAM template of your application.' })
      .exactOptional(),
    templateUrl: z
      .string()
      .meta({ description: 'A link to the packaged AWS SAM template of your application.' })
      .exactOptional(),
  }),
  response: CreateApplicationVersionResponseSchema,
})

export const postApplicationsApplicationIdChangesetsHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    capabilities: z
      .array(StringSchema)
      .meta({
        description:
          '<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html">AWS::IAM::Group</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM::Policy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html">AWS::Lambda::Permission</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM:Policy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html">AWS::S3::BucketPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html">AWS::SQS::QueuePolicy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html">AWS::SNS:TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don\'t specify\n this parameter for an application that requires capabilities, the call will fail.</p>',
      })
      .exactOptional(),
    changeSetName: z
      .string()
      .meta({
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .meta({
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      })
      .exactOptional(),
    notificationArns: z
      .array(StringSchema)
      .meta({
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      })
      .exactOptional(),
    parameterOverrides: z
      .array(ParameterValueSchema)
      .meta({ description: 'A list of parameter values for the parameters of the application.' })
      .exactOptional(),
    resourceTypes: z
      .array(StringSchema)
      .meta({
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      })
      .exactOptional(),
    rollbackConfiguration: z
      .object({
        MonitoringTimeInMinutes: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
              }),
          )
          .exactOptional(),
        RollbackTriggers: z
          .intersection(
            ListOfRollbackTriggerSchema,
            z
              .any()
              .meta({
                description:
                  'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
      })
      .exactOptional(),
    semanticVersion: z
      .string()
      .meta({
        description:
          '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      })
      .exactOptional(),
    stackName: z
      .string()
      .meta({
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      }),
    tags: z
      .array(TagSchema)
      .meta({
        description:
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
      })
      .exactOptional(),
    templateId: z
      .string()
      .meta({
        description:
          '<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>',
      })
      .exactOptional(),
  }),
  response: CreateCloudFormationChangeSetResponseSchema,
})

export const postApplicationsApplicationIdTemplatesHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    semanticVersion: z
      .string()
      .meta({
        description:
          '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
      })
      .exactOptional(),
  }),
  response: CreateCloudFormationTemplateResponseSchema,
})

export const getApplicationsApplicationIdHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  query: z.object({ semanticVersion: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetApplicationResponseSchema,
})

export const deleteApplicationsApplicationIdHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const patchApplicationsApplicationIdHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    author: z
      .string()
      .meta({
        description:
          '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
      })
      .exactOptional(),
    homePageUrl: z
      .string()
      .meta({
        description:
          'A URL with more information about the application, for example the location of your GitHub repository for the application.',
      })
      .exactOptional(),
    labels: z
      .array(StringSchema)
      .meta({
        description:
          '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
      })
      .exactOptional(),
    readmeBody: z
      .string()
      .meta({
        description:
          '<p>A text readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
      })
      .exactOptional(),
    readmeUrl: z
      .string()
      .meta({
        description:
          '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
      })
      .exactOptional(),
  }),
  response: UpdateApplicationResponseSchema,
})

export const getApplicationsApplicationIdPolicyHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetApplicationPolicyResponseSchema,
})

export const putApplicationsApplicationIdPolicyHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    statements: z
      .array(ApplicationPolicyStatementSchema)
      .meta({ description: 'An array of policy statements applied to the application.' }),
  }),
  response: PutApplicationPolicyResponseSchema,
})

export const getApplicationsApplicationIdTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ applicationId: z.string(), templateId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetCloudFormationTemplateResponseSchema,
})

export const getApplicationsApplicationIdDependenciesHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  query: z.object({
    maxItems: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    semanticVersion: z.string().exactOptional(),
    MaxItems: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListApplicationDependenciesResponseSchema,
})

export const getApplicationsApplicationIdVersionsHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  query: z.object({
    maxItems: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    MaxItems: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListApplicationVersionsResponseSchema,
})

export const postApplicationsApplicationIdUnshareHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    organizationId: z
      .string()
      .meta({ description: 'The AWS Organization ID to unshare the application from.' }),
  }),
})
