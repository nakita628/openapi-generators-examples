import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: '__string' }))

export type String = v.InferOutput<typeof StringSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: '__boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ListOfStringSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: '__listOf__string' }),
)

export type ListOfString = v.InferOutput<typeof ListOfStringSchema>

export const IntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: '__integer' }),
)

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ParameterDefinitionSchema = v.pipe(
  v.pipe(
    v.object({
      AllowedPattern: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A regular expression that represents the patterns to allow for String types.',
            ),
          ),
        ]),
      ),
      AllowedValues: v.optional(
        v.intersect([
          ListOfStringSchema,
          v.pipe(
            v.any(),
            v.description('An array containing the list of values allowed for the parameter.'),
          ),
        ]),
      ),
      ConstraintDescription: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A string that explains a constraint when the constraint is violated. For example, without a constraint description,\n a parameter that has an allowed pattern of [A-Za-z0-9]+ displays the following error message when the user\n specifies an invalid value:</p><p>\n Malformed input-Parameter MyParameter must match pattern [A-Za-z0-9]+\n </p><p>By adding a constraint description, such as "must contain only uppercase and lowercase letters and numbers," you can display\n the following customized error message:</p><p>\n Malformed input-Parameter MyParameter must contain only uppercase and lowercase letters and numbers.\n </p>',
            ),
          ),
        ]),
      ),
      DefaultValue: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A value of the appropriate type for the template to use if no value is specified when a stack is created.\n If you define constraints for the parameter, you must specify a value that adheres to those constraints.',
            ),
          ),
        ]),
      ),
      Description: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('A string of up to 4,000 characters that describes the parameter.'),
          ),
        ]),
      ),
      MaxLength: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'An integer value that determines the largest number of characters that you want to allow for String types.',
            ),
          ),
        ]),
      ),
      MaxValue: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'A numeric value that determines the largest numeric value that you want to allow for Number types.',
            ),
          ),
        ]),
      ),
      MinLength: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'An integer value that determines the smallest number of characters that you want to allow for String types.',
            ),
          ),
        ]),
      ),
      MinValue: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'A numeric value that determines the smallest numeric value that you want to allow for Number types.',
            ),
          ),
        ]),
      ),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the parameter.')),
      ]),
      NoEcho: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether to mask the parameter value whenever anyone makes a call that describes the stack. If you set the\n value to true, the parameter value is masked with asterisks (*****).',
            ),
          ),
        ]),
      ),
      ReferencedByResources: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('A list of AWS SAM resources that use this parameter.')),
      ]),
      Type: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of the parameter.</p><p>Valid values: String | Number | List&lt;Number> | CommaDelimitedList\n </p><p>\n String: A literal string.</p><p>For example, users can specify "MyUserName".</p><p>\n Number: An integer or float. AWS CloudFormation validates the parameter value as a number. However, when you use the\n parameter elsewhere in your template (for example, by using the Ref intrinsic function), the parameter value becomes a string.</p><p>For example, users might specify "8888".</p><p>\n List&lt;Number>: An array of integers or floats that are separated by commas. AWS CloudFormation validates the parameter value as numbers. However, when\n you use the parameter elsewhere in your template (for example, by using the Ref intrinsic function), the parameter value becomes a list of strings.</p><p>For example, users might specify "80,20", and then Ref results in ["80","20"].</p><p>\n CommaDelimitedList: An array of literal strings that are separated by commas. The total number of strings should be one more than the total number of commas.\n Also, each member string is space-trimmed.</p><p>For example, users might specify "test,dev,prod", and then Ref results in ["test","dev","prod"].</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Parameters supported by the application.'),
  ),
  v.metadata({ ref: 'ParameterDefinition' }),
)

export type ParameterDefinition = v.InferOutput<typeof ParameterDefinitionSchema>

export const ListOfParameterDefinitionSchema = v.pipe(
  v.array(ParameterDefinitionSchema),
  v.metadata({ ref: '__listOfParameterDefinition' }),
)

export type ListOfParameterDefinition = v.InferOutput<typeof ListOfParameterDefinitionSchema>

