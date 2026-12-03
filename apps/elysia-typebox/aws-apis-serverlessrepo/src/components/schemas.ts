import { t } from 'elysia'

export const StringSchema = t.String()

export const BooleanSchema = t.Boolean()

export const ListOfStringSchema = t.Array(StringSchema)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ParameterDefinitionSchema = t.Object(
  {
    AllowedPattern: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowedValues: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    ConstraintDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DefaultValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxLength: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxValue: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MinLength: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MinValue: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    NoEcho: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReferencedByResources: t.Intersect([ListOfStringSchema, t.Unknown()]),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Parameters supported by the application.' },
)

export const ListOfParameterDefinitionSchema = t.Array(ParameterDefinitionSchema)

export const CapabilitySchema = t.UnionEnum(
  [
    'CAPABILITY_IAM',
    'CAPABILITY_NAMED_IAM',
    'CAPABILITY_AUTO_EXPAND',
    'CAPABILITY_RESOURCE_POLICY',
  ],
  {
    description: 'Values that must be specified in order to deploy some applications.',
    default: undefined,
  },
)

export const ListOfCapabilitySchema = t.Array(CapabilitySchema)

export const VersionSchema = t.Object(
  {
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    CreationTime: t.Intersect([StringSchema, t.Unknown()]),
    ParameterDefinitions: t.Intersect([ListOfParameterDefinitionSchema, t.Unknown()]),
    RequiredCapabilities: t.Intersect([ListOfCapabilitySchema, t.Unknown()]),
    ResourcesSupported: t.Intersect([BooleanSchema, t.Unknown()]),
    SemanticVersion: t.Intersect([StringSchema, t.Unknown()]),
    SourceCodeArchiveUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceCodeUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateUrl: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Application version details.' },
)

export const CreateApplicationResponseSchema = t.Object({
  ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Author: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  HomePageUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  IsVerifiedAuthor: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  Labels: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  LicenseUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ReadmeUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SpdxLicenseId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  VerifiedAuthorUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
})

export const TooManyRequestsExceptionSchema = t.Unknown()

export const BadRequestExceptionSchema = t.Unknown()

export const InternalServerErrorExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const CreateApplicationVersionResponseSchema = t.Object({
  ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ParameterDefinitions: t.Optional(t.Intersect([ListOfParameterDefinitionSchema, t.Unknown()])),
  RequiredCapabilities: t.Optional(t.Intersect([ListOfCapabilitySchema, t.Unknown()])),
  ResourcesSupported: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  SemanticVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SourceCodeArchiveUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SourceCodeUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  TemplateUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateCloudFormationChangeSetResponseSchema = t.Object({
  ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ChangeSetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SemanticVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  StackId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ParameterValueSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Parameter value of the application.' },
)

export const RollbackTriggerSchema = t.Object(
  { Arn: t.Intersect([StringSchema, t.Unknown()]), Type: t.Intersect([StringSchema, t.Unknown()]) },
  {
    description:
      'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackTrigger">RollbackTrigger</a>\n </i> Data Type.',
  },
)

export const ListOfRollbackTriggerSchema = t.Array(RollbackTriggerSchema)

export const TagSchema = t.Object(
  {
    Key: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/Tag">Tag</a>\n </i> Data Type.',
  },
)

export const StatusSchema = t.UnionEnum(['PREPARING', 'ACTIVE', 'EXPIRED'], { default: undefined })

export const CreateCloudFormationTemplateResponseSchema = t.Object({
  ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ExpirationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SemanticVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  TemplateId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  TemplateUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const NotFoundExceptionSchema = t.Unknown()

export const GetApplicationResponseSchema = t.Object({
  ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Author: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  HomePageUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  IsVerifiedAuthor: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  Labels: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  LicenseUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ReadmeUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SpdxLicenseId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  VerifiedAuthorUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
})

export const ApplicationPolicyStatementSchema = t.Object(
  {
    Actions: t.Intersect([ListOfStringSchema, t.Unknown()]),
    PrincipalOrgIDs: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Principals: t.Intersect([ListOfStringSchema, t.Unknown()]),
    StatementId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Policy statement applied to the application.' },
)

export const ListOfApplicationPolicyStatementSchema = t.Array(ApplicationPolicyStatementSchema)

export const GetApplicationPolicyResponseSchema = t.Object({
  Statements: t.Optional(t.Intersect([ListOfApplicationPolicyStatementSchema, t.Unknown()])),
})

export const GetCloudFormationTemplateResponseSchema = t.Object({
  ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ExpirationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SemanticVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  TemplateId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  TemplateUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ApplicationDependencySummarySchema = t.Object(
  {
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    SemanticVersion: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'A nested application summary.' },
)

export const ListOfApplicationDependencySummarySchema = t.Array(ApplicationDependencySummarySchema)

export const ListApplicationDependenciesResponseSchema = t.Object({
  Dependencies: t.Optional(t.Intersect([ListOfApplicationDependencySummarySchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const VersionSummarySchema = t.Object(
  {
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    CreationTime: t.Intersect([StringSchema, t.Unknown()]),
    SemanticVersion: t.Intersect([StringSchema, t.Unknown()]),
    SourceCodeUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An application version summary.' },
)

export const ListOfVersionSummarySchema = t.Array(VersionSummarySchema)

export const ListApplicationVersionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Versions: t.Optional(t.Intersect([ListOfVersionSummarySchema, t.Unknown()])),
})

export const ApplicationSummarySchema = t.Object(
  {
    ApplicationId: t.Intersect([StringSchema, t.Unknown()]),
    Author: t.Intersect([StringSchema, t.Unknown()]),
    CreationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    HomePageUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Labels: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    SpdxLicenseId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Summary of details about the application.' },
)

export const ListOfApplicationSummarySchema = t.Array(ApplicationSummarySchema)

export const ListApplicationsResponseSchema = t.Object({
  Applications: t.Optional(t.Intersect([ListOfApplicationSummarySchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PutApplicationPolicyResponseSchema = t.Object({
  Statements: t.Optional(t.Intersect([ListOfApplicationPolicyStatementSchema, t.Unknown()])),
})

export const UpdateApplicationResponseSchema = t.Object({
  ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Author: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  HomePageUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  IsVerifiedAuthor: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  Labels: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  LicenseUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ReadmeUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SpdxLicenseId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  VerifiedAuthorUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
})

export const CreateApplicationRequestSchema = t.Object(
  {
    Author: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    HomePageUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Labels: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    LicenseBody: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LicenseUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    ReadmeBody: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReadmeUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SemanticVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceCodeArchiveUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceCodeUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SpdxLicenseId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateBody: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateApplicationRequest' },
)

export const CreateApplicationVersionRequestSchema = t.Object(
  {
    SourceCodeArchiveUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceCodeUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateBody: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TemplateUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateApplicationVersionRequest' },
)

export const ListOfParameterValueSchema = t.Array(ParameterValueSchema)

export const RollbackConfigurationSchema = t.Object(
  {
    MonitoringTimeInMinutes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    RollbackTriggers: t.Optional(t.Intersect([ListOfRollbackTriggerSchema, t.Unknown()])),
  },
  {
    description:
      'This property corresponds to the <i>AWS CloudFormation <a href="https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration">RollbackConfiguration</a>\n </i> Data Type.',
  },
)

export const ListOfTagSchema = t.Array(TagSchema)

export const CreateCloudFormationChangeSetRequestSchema = t.Object(
  {
    Capabilities: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    ChangeSetName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NotificationArns: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    ParameterOverrides: t.Optional(t.Intersect([ListOfParameterValueSchema, t.Unknown()])),
    ResourceTypes: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    RollbackConfiguration: t.Optional(t.Intersect([RollbackConfigurationSchema, t.Unknown()])),
    SemanticVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StackName: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([ListOfTagSchema, t.Unknown()])),
    TemplateId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateCloudFormationChangeSetRequest' },
)

export const CreateCloudFormationTemplateRequestSchema = t.Object(
  { SemanticVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'CreateCloudFormationTemplateRequest' },
)

export const DeleteApplicationRequestSchema = t.Object({}, { title: 'DeleteApplicationRequest' })

export const GetApplicationPolicyRequestSchema = t.Object(
  {},
  { title: 'GetApplicationPolicyRequest' },
)

export const GetApplicationRequestSchema = t.Object({}, { title: 'GetApplicationRequest' })

export const GetCloudFormationTemplateRequestSchema = t.Object(
  {},
  { title: 'GetCloudFormationTemplateRequest' },
)

export const MaxItemsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListApplicationDependenciesRequestSchema = t.Object(
  {},
  { title: 'ListApplicationDependenciesRequest' },
)

export const ListApplicationVersionsRequestSchema = t.Object(
  {},
  { title: 'ListApplicationVersionsRequest' },
)

export const ListApplicationsRequestSchema = t.Object({}, { title: 'ListApplicationsRequest' })

export const PutApplicationPolicyRequestSchema = t.Object(
  { Statements: t.Intersect([ListOfApplicationPolicyStatementSchema, t.Unknown()]) },
  { title: 'PutApplicationPolicyRequest' },
)

export const UnshareApplicationRequestSchema = t.Object(
  { OrganizationId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'UnshareApplicationRequest' },
)

export const UpdateApplicationRequestSchema = t.Object(
  {
    Author: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HomePageUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Labels: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    ReadmeBody: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReadmeUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateApplicationRequest' },
)