export const CapabilitySchema = v.pipe(
  v.pipe(
    v.picklist([
      'CAPABILITY_IAM',
      'CAPABILITY_NAMED_IAM',
      'CAPABILITY_AUTO_EXPAND',
      'CAPABILITY_RESOURCE_POLICY',
    ]),
    v.description('Values that must be specified in order to deploy some applications.'),
  ),
  v.metadata({ ref: 'Capability' }),
)

export type Capability = v.InferOutput<typeof CapabilitySchema>

export const ListOfCapabilitySchema = v.pipe(
  v.array(CapabilitySchema),
  v.metadata({ ref: '__listOfCapability' }),
)

export type ListOfCapability = v.InferOutput<typeof ListOfCapabilitySchema>

export const VersionSchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The application Amazon Resource Name (ARN).')),
      ]),
      CreationTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time this resource was created.')),
      ]),
      ParameterDefinitions: v.intersect([
        ListOfParameterDefinitionSchema,
        v.pipe(v.any(), v.description('An array of parameter types supported by the application.')),
      ]),
      RequiredCapabilities: v.intersect([
        ListOfCapabilitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html">AWS::IAM::Group</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM::Policy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html">AWS::Lambda::Permission</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM:Policy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html">AWS::S3::BucketPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html">AWS::SQS::QueuePolicy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html">AWS::SNS::TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don\'t specify\n this parameter for an application that requires capabilities, the call will fail.</p>',
          ),
        ),
      ]),
      ResourcesSupported: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether all of the AWS resources contained in this application are supported in the region\n in which it is being retrieved.',
          ),
        ),
      ]),
      SemanticVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
          ),
        ),
      ]),
      SourceCodeArchiveUrl: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
            ),
          ),
        ]),
      ),
      SourceCodeUrl: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
            ),
          ),
        ]),
      ),
      TemplateUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A link to the packaged AWS SAM template of your application.'),
        ),
      ]),
    }),
    v.description('Application version details.'),
  ),
  v.metadata({ ref: 'Version' }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const CreateApplicationResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The application Amazon Resource Name (ARN).')),
      ]),
      Author: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time this resource was created.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
          ),
        ),
      ]),
      HomePageUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A URL with more information about the application, for example the location of your GitHub repository for the application.',
          ),
        ),
      ]),
      IsVerifiedAuthor: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Whether the author of this application has been verified. This means means that AWS has made a good faith review, as a reasonable and prudent service provider, of the information provided by the requester and has confirmed that the requester's identity is as claimed.",
          ),
        ),
      ]),
      Labels: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
          ),
        ),
      ]),
      LicenseUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A link to a license file of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p>',
          ),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the application.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
          ),
        ),
      ]),
      ReadmeUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
          ),
        ),
      ]),
      SpdxLicenseId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A valid identifier from https://spdx.org/licenses/.')),
      ]),
      VerifiedAuthorUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL to the public profile of a verified author. This URL is submitted by the author.',
          ),
        ),
      ]),
      Version: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('Version information about the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateApplicationResponse' }),
)

export type CreateApplicationResponse = v.InferOutput<typeof CreateApplicationResponseSchema>

export const TooManyRequestsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyRequestsException' }),
)

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'BadRequestException' }))

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerErrorException' }),
)

export type InternalServerErrorException = v.InferOutput<typeof InternalServerErrorExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ForbiddenExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ForbiddenException' }))

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const CreateApplicationVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The application Amazon Resource Name (ARN).')),
      ]),
      CreationTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time this resource was created.')),
      ]),
      ParameterDefinitions: v.intersect([
        ListOfParameterDefinitionSchema,
        v.pipe(v.any(), v.description('An array of parameter types supported by the application.')),
      ]),
      RequiredCapabilities: v.intersect([
        ListOfCapabilitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html">AWS::IAM::Group</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM::Policy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html">AWS::Lambda::Permission</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM:Policy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html">AWS::S3::BucketPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html">AWS::SQS::QueuePolicy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html">AWS::SNS::TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don\'t specify\n this parameter for an application that requires capabilities, the call will fail.</p>',
          ),
        ),
      ]),
      ResourcesSupported: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether all of the AWS resources contained in this application are supported in the region\n in which it is being retrieved.',
          ),
        ),
      ]),
      SemanticVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
          ),
        ),
      ]),
      SourceCodeArchiveUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
          ),
        ),
      ]),
      SourceCodeUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
          ),
        ),
      ]),
      TemplateUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A link to the packaged AWS SAM template of your application.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateApplicationVersionResponse' }),
)

export type CreateApplicationVersionResponse = v.InferOutput<
  typeof CreateApplicationVersionResponseSchema
>

export const CreateCloudFormationChangeSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The application Amazon Resource Name (ARN).')),
      ]),
      ChangeSetId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the change set.</p><p>Length constraints: Minimum length of 1.</p><p>Pattern: ARN:[-a-zA-Z0-9:/]*</p>',
          ),
        ),
      ]),
      SemanticVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
          ),
        ),
      ]),
      StackId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID of the stack.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateCloudFormationChangeSetResponse' }),
)

export type CreateCloudFormationChangeSetResponse = v.InferOutput<
  typeof CreateCloudFormationChangeSetResponseSchema
>

export const ParameterValueSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The key associated with the parameter. If you don't specify a key and value for a particular parameter, AWS CloudFormation\n uses the default value that is specified in your template.",
          ),
        ),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The input value associated with the parameter.')),
      ]),
    }),
    v.description('Parameter value of the application.'),
  ),
  v.metadata({ ref: 'ParameterValue' }),
)

export type ParameterValue = v.InferOutput<typeof ParameterValueSchema>

export const RollbackTriggerSchema = v.pipe(
  v.pipe(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackTrigger">RollbackTrigger</a>\n </i> Data Type.',
          ),
        ),
      ]),
      Type: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackTrigger">RollbackTrigger</a>\n </i> Data Type.',
          ),
        ),
      ]),
    }),
    v.description(
      'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackTrigger">RollbackTrigger</a>\n </i> Data Type.',
    ),
  ),
  v.metadata({ ref: 'RollbackTrigger' }),
)

export type RollbackTrigger = v.InferOutput<typeof RollbackTriggerSchema>

export const ListOfRollbackTriggerSchema = v.pipe(
  v.array(RollbackTriggerSchema),
  v.metadata({ ref: '__listOfRollbackTrigger' }),
)

export type ListOfRollbackTrigger = v.InferOutput<typeof ListOfRollbackTriggerSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/Tag">Tag</a>\n </i> Data Type.',
          ),
        ),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/Tag">\n Tag</a>\n </i>\n Data Type.',
          ),
        ),
      ]),
    }),
    v.description(
      'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/Tag">Tag</a>\n </i> Data Type.',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const StatusSchema = v.pipe(
  v.picklist(['PREPARING', 'ACTIVE', 'EXPIRED']),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const CreateCloudFormationTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The application Amazon Resource Name (ARN).')),
      ]),
      CreationTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time this resource was created.')),
      ]),
      ExpirationTime: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time this template expires. Templates\n expire 1 hour after creation.',
          ),
        ),
      ]),
      SemanticVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
          ),
        ),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Status of the template creation workflow.</p><p>Possible values: PREPARING | ACTIVE | EXPIRED\n </p>',
          ),
        ),
      ]),
      TemplateId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>',
          ),
        ),
      ]),
      TemplateUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A link to the template that can be used to deploy the application using\n AWS CloudFormation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateCloudFormationTemplateResponse' }),
)

export type CreateCloudFormationTemplateResponse = v.InferOutput<
  typeof CreateCloudFormationTemplateResponseSchema
>

export const NotFoundExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'NotFoundException' }))

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const GetApplicationResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The application Amazon Resource Name (ARN).')),
      ]),
      Author: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time this resource was created.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
          ),
        ),
      ]),
      HomePageUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A URL with more information about the application, for example the location of your GitHub repository for the application.',
          ),
        ),
      ]),
      IsVerifiedAuthor: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Whether the author of this application has been verified. This means means that AWS has made a good faith review, as a reasonable and prudent service provider, of the information provided by the requester and has confirmed that the requester's identity is as claimed.",
          ),
        ),
      ]),
      Labels: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
          ),
        ),
      ]),
      LicenseUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A link to a license file of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p>',
          ),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the application.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
          ),
        ),
      ]),
      ReadmeUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
          ),
        ),
      ]),
      SpdxLicenseId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A valid identifier from https://spdx.org/licenses/.')),
      ]),
      VerifiedAuthorUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL to the public profile of a verified author. This URL is submitted by the author.',
          ),
        ),
      ]),
      Version: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('Version information about the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetApplicationResponse' }),
)

export type GetApplicationResponse = v.InferOutput<typeof GetApplicationResponseSchema>

export const ApplicationPolicyStatementSchema = v.pipe(
  v.pipe(
    v.object({
      Actions: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'For the list of actions supported for this operation, see <a href="https://docs.aws.amazon.com/serverlessrepo/latest/devguide/access-control-resource-based.html#application-permissions">Application \n Permissions</a>.',
          ),
        ),
      ]),
      PrincipalOrgIDs: v.optional(
        v.intersect([
          ListOfStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of PrinciplalOrgIDs, which corresponds to AWS IAM <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#principal-org-id">aws:PrincipalOrgID</a> global condition key.',
            ),
          ),
        ]),
      ),
      Principals: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('An array of AWS account IDs, or * to make the application public.'),
        ),
      ]),
      StatementId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('A unique ID for the statement.')),
        ]),
      ),
    }),
    v.description('Policy statement applied to the application.'),
  ),
  v.metadata({ ref: 'ApplicationPolicyStatement' }),
)

export type ApplicationPolicyStatement = v.InferOutput<typeof ApplicationPolicyStatementSchema>

export const ListOfApplicationPolicyStatementSchema = v.pipe(
  v.array(ApplicationPolicyStatementSchema),
  v.metadata({ ref: '__listOfApplicationPolicyStatement' }),
)

export type ListOfApplicationPolicyStatement = v.InferOutput<
  typeof ListOfApplicationPolicyStatementSchema
>

export const GetApplicationPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      Statements: v.intersect([
        ListOfApplicationPolicyStatementSchema,
        v.pipe(v.any(), v.description('An array of policy statements applied to the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetApplicationPolicyResponse' }),
)

export type GetApplicationPolicyResponse = v.InferOutput<typeof GetApplicationPolicyResponseSchema>

export const GetCloudFormationTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The application Amazon Resource Name (ARN).')),
      ]),
      CreationTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time this resource was created.')),
      ]),
      ExpirationTime: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time this template expires. Templates\n expire 1 hour after creation.',
          ),
        ),
      ]),
      SemanticVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
          ),
        ),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Status of the template creation workflow.</p><p>Possible values: PREPARING | ACTIVE | EXPIRED\n </p>',
          ),
        ),
      ]),
      TemplateId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>',
          ),
        ),
      ]),
      TemplateUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A link to the template that can be used to deploy the application using\n AWS CloudFormation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCloudFormationTemplateResponse' }),
)

export type GetCloudFormationTemplateResponse = v.InferOutput<
  typeof GetCloudFormationTemplateResponseSchema
>

export const ApplicationDependencySummarySchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the nested application.')),
      ]),
      SemanticVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The semantic version of the nested application.')),
      ]),
    }),
    v.description('A nested application summary.'),
  ),
  v.metadata({ ref: 'ApplicationDependencySummary' }),
)

export type ApplicationDependencySummary = v.InferOutput<typeof ApplicationDependencySummarySchema>

export const ListOfApplicationDependencySummarySchema = v.pipe(
  v.array(ApplicationDependencySummarySchema),
  v.metadata({ ref: '__listOfApplicationDependencySummary' }),
)

export type ListOfApplicationDependencySummary = v.InferOutput<
  typeof ListOfApplicationDependencySummarySchema
>

export const ListApplicationDependenciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Dependencies: v.intersect([
        ListOfApplicationDependencySummarySchema,
        v.pipe(
          v.any(),
          v.description('An array of application summaries nested in the application.'),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token to request the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListApplicationDependenciesResponse' }),
)

export type ListApplicationDependenciesResponse = v.InferOutput<
  typeof ListApplicationDependenciesResponseSchema
>

export const VersionSummarySchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The application Amazon Resource Name (ARN).')),
      ]),
      CreationTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time this resource was created.')),
      ]),
      SemanticVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
          ),
        ),
      ]),
      SourceCodeUrl: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
            ),
          ),
        ]),
      ),
    }),
    v.description('An application version summary.'),
  ),
  v.metadata({ ref: 'VersionSummary' }),
)

export type VersionSummary = v.InferOutput<typeof VersionSummarySchema>

export const ListOfVersionSummarySchema = v.pipe(
  v.array(VersionSummarySchema),
  v.metadata({ ref: '__listOfVersionSummary' }),
)

export type ListOfVersionSummary = v.InferOutput<typeof ListOfVersionSummarySchema>

export const ListApplicationVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token to request the next page of results.')),
      ]),
      Versions: v.intersect([
        ListOfVersionSummarySchema,
        v.pipe(v.any(), v.description('An array of version summaries for the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListApplicationVersionsResponse' }),
)

export type ListApplicationVersionsResponse = v.InferOutput<
  typeof ListApplicationVersionsResponseSchema
>

export const ApplicationSummarySchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The application Amazon Resource Name (ARN).')),
      ]),
      Author: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
          ),
        ),
      ]),
      CreationTime: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The date and time this resource was created.')),
        ]),
      ),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
          ),
        ),
      ]),
      HomePageUrl: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A URL with more information about the application, for example the location of your GitHub repository for the application.',
            ),
          ),
        ]),
      ),
      Labels: v.optional(
        v.intersect([
          ListOfStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
            ),
          ),
        ]),
      ),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the application.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
          ),
        ),
      ]),
      SpdxLicenseId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A valid identifier from <a href="https://spdx.org/licenses/">https://spdx.org/licenses/</a>.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Summary of details about the application.'),
  ),
  v.metadata({ ref: 'ApplicationSummary' }),
)

export type ApplicationSummary = v.InferOutput<typeof ApplicationSummarySchema>

export const ListOfApplicationSummarySchema = v.pipe(
  v.array(ApplicationSummarySchema),
  v.metadata({ ref: '__listOfApplicationSummary' }),
)

export type ListOfApplicationSummary = v.InferOutput<typeof ListOfApplicationSummarySchema>

export const ListApplicationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Applications: v.intersect([
        ListOfApplicationSummarySchema,
        v.pipe(v.any(), v.description('An array of application summaries.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token to request the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListApplicationsResponse' }),
)

export type ListApplicationsResponse = v.InferOutput<typeof ListApplicationsResponseSchema>

export const PutApplicationPolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      Statements: v.intersect([
        ListOfApplicationPolicyStatementSchema,
        v.pipe(v.any(), v.description('An array of policy statements applied to the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutApplicationPolicyResponse' }),
)

export type PutApplicationPolicyResponse = v.InferOutput<typeof PutApplicationPolicyResponseSchema>

export const UpdateApplicationResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The application Amazon Resource Name (ARN).')),
      ]),
      Author: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time this resource was created.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
          ),
        ),
      ]),
      HomePageUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A URL with more information about the application, for example the location of your GitHub repository for the application.',
          ),
        ),
      ]),
      IsVerifiedAuthor: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Whether the author of this application has been verified. This means means that AWS has made a good faith review, as a reasonable and prudent service provider, of the information provided by the requester and has confirmed that the requester's identity is as claimed.",
          ),
        ),
      ]),
      Labels: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
          ),
        ),
      ]),
      LicenseUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A link to a license file of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p>',
          ),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the application.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
          ),
        ),
      ]),
      ReadmeUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
          ),
        ),
      ]),
      SpdxLicenseId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A valid identifier from https://spdx.org/licenses/.')),
      ]),
      VerifiedAuthorUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL to the public profile of a verified author. This URL is submitted by the author.',
          ),
        ),
      ]),
      Version: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('Version information about the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateApplicationResponse' }),
)

export type UpdateApplicationResponse = v.InferOutput<typeof UpdateApplicationResponseSchema>

export const CreateApplicationRequestSchema = v.pipe(
  v.object({
    Author: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
        ),
      ),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
        ),
      ),
    ]),
    HomePageUrl: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A URL with more information about the application, for example the location of your GitHub repository for the application.',
          ),
        ),
      ]),
    ),
    Labels: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
          ),
        ),
      ]),
    ),
    LicenseBody: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A local text file that contains the license of the app that matches the spdxLicenseID value of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
          ),
        ),
      ]),
    ),
    LicenseUrl: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A link to the S3 object that contains the license of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the application that you want to publish.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: "[a-zA-Z0-9\\\\-]+";</p>',
        ),
      ),
    ]),
    ReadmeBody: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A local text readme file in Markdown language that contains a more detailed description of the application and how it works.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
          ),
        ),
      ]),
    ),
    ReadmeUrl: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A link to the S3 object in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>',
          ),
        ),
      ]),
    ),
    SemanticVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
          ),
        ),
      ]),
    ),
    SourceCodeArchiveUrl: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
          ),
        ),
      ]),
    ),
    SourceCodeUrl: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
          ),
        ),
      ]),
    ),
    SpdxLicenseId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A valid identifier from <a href="https://spdx.org/licenses/">https://spdx.org/licenses/</a>.',
          ),
        ),
      ]),
    ),
    TemplateBody: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The local raw packaged AWS SAM template file of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
          ),
        ),
      ]),
    ),
    TemplateUrl: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A link to the S3 object containing the packaged AWS SAM template of your application.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateApplicationRequest' }),
)

export type CreateApplicationRequest = v.InferOutput<typeof CreateApplicationRequestSchema>

export const CreateApplicationVersionRequestSchema = v.pipe(
  v.partial(
    v.object({
      SourceCodeArchiveUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>',
          ),
        ),
      ]),
      SourceCodeUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.',
          ),
        ),
      ]),
      TemplateBody: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The raw packaged AWS SAM template of your application.')),
      ]),
      TemplateUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A link to the packaged AWS SAM template of your application.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateApplicationVersionRequest' }),
)

export type CreateApplicationVersionRequest = v.InferOutput<
  typeof CreateApplicationVersionRequestSchema
>

export const ListOfParameterValueSchema = v.pipe(
  v.array(ParameterValueSchema),
  v.metadata({ ref: '__listOfParameterValue' }),
)

export type ListOfParameterValue = v.InferOutput<typeof ListOfParameterValueSchema>

export const RollbackConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MonitoringTimeInMinutes: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
            ),
          ),
        ]),
        RollbackTriggers: v.intersect([
          ListOfRollbackTriggerSchema,
          v.pipe(
            v.any(),
            v.description(
              'This property corresponds to the content of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
    ),
  ),
  v.metadata({ ref: 'RollbackConfiguration' }),
)

export type RollbackConfiguration = v.InferOutput<typeof RollbackConfigurationSchema>

export const ListOfTagSchema = v.pipe(v.array(TagSchema), v.metadata({ ref: '__listOfTag' }))

export type ListOfTag = v.InferOutput<typeof ListOfTagSchema>

export const CreateCloudFormationChangeSetRequestSchema = v.pipe(
  v.object({
    Capabilities: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html">AWS::IAM::Group</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html">AWS::IAM::InstanceProfile</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM::Policy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html">AWS::Lambda::Permission</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html">AWS::IAM:Policy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html">AWS::S3::BucketPolicy</a>,\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html">AWS::SQS::QueuePolicy</a>, and\n <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html">AWS::SNS:TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don\'t specify\n this parameter for an application that requires capabilities, the call will fail.</p>',
          ),
        ),
      ]),
    ),
    ChangeSetName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
          ),
        ),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
          ),
        ),
      ]),
    ),
    NotificationArns: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
          ),
        ),
      ]),
    ),
    ParameterOverrides: v.optional(
      v.intersect([
        ListOfParameterValueSchema,
        v.pipe(
          v.any(),
          v.description('A list of parameter values for the parameters of the application.'),
        ),
      ]),
    ),
    ResourceTypes: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
          ),
        ),
      ]),
    ),
    RollbackConfiguration: v.optional(
      v.intersect([
        RollbackConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
          ),
        ),
      ]),
    ),
    SemanticVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
          ),
        ),
      ]),
    ),
    StackName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        ListOfTagSchema,
        v.pipe(
          v.any(),
          v.description(
            'This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet">CreateChangeSet</a>\n </i> API.',
          ),
        ),
      ]),
    ),
    TemplateId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateCloudFormationChangeSetRequest' }),
)

export type CreateCloudFormationChangeSetRequest = v.InferOutput<
  typeof CreateCloudFormationChangeSetRequestSchema
>

export const CreateCloudFormationTemplateRequestSchema = v.pipe(
  v.partial(
    v.object({
      SemanticVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The semantic version of the application:</p><p>\n <a href="https://semver.org/">https://semver.org/</a>\n </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateCloudFormationTemplateRequest' }),
)

export type CreateCloudFormationTemplateRequest = v.InferOutput<
  typeof CreateCloudFormationTemplateRequestSchema
>

export const DeleteApplicationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteApplicationRequest' }),
)

export type DeleteApplicationRequest = v.InferOutput<typeof DeleteApplicationRequestSchema>

export const GetApplicationPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetApplicationPolicyRequest' }),
)

export type GetApplicationPolicyRequest = v.InferOutput<typeof GetApplicationPolicyRequestSchema>

export const GetApplicationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetApplicationRequest' }),
)

export type GetApplicationRequest = v.InferOutput<typeof GetApplicationRequestSchema>

export const GetCloudFormationTemplateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetCloudFormationTemplateRequest' }),
)

export type GetCloudFormationTemplateRequest = v.InferOutput<
  typeof GetCloudFormationTemplateRequestSchema
>

export const MaxItemsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxItems' }),
)

export type MaxItems = v.InferOutput<typeof MaxItemsSchema>

export const ListApplicationDependenciesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListApplicationDependenciesRequest' }),
)

export type ListApplicationDependenciesRequest = v.InferOutput<
  typeof ListApplicationDependenciesRequestSchema
>

export const ListApplicationVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListApplicationVersionsRequest' }),
)

export type ListApplicationVersionsRequest = v.InferOutput<
  typeof ListApplicationVersionsRequestSchema
>

export const ListApplicationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListApplicationsRequest' }),
)

export type ListApplicationsRequest = v.InferOutput<typeof ListApplicationsRequestSchema>

export const PutApplicationPolicyRequestSchema = v.pipe(
  v.object({
    Statements: v.intersect([
      ListOfApplicationPolicyStatementSchema,
      v.pipe(v.any(), v.description('An array of policy statements applied to the application.')),
    ]),
  }),
  v.metadata({ ref: 'PutApplicationPolicyRequest' }),
)

export type PutApplicationPolicyRequest = v.InferOutput<typeof PutApplicationPolicyRequestSchema>

export const UnshareApplicationRequestSchema = v.pipe(
  v.object({
    OrganizationId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The AWS Organization ID to unshare the application from.')),
    ]),
  }),
  v.metadata({ ref: 'UnshareApplicationRequest' }),
)

export type UnshareApplicationRequest = v.InferOutput<typeof UnshareApplicationRequestSchema>

export const UpdateApplicationRequestSchema = v.pipe(
  v.partial(
    v.object({
      Author: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern "^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$";</p>',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>',
          ),
        ),
      ]),
      HomePageUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A URL with more information about the application, for example the location of your GitHub repository for the application.',
          ),
        ),
      ]),
      Labels: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: "^[a-zA-Z0-9+\\\\-_:\\\\/@]+$";</p>',
          ),
        ),
      ]),
      ReadmeBody: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A text readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
          ),
        ),
      ]),
      ReadmeUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateApplicationRequest' }),
)

export type UpdateApplicationRequest = v.InferOutput<typeof UpdateApplicationRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
