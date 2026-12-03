import { t } from 'elysia'

export const AcceptPortfolioShareOutputSchema = t.Object({})

export const AcceptLanguageSchema = t.String({ maxLength: 100 })

export const IdSchema = t.String({ pattern: '^[a-zA-Z0-9_\\-]*', minLength: 1, maxLength: 100 })

export const PortfolioShareTypeSchema = t.UnionEnum(
  ['IMPORTED', 'AWS_SERVICECATALOG', 'AWS_ORGANIZATIONS'],
  { default: undefined },
)

export const AcceptPortfolioShareInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PortfolioId: t.Intersect([IdSchema, t.Unknown()]),
    PortfolioShareType: t.Optional(t.Intersect([PortfolioShareTypeSchema, t.Unknown()])),
  },
  { title: 'AcceptPortfolioShareInput' },
)

export const InvalidParametersExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const AssociateBudgetWithResourceOutputSchema = t.Object({})

export const BudgetNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const AssociateBudgetWithResourceInputSchema = t.Object(
  {
    BudgetName: t.Intersect([BudgetNameSchema, t.Unknown()]),
    ResourceId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'AssociateBudgetWithResourceInput' },
)

export const DuplicateResourceExceptionSchema = t.Unknown()

export const AssociatePrincipalWithPortfolioOutputSchema = t.Object({})

export const PrincipalARNSchema = t.String({ minLength: 1, maxLength: 1000 })

export const PrincipalTypeSchema = t.UnionEnum(['IAM', 'IAM_PATTERN'], { default: undefined })

export const AssociatePrincipalWithPortfolioInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PortfolioId: t.Intersect([IdSchema, t.Unknown()]),
    PrincipalARN: t.Intersect([PrincipalARNSchema, t.Unknown()]),
    PrincipalType: t.Intersect([PrincipalTypeSchema, t.Unknown()]),
  },
  { title: 'AssociatePrincipalWithPortfolioInput' },
)

export const AssociateProductWithPortfolioOutputSchema = t.Object({})

export const AssociateProductWithPortfolioInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    ProductId: t.Intersect([IdSchema, t.Unknown()]),
    PortfolioId: t.Intersect([IdSchema, t.Unknown()]),
    SourcePortfolioId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  },
  { title: 'AssociateProductWithPortfolioInput' },
)

export const AssociateServiceActionWithProvisioningArtifactOutputSchema = t.Object({})

export const AssociateServiceActionWithProvisioningArtifactInputSchema = t.Object(
  {
    ProductId: t.Intersect([IdSchema, t.Unknown()]),
    ProvisioningArtifactId: t.Intersect([IdSchema, t.Unknown()]),
    ServiceActionId: t.Intersect([IdSchema, t.Unknown()]),
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
  },
  { title: 'AssociateServiceActionWithProvisioningArtifactInput' },
)

export const AssociateTagOptionWithResourceOutputSchema = t.Object({})

export const ResourceIdSchema = t.String()

export const TagOptionIdSchema = t.String({ minLength: 1, maxLength: 100 })

export const AssociateTagOptionWithResourceInputSchema = t.Object(
  {
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    TagOptionId: t.Intersect([TagOptionIdSchema, t.Unknown()]),
  },
  { title: 'AssociateTagOptionWithResourceInput' },
)

export const TagOptionNotMigratedExceptionSchema = t.Unknown()

export const InvalidStateExceptionSchema = t.Unknown()

export const ServiceActionAssociationErrorCodeSchema = t.UnionEnum(
  [
    'DUPLICATE_RESOURCE',
    'INTERNAL_FAILURE',
    'LIMIT_EXCEEDED',
    'RESOURCE_NOT_FOUND',
    'THROTTLING',
    'INVALID_PARAMETER',
  ],
  { default: undefined },
)

export const ServiceActionAssociationErrorMessageSchema = t.String({
  minLength: 1,
  maxLength: 1024,
})

export const FailedServiceActionAssociationSchema = t.Object(
  {
    ServiceActionId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProvisioningArtifactId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ServiceActionAssociationErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(
      t.Intersect([ServiceActionAssociationErrorMessageSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'An object containing information about the error, along with identifying information about the self-service action and its associations.',
  },
)

export const FailedServiceActionAssociationsSchema = t.Array(FailedServiceActionAssociationSchema, {
  maxItems: 50,
})

export const BatchAssociateServiceActionWithProvisioningArtifactOutputSchema = t.Object({
  FailedServiceActionAssociations: t.Optional(
    t.Intersect([FailedServiceActionAssociationsSchema, t.Unknown()]),
  ),
})

export const ServiceActionAssociationSchema = t.Object(
  {
    ServiceActionId: t.Intersect([IdSchema, t.Unknown()]),
    ProductId: t.Intersect([IdSchema, t.Unknown()]),
    ProvisioningArtifactId: t.Intersect([IdSchema, t.Unknown()]),
  },
  {
    description:
      'A self-service action association consisting of the Action ID, the Product ID, and the Provisioning Artifact ID.',
  },
)

export const ServiceActionAssociationsSchema = t.Array(ServiceActionAssociationSchema, {
  minItems: 1,
  maxItems: 50,
})

export const BatchAssociateServiceActionWithProvisioningArtifactInputSchema = t.Object(
  {
    ServiceActionAssociations: t.Intersect([ServiceActionAssociationsSchema, t.Unknown()]),
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
  },
  { title: 'BatchAssociateServiceActionWithProvisioningArtifactInput' },
)

export const BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema = t.Object({
  FailedServiceActionAssociations: t.Optional(
    t.Intersect([FailedServiceActionAssociationsSchema, t.Unknown()]),
  ),
})

export const BatchDisassociateServiceActionFromProvisioningArtifactInputSchema = t.Object(
  {
    ServiceActionAssociations: t.Intersect([ServiceActionAssociationsSchema, t.Unknown()]),
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
  },
  { title: 'BatchDisassociateServiceActionFromProvisioningArtifactInput' },
)

export const CopyProductOutputSchema = t.Object({
  CopyProductToken: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
})

export const ProductArnSchema = t.String({
  pattern:
    'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
  minLength: 1,
  maxLength: 1224,
})

export const ProductViewNameSchema = t.String({ maxLength: 8191 })

export const ProvisioningArtifactPropertyValueSchema = t.String()

export const SourceProvisioningArtifactPropertiesMapSchema = t.Record(
  t.String(),
  ProvisioningArtifactPropertyValueSchema,
)

export const SourceProvisioningArtifactPropertiesSchema = t.Array(
  SourceProvisioningArtifactPropertiesMapSchema,
)

export const CopyOptionSchema = t.Literal('CopyTags')

export const CopyOptionsSchema = t.Array(CopyOptionSchema)

export const IdempotencyTokenSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 128,
})

export const CopyProductInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    SourceProductArn: t.Intersect([ProductArnSchema, t.Unknown()]),
    TargetProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    TargetProductName: t.Optional(t.Intersect([ProductViewNameSchema, t.Unknown()])),
    SourceProvisioningArtifactIdentifiers: t.Optional(
      t.Intersect([SourceProvisioningArtifactPropertiesSchema, t.Unknown()]),
    ),
    CopyOptions: t.Optional(t.Intersect([CopyOptionsSchema, t.Unknown()])),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'CopyProductInput' },
)

export const ConstraintTypeSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ConstraintDescriptionSchema = t.String({ maxLength: 2000 })

export const AccountIdSchema = t.String({ pattern: '^[0-9]{12}$' })

export const ConstraintDetailSchema = t.Object(
  {
    ConstraintId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ConstraintTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ConstraintDescriptionSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    ProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    PortfolioId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  },
  { description: 'Information about a constraint.' },
)

export const ConstraintParametersSchema = t.String()

export const StatusSchema = t.UnionEnum(['AVAILABLE', 'CREATING', 'FAILED'], { default: undefined })

export const CreateConstraintOutputSchema = t.Object({
  ConstraintDetail: t.Optional(t.Intersect([ConstraintDetailSchema, t.Unknown()])),
  ConstraintParameters: t.Optional(t.Intersect([ConstraintParametersSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
})

export const CreateConstraintInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PortfolioId: t.Intersect([IdSchema, t.Unknown()]),
    ProductId: t.Intersect([IdSchema, t.Unknown()]),
    Parameters: t.Intersect([ConstraintParametersSchema, t.Unknown()]),
    Type: t.Intersect([ConstraintTypeSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ConstraintDescriptionSchema, t.Unknown()])),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'CreateConstraintInput' },
)

export const ResourceARNSchema = t.String({ minLength: 1, maxLength: 150 })

export const PortfolioDisplayNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const PortfolioDescriptionSchema = t.String({ maxLength: 2000 })

export const CreationTimeSchema = t.Date()

export const ProviderNameSchema = t.String({ minLength: 1, maxLength: 50 })

export const PortfolioDetailSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([PortfolioDisplayNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([PortfolioDescriptionSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    ProviderName: t.Optional(t.Intersect([ProviderNameSchema, t.Unknown()])),
  },
  { description: 'Information about a portfolio.' },
)

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'Information about a tag. A tag is a key-value pair. Tags are propagated to the resources created when provisioning a product.',
  },
)

export const TagsSchema = t.Array(TagSchema, { maxItems: 50 })

export const CreatePortfolioOutputSchema = t.Object({
  PortfolioDetail: t.Optional(t.Intersect([PortfolioDetailSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const AddTagsSchema = t.Array(TagSchema, { maxItems: 20 })

export const CreatePortfolioInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    DisplayName: t.Intersect([PortfolioDisplayNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([PortfolioDescriptionSchema, t.Unknown()])),
    ProviderName: t.Intersect([ProviderNameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([AddTagsSchema, t.Unknown()])),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'CreatePortfolioInput' },
)

export const CreatePortfolioShareOutputSchema = t.Object({
  PortfolioShareToken: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
})

export const OrganizationNodeTypeSchema = t.UnionEnum(
  ['ORGANIZATION', 'ORGANIZATIONAL_UNIT', 'ACCOUNT'],
  { default: undefined },
)

export const OrganizationNodeValueSchema = t.String({
  pattern:
    '(^[0-9]{12}$)|(^arn:aws:organizations::\\d{12}:organization\\/o-[a-z0-9]{10,32})|(^o-[a-z0-9]{10,32}$)|(^arn:aws:organizations::\\d{12}:ou\\/o-[a-z0-9]{10,32}\\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}$)|(^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$)',
})

export const OrganizationNodeSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([OrganizationNodeTypeSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([OrganizationNodeValueSchema, t.Unknown()])),
  },
  { description: 'Information about the organization node.' },
)

export const BooleanSchema = t.Boolean()

export const CreatePortfolioShareInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PortfolioId: t.Intersect([IdSchema, t.Unknown()]),
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    OrganizationNode: t.Optional(t.Intersect([OrganizationNodeSchema, t.Unknown()])),
    ShareTagOptions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SharePrincipals: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreatePortfolioShareInput' },
)

export const OperationNotSupportedExceptionSchema = t.Unknown()

export const ProductViewOwnerSchema = t.String({ maxLength: 8191 })

export const ProductViewShortDescriptionSchema = t.String({ maxLength: 8191 })

export const ProductTypeSchema = t.UnionEnum(
  ['CLOUD_FORMATION_TEMPLATE', 'MARKETPLACE', 'TERRAFORM_OPEN_SOURCE'],
  { default: undefined },
)

export const ProductViewDistributorSchema = t.String()

export const HasDefaultPathSchema = t.Boolean()

export const SupportEmailSchema = t.String({ maxLength: 254 })

export const SupportDescriptionSchema = t.String({ maxLength: 8191 })

export const SupportUrlSchema = t.String({ maxLength: 2083 })

export const ProductViewSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ProductViewNameSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([ProductViewOwnerSchema, t.Unknown()])),
    ShortDescription: t.Optional(t.Intersect([ProductViewShortDescriptionSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ProductTypeSchema, t.Unknown()])),
    Distributor: t.Optional(t.Intersect([ProductViewDistributorSchema, t.Unknown()])),
    HasDefaultPath: t.Optional(t.Intersect([HasDefaultPathSchema, t.Unknown()])),
    SupportEmail: t.Optional(t.Intersect([SupportEmailSchema, t.Unknown()])),
    SupportDescription: t.Optional(t.Intersect([SupportDescriptionSchema, t.Unknown()])),
    SupportUrl: t.Optional(t.Intersect([SupportUrlSchema, t.Unknown()])),
  },
  { description: 'Summary information about a product view.' },
)

export const CreatedTimeSchema = t.Date()

export const SourceTypeSchema = t.Literal('CODESTAR')

export const CodeStarConnectionArnSchema = t.String({
  pattern:
    'arn:[a-z0-9][-.a-z0-9]{0,62}:codestar-connections:([a-z0-9][-.a-z0-9]{0,62})?:([a-z0-9][-.a-z0-9]{0,62})?:[^/].{0,1023}$',
  minLength: 1,
  maxLength: 1224,
})

export const RepositorySchema = t.String({ minLength: 1, maxLength: 100 })

export const RepositoryBranchSchema = t.String({ minLength: 1, maxLength: 250 })

export const RepositoryArtifactPathSchema = t.String({ minLength: 1, maxLength: 4096 })

export const CodeStarParametersSchema = t.Object(
  {
    ConnectionArn: t.Intersect([CodeStarConnectionArnSchema, t.Unknown()]),
    Repository: t.Intersect([RepositorySchema, t.Unknown()]),
    Branch: t.Intersect([RepositoryBranchSchema, t.Unknown()]),
    ArtifactPath: t.Intersect([RepositoryArtifactPathSchema, t.Unknown()]),
  },
  {
    description: 'The subtype containing details about the Codestar connection <code>Type</code>. ',
  },
)

export const SourceConnectionParametersSchema = t.Object(
  { CodeStar: t.Optional(t.Intersect([CodeStarParametersSchema, t.Unknown()])) },
  { description: 'Provides connection details.' },
)

export const LastSyncTimeSchema = t.Date()

export const LastSyncStatusSchema = t.UnionEnum(['SUCCEEDED', 'FAILED'], { default: undefined })

export const LastSyncStatusMessageSchema = t.String()

export const LastSuccessfulSyncTimeSchema = t.Date()

export const LastSyncSchema = t.Object(
  {
    LastSyncTime: t.Optional(t.Intersect([LastSyncTimeSchema, t.Unknown()])),
    LastSyncStatus: t.Optional(t.Intersect([LastSyncStatusSchema, t.Unknown()])),
    LastSyncStatusMessage: t.Optional(t.Intersect([LastSyncStatusMessageSchema, t.Unknown()])),
    LastSuccessfulSyncTime: t.Optional(t.Intersect([LastSuccessfulSyncTimeSchema, t.Unknown()])),
    LastSuccessfulSyncProvisioningArtifactId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Provides details about the product's connection sync and contains the following sub-fields. </p> <ul> <li> <p> <code>LastSyncTime</code> </p> </li> <li> <p> <code>LastSyncStatus</code> </p> </li> <li> <p> <code>LastSyncStatusMessage</code> </p> </li> <li> <p> <code>LastSuccessfulSyncTime</code> </p> </li> <li> <p> <code>LastSuccessfulSyncProvisioningArtifactID</code> </p> </li> </ul>",
  },
)

export const SourceConnectionDetailSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    ConnectionParameters: t.Optional(t.Intersect([SourceConnectionParametersSchema, t.Unknown()])),
    LastSync: t.Optional(t.Intersect([LastSyncSchema, t.Unknown()])),
  },
  { description: 'Provides details about the configured <code>SourceConnection</code>. ' },
)

export const ProductViewDetailSchema = t.Object(
  {
    ProductViewSummary: t.Optional(t.Intersect([ProductViewSummarySchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    ProductARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([CreatedTimeSchema, t.Unknown()])),
    SourceConnection: t.Optional(t.Intersect([SourceConnectionDetailSchema, t.Unknown()])),
  },
  { description: 'Information about a product view.' },
)

export const ProvisioningArtifactNameSchema = t.String({ maxLength: 8192 })

export const ProvisioningArtifactTypeSchema = t.UnionEnum(
  ['CLOUD_FORMATION_TEMPLATE', 'MARKETPLACE_AMI', 'MARKETPLACE_CAR', 'TERRAFORM_OPEN_SOURCE'],
  { default: undefined },
)

export const ProvisioningArtifactActiveSchema = t.Boolean()

export const ProvisioningArtifactGuidanceSchema = t.UnionEnum(['DEFAULT', 'DEPRECATED'], {
  default: undefined,
})

export const SourceRevisionSchema = t.String({ minLength: 1, maxLength: 512 })

export const ProvisioningArtifactDetailSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ProvisioningArtifactNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ProvisioningArtifactNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ProvisioningArtifactTypeSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
    Active: t.Optional(t.Intersect([ProvisioningArtifactActiveSchema, t.Unknown()])),
    Guidance: t.Optional(t.Intersect([ProvisioningArtifactGuidanceSchema, t.Unknown()])),
    SourceRevision: t.Optional(t.Intersect([SourceRevisionSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a provisioning artifact (also known as a version) for a product.',
  },
)

export const CreateProductOutputSchema = t.Object({
  ProductViewDetail: t.Optional(t.Intersect([ProductViewDetailSchema, t.Unknown()])),
  ProvisioningArtifactDetail: t.Optional(
    t.Intersect([ProvisioningArtifactDetailSchema, t.Unknown()]),
  ),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const ProvisioningArtifactDescriptionSchema = t.String({ maxLength: 8192 })

export const ProvisioningArtifactInfoValueSchema = t.String()

export const ProvisioningArtifactInfoSchema = t.Record(
  t.String(),
  ProvisioningArtifactInfoValueSchema,
  { minProperties: 1, maxProperties: 100 },
)

export const DisableTemplateValidationSchema = t.Boolean()

export const ProvisioningArtifactPropertiesSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ProvisioningArtifactNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ProvisioningArtifactDescriptionSchema, t.Unknown()])),
    Info: t.Optional(t.Intersect([ProvisioningArtifactInfoSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ProvisioningArtifactTypeSchema, t.Unknown()])),
    DisableTemplateValidation: t.Optional(
      t.Intersect([DisableTemplateValidationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Information about a provisioning artifact (also known as a version) for a product.',
  },
)

export const SourceConnectionSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    ConnectionParameters: t.Intersect([SourceConnectionParametersSchema, t.Unknown()]),
  },
  {
    description:
      'A top level <code>ProductViewDetail</code> response containing details about the product’s connection. Service Catalog returns this field for the <code>CreateProduct</code>, <code>UpdateProduct</code>, <code>DescribeProductAsAdmin</code>, and <code>SearchProductAsAdmin</code> APIs. This response contains the same fields as the <code>ConnectionParameters</code> request, with the addition of the <code>LastSync</code> response.',
  },
)

export const CreateProductInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    Name: t.Intersect([ProductViewNameSchema, t.Unknown()]),
    Owner: t.Intersect([ProductViewOwnerSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ProductViewShortDescriptionSchema, t.Unknown()])),
    Distributor: t.Optional(t.Intersect([ProductViewOwnerSchema, t.Unknown()])),
    SupportDescription: t.Optional(t.Intersect([SupportDescriptionSchema, t.Unknown()])),
    SupportEmail: t.Optional(t.Intersect([SupportEmailSchema, t.Unknown()])),
    SupportUrl: t.Optional(t.Intersect([SupportUrlSchema, t.Unknown()])),
    ProductType: t.Intersect([ProductTypeSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([AddTagsSchema, t.Unknown()])),
    ProvisioningArtifactParameters: t.Optional(
      t.Intersect([ProvisioningArtifactPropertiesSchema, t.Unknown()]),
    ),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
    SourceConnection: t.Optional(t.Intersect([SourceConnectionSchema, t.Unknown()])),
  },
  { title: 'CreateProductInput' },
)

export const ProvisionedProductPlanNameSchema = t.String()

export const ProvisionedProductNameSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9._-]*',
  minLength: 1,
  maxLength: 128,
})

export const CreateProvisionedProductPlanOutputSchema = t.Object({
  PlanName: t.Optional(t.Intersect([ProvisionedProductPlanNameSchema, t.Unknown()])),
  PlanId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  ProvisionProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  ProvisionedProductName: t.Optional(t.Intersect([ProvisionedProductNameSchema, t.Unknown()])),
  ProvisioningArtifactId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
})

export const ProvisionedProductPlanTypeSchema = t.Literal('CLOUDFORMATION')

export const NotificationArnSchema = t.String({
  pattern:
    'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
  minLength: 1,
  maxLength: 1224,
})

export const NotificationArnsSchema = t.Array(NotificationArnSchema, { maxItems: 5 })

export const ParameterKeySchema = t.String({ minLength: 1, maxLength: 1000 })

export const ParameterValueSchema = t.String({ maxLength: 4096 })

export const UsePreviousValueSchema = t.Boolean()

export const UpdateProvisioningParameterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([ParameterKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ParameterValueSchema, t.Unknown()])),
    UsePreviousValue: t.Optional(t.Intersect([UsePreviousValueSchema, t.Unknown()])),
  },
  { description: 'The parameter key-value pair used to update a provisioned product.' },
)

export const UpdateProvisioningParametersSchema = t.Array(UpdateProvisioningParameterSchema)

export const CreateProvisionedProductPlanInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PlanName: t.Intersect([ProvisionedProductPlanNameSchema, t.Unknown()]),
    PlanType: t.Intersect([ProvisionedProductPlanTypeSchema, t.Unknown()]),
    NotificationArns: t.Optional(t.Intersect([NotificationArnsSchema, t.Unknown()])),
    PathId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProductId: t.Intersect([IdSchema, t.Unknown()]),
    ProvisionedProductName: t.Intersect([ProvisionedProductNameSchema, t.Unknown()]),
    ProvisioningArtifactId: t.Intersect([IdSchema, t.Unknown()]),
    ProvisioningParameters: t.Optional(
      t.Intersect([UpdateProvisioningParametersSchema, t.Unknown()]),
    ),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateProvisionedProductPlanInput' },
)

export const CreateProvisioningArtifactOutputSchema = t.Object({
  ProvisioningArtifactDetail: t.Optional(
    t.Intersect([ProvisioningArtifactDetailSchema, t.Unknown()]),
  ),
  Info: t.Optional(t.Intersect([ProvisioningArtifactInfoSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
})

export const CreateProvisioningArtifactInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    ProductId: t.Intersect([IdSchema, t.Unknown()]),
    Parameters: t.Intersect([ProvisioningArtifactPropertiesSchema, t.Unknown()]),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'CreateProvisioningArtifactInput' },
)

export const ServiceActionNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_\\-.]*',
  minLength: 1,
  maxLength: 256,
})

export const ServiceActionDescriptionSchema = t.String({ maxLength: 1024 })

export const ServiceActionDefinitionTypeSchema = t.Literal('SSM_AUTOMATION')

export const ServiceActionSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ServiceActionNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ServiceActionDescriptionSchema, t.Unknown()])),
    DefinitionType: t.Optional(t.Intersect([ServiceActionDefinitionTypeSchema, t.Unknown()])),
  },
  { description: 'Detailed information about the self-service action.' },
)

export const ServiceActionDefinitionValueSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ServiceActionDefinitionMapSchema = t.Record(
  t.String(),
  ServiceActionDefinitionValueSchema,
  { minProperties: 1, maxProperties: 100 },
)

export const ServiceActionDetailSchema = t.Object(
  {
    ServiceActionSummary: t.Optional(t.Intersect([ServiceActionSummarySchema, t.Unknown()])),
    Definition: t.Optional(t.Intersect([ServiceActionDefinitionMapSchema, t.Unknown()])),
  },
  { description: 'An object containing detailed information about the self-service action.' },
)

export const CreateServiceActionOutputSchema = t.Object({
  ServiceActionDetail: t.Optional(t.Intersect([ServiceActionDetailSchema, t.Unknown()])),
})

export const CreateServiceActionInputSchema = t.Object(
  {
    Name: t.Intersect([ServiceActionNameSchema, t.Unknown()]),
    DefinitionType: t.Intersect([ServiceActionDefinitionTypeSchema, t.Unknown()]),
    Definition: t.Intersect([ServiceActionDefinitionMapSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ServiceActionDescriptionSchema, t.Unknown()])),
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'CreateServiceActionInput' },
)

export const TagOptionKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagOptionValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 256,
})

export const TagOptionActiveSchema = t.Boolean()

export const OwnerSchema = t.String()

export const TagOptionDetailSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagOptionKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TagOptionValueSchema, t.Unknown()])),
    Active: t.Optional(t.Intersect([TagOptionActiveSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([TagOptionIdSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([OwnerSchema, t.Unknown()])),
  },
  { description: 'Information about a TagOption.' },
)

export const CreateTagOptionOutputSchema = t.Object({
  TagOptionDetail: t.Optional(t.Intersect([TagOptionDetailSchema, t.Unknown()])),
})

export const CreateTagOptionInputSchema = t.Object(
  {
    Key: t.Intersect([TagOptionKeySchema, t.Unknown()]),
    Value: t.Intersect([TagOptionValueSchema, t.Unknown()]),
  },
  { title: 'CreateTagOptionInput' },
)

export const DeleteConstraintOutputSchema = t.Object({})

export const DeleteConstraintInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    Id: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DeleteConstraintInput' },
)

export const DeletePortfolioOutputSchema = t.Object({})

export const DeletePortfolioInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    Id: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DeletePortfolioInput' },
)

export const ResourceInUseExceptionSchema = t.Unknown()

export const DeletePortfolioShareOutputSchema = t.Object({
  PortfolioShareToken: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
})

export const DeletePortfolioShareInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PortfolioId: t.Intersect([IdSchema, t.Unknown()]),
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    OrganizationNode: t.Optional(t.Intersect([OrganizationNodeSchema, t.Unknown()])),
  },
  { title: 'DeletePortfolioShareInput' },
)

export const DeleteProductOutputSchema = t.Object({})

export const DeleteProductInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    Id: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DeleteProductInput' },
)

export const DeleteProvisionedProductPlanOutputSchema = t.Object({})

export const IgnoreErrorsSchema = t.Boolean()

export const DeleteProvisionedProductPlanInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PlanId: t.Intersect([IdSchema, t.Unknown()]),
    IgnoreErrors: t.Optional(t.Intersect([IgnoreErrorsSchema, t.Unknown()])),
  },
  { title: 'DeleteProvisionedProductPlanInput' },
)

export const DeleteProvisioningArtifactOutputSchema = t.Object({})

export const DeleteProvisioningArtifactInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    ProductId: t.Intersect([IdSchema, t.Unknown()]),
    ProvisioningArtifactId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DeleteProvisioningArtifactInput' },
)

export const DeleteServiceActionOutputSchema = t.Object({})

export const DeleteServiceActionInputSchema = t.Object(
  {
    Id: t.Intersect([IdSchema, t.Unknown()]),
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
  },
  { title: 'DeleteServiceActionInput' },
)

export const DeleteTagOptionOutputSchema = t.Object({})

export const DeleteTagOptionInputSchema = t.Object(
  { Id: t.Intersect([TagOptionIdSchema, t.Unknown()]) },
  { title: 'DeleteTagOptionInput' },
)

export const DescribeConstraintOutputSchema = t.Object({
  ConstraintDetail: t.Optional(t.Intersect([ConstraintDetailSchema, t.Unknown()])),
  ConstraintParameters: t.Optional(t.Intersect([ConstraintParametersSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
})

export const DescribeConstraintInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    Id: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DescribeConstraintInput' },
)

export const CopyProductStatusSchema = t.UnionEnum(['SUCCEEDED', 'IN_PROGRESS', 'FAILED'], {
  default: undefined,
})

export const StatusDetailSchema = t.String()

export const DescribeCopyProductStatusOutputSchema = t.Object({
  CopyProductStatus: t.Optional(t.Intersect([CopyProductStatusSchema, t.Unknown()])),
  TargetProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  StatusDetail: t.Optional(t.Intersect([StatusDetailSchema, t.Unknown()])),
})

export const DescribeCopyProductStatusInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    CopyProductToken: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DescribeCopyProductStatusInput' },
)

export const TagOptionDetailsSchema = t.Array(TagOptionDetailSchema)

export const BudgetDetailSchema = t.Object(
  { BudgetName: t.Optional(t.Intersect([BudgetNameSchema, t.Unknown()])) },
  { description: 'Information about a budget.' },
)

export const BudgetsSchema = t.Array(BudgetDetailSchema)

export const DescribePortfolioOutputSchema = t.Object({
  PortfolioDetail: t.Optional(t.Intersect([PortfolioDetailSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  TagOptions: t.Optional(t.Intersect([TagOptionDetailsSchema, t.Unknown()])),
  Budgets: t.Optional(t.Intersect([BudgetsSchema, t.Unknown()])),
})

export const DescribePortfolioInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    Id: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DescribePortfolioInput' },
)

export const ShareStatusSchema = t.UnionEnum(
  ['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED', 'COMPLETED_WITH_ERRORS', 'ERROR'],
  { default: undefined },
)

export const SuccessfulSharesSchema = t.Array(AccountIdSchema)

export const NamespacesSchema = t.Array(AccountIdSchema)

export const MessageSchema = t.String()

export const ErrorSchema = t.String()

export const ShareErrorSchema = t.Object(
  {
    Accounts: t.Optional(t.Intersect([NamespacesSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([ErrorSchema, t.Unknown()])),
  },
  { description: 'Errors that occurred during the portfolio share operation.' },
)

export const ShareErrorsSchema = t.Array(ShareErrorSchema)

export const ShareDetailsSchema = t.Object(
  {
    SuccessfulShares: t.Optional(t.Intersect([SuccessfulSharesSchema, t.Unknown()])),
    ShareErrors: t.Optional(t.Intersect([ShareErrorsSchema, t.Unknown()])),
  },
  { description: 'Information about the portfolio share operation.' },
)

export const DescribePortfolioShareStatusOutputSchema = t.Object({
  PortfolioShareToken: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  PortfolioId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  OrganizationNodeValue: t.Optional(t.Intersect([OrganizationNodeValueSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ShareStatusSchema, t.Unknown()])),
  ShareDetails: t.Optional(t.Intersect([ShareDetailsSchema, t.Unknown()])),
})

export const DescribePortfolioShareStatusInputSchema = t.Object(
  { PortfolioShareToken: t.Intersect([IdSchema, t.Unknown()]) },
  { title: 'DescribePortfolioShareStatusInput' },
)

export const PageTokenSchema = t.String({
  pattern: '[\\u0009\\u000a\\u000d\\u0020-\\uD7FF\\uE000-\\uFFFD]*',
  maxLength: 2024,
})

export const DescribePortfolioShareTypeSchema = t.UnionEnum(
  ['ACCOUNT', 'ORGANIZATION', 'ORGANIZATIONAL_UNIT', 'ORGANIZATION_MEMBER_ACCOUNT'],
  { default: undefined },
)

export const PortfolioShareDetailSchema = t.Object(
  {
    PrincipalId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([DescribePortfolioShareTypeSchema, t.Unknown()])),
    Accepted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ShareTagOptions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SharePrincipals: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Information about the portfolio share.' },
)

export const PortfolioShareDetailsSchema = t.Array(PortfolioShareDetailSchema)

export const DescribePortfolioSharesOutputSchema = t.Object({
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  PortfolioShareDetails: t.Optional(t.Intersect([PortfolioShareDetailsSchema, t.Unknown()])),
})

export const PageSizeMax100Schema = t.Integer({ minimum: 0, maximum: 100 })

export const DescribePortfolioSharesInputSchema = t.Object(
  {
    PortfolioId: t.Intersect([IdSchema, t.Unknown()]),
    Type: t.Intersect([DescribePortfolioShareTypeSchema, t.Unknown()]),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeMax100Schema, t.Unknown()])),
  },
  { title: 'DescribePortfolioSharesInput' },
)

export const ProvisioningArtifactCreatedTimeSchema = t.Date()

export const ProvisioningArtifactSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ProvisioningArtifactNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ProvisioningArtifactDescriptionSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([ProvisioningArtifactCreatedTimeSchema, t.Unknown()])),
    Guidance: t.Optional(t.Intersect([ProvisioningArtifactGuidanceSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a provisioning artifact. A provisioning artifact is also known as a product version.',
  },
)

export const ProvisioningArtifactsSchema = t.Array(ProvisioningArtifactSchema)

export const PortfolioNameSchema = t.String()

export const LaunchPathSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([PortfolioNameSchema, t.Unknown()])),
  },
  { description: 'A launch path object.' },
)

export const LaunchPathsSchema = t.Array(LaunchPathSchema)

export const DescribeProductOutputSchema = t.Object({
  ProductViewSummary: t.Optional(t.Intersect([ProductViewSummarySchema, t.Unknown()])),
  ProvisioningArtifacts: t.Optional(t.Intersect([ProvisioningArtifactsSchema, t.Unknown()])),
  Budgets: t.Optional(t.Intersect([BudgetsSchema, t.Unknown()])),
  LaunchPaths: t.Optional(t.Intersect([LaunchPathsSchema, t.Unknown()])),
})

export const DescribeProductInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ProductViewNameSchema, t.Unknown()])),
  },
  { title: 'DescribeProductInput' },
)

export const ProvisioningArtifactSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ProvisioningArtifactNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ProvisioningArtifactDescriptionSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([ProvisioningArtifactCreatedTimeSchema, t.Unknown()])),
    ProvisioningArtifactMetadata: t.Optional(
      t.Intersect([ProvisioningArtifactInfoSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Summary information about a provisioning artifact (also known as a version) for a product.',
  },
)

export const ProvisioningArtifactSummariesSchema = t.Array(ProvisioningArtifactSummarySchema)

export const DescribeProductAsAdminOutputSchema = t.Object({
  ProductViewDetail: t.Optional(t.Intersect([ProductViewDetailSchema, t.Unknown()])),
  ProvisioningArtifactSummaries: t.Optional(
    t.Intersect([ProvisioningArtifactSummariesSchema, t.Unknown()]),
  ),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  TagOptions: t.Optional(t.Intersect([TagOptionDetailsSchema, t.Unknown()])),
  Budgets: t.Optional(t.Intersect([BudgetsSchema, t.Unknown()])),
})

export const DescribeProductAsAdminInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ProductViewNameSchema, t.Unknown()])),
    SourcePortfolioId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  },
  { title: 'DescribeProductAsAdminInput' },
)

export const DescribeProductViewOutputSchema = t.Object({
  ProductViewSummary: t.Optional(t.Intersect([ProductViewSummarySchema, t.Unknown()])),
  ProvisioningArtifacts: t.Optional(t.Intersect([ProvisioningArtifactsSchema, t.Unknown()])),
})

export const DescribeProductViewInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    Id: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DescribeProductViewInput' },
)

export const ProvisionedProductNameOrArnSchema = t.String({
  pattern:
    '[a-zA-Z0-9][a-zA-Z0-9._-]{0,127}|arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
  minLength: 1,
  maxLength: 1224,
})

export const ProvisionedProductTypeSchema = t.String()

export const ProvisionedProductIdSchema = t.String()

export const ProvisionedProductStatusSchema = t.UnionEnum(
  ['AVAILABLE', 'UNDER_CHANGE', 'TAINTED', 'ERROR', 'PLAN_IN_PROGRESS'],
  { default: undefined },
)

export const ProvisionedProductStatusMessageSchema = t.String()

export const LastRequestIdSchema = t.String()

export const RoleArnSchema = t.String({
  pattern: 'arn:[a-z0-9-\\.]{1,63}:iam::[a-z0-9-\\.]{0,63}:role\\/.{0,1023}',
  minLength: 1,
  maxLength: 1224,
})

export const ProvisionedProductDetailSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ProvisionedProductNameOrArnSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ProvisionedProductNameOrArnSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ProvisionedProductTypeSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([ProvisionedProductIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ProvisionedProductStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([ProvisionedProductStatusMessageSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([CreatedTimeSchema, t.Unknown()])),
    IdempotencyToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    LastRecordId: t.Optional(t.Intersect([LastRequestIdSchema, t.Unknown()])),
    LastProvisioningRecordId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    LastSuccessfulProvisioningRecordId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProvisioningArtifactId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    LaunchRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { description: 'Information about a provisioned product.' },
)

export const CloudWatchDashboardNameSchema = t.String()

export const CloudWatchDashboardSchema = t.Object(
  { Name: t.Optional(t.Intersect([CloudWatchDashboardNameSchema, t.Unknown()])) },
  { description: 'Information about a CloudWatch dashboard.' },
)

export const CloudWatchDashboardsSchema = t.Array(CloudWatchDashboardSchema)

export const DescribeProvisionedProductOutputSchema = t.Object({
  ProvisionedProductDetail: t.Optional(t.Intersect([ProvisionedProductDetailSchema, t.Unknown()])),
  CloudWatchDashboards: t.Optional(t.Intersect([CloudWatchDashboardsSchema, t.Unknown()])),
})

export const DescribeProvisionedProductInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ProvisionedProductNameSchema, t.Unknown()])),
  },
  {
    title: 'DescribeProvisionedProductInput',
    description:
      'DescribeProvisionedProductAPI input structure. AcceptLanguage - [Optional] The language code for localization. Id - [Optional] The provisioned product identifier. Name - [Optional] Another provisioned product identifier. Customers must provide either Id or Name.',
  },
)

export const ProvisionedProductPlanStatusSchema = t.UnionEnum(
  [
    'CREATE_IN_PROGRESS',
    'CREATE_SUCCESS',
    'CREATE_FAILED',
    'EXECUTE_IN_PROGRESS',
    'EXECUTE_SUCCESS',
    'EXECUTE_FAILED',
  ],
  { default: undefined },
)

export const UpdatedTimeSchema = t.Date()

export const StatusMessageSchema = t.String({
  pattern: '[\\u0009\\u000a\\u000d\\u0020-\\uD7FF\\uE000-\\uFFFD]*',
})

export const ProvisionedProductPlanDetailsSchema = t.Object(
  {
    CreatedTime: t.Optional(t.Intersect([CreatedTimeSchema, t.Unknown()])),
    PathId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    PlanName: t.Optional(t.Intersect([ProvisionedProductPlanNameSchema, t.Unknown()])),
    PlanId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProvisionProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProvisionProductName: t.Optional(t.Intersect([ProvisionedProductNameSchema, t.Unknown()])),
    PlanType: t.Optional(t.Intersect([ProvisionedProductPlanTypeSchema, t.Unknown()])),
    ProvisioningArtifactId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ProvisionedProductPlanStatusSchema, t.Unknown()])),
    UpdatedTime: t.Optional(t.Intersect([UpdatedTimeSchema, t.Unknown()])),
    NotificationArns: t.Optional(t.Intersect([NotificationArnsSchema, t.Unknown()])),
    ProvisioningParameters: t.Optional(
      t.Intersect([UpdateProvisioningParametersSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StatusMessageSchema, t.Unknown()])),
  },
  { description: 'Information about a plan.' },
)

export const ChangeActionSchema = t.UnionEnum(['ADD', 'MODIFY', 'REMOVE'], { default: undefined })

export const LogicalResourceIdSchema = t.String()

export const PhysicalResourceIdSchema = t.String()

export const PlanResourceTypeSchema = t.String({ minLength: 1, maxLength: 256 })

export const ReplacementSchema = t.UnionEnum(['TRUE', 'FALSE', 'CONDITIONAL'], {
  default: undefined,
})

export const ResourceAttributeSchema = t.UnionEnum(
  ['PROPERTIES', 'METADATA', 'CREATIONPOLICY', 'UPDATEPOLICY', 'DELETIONPOLICY', 'TAGS'],
  { default: undefined },
)

export const ScopeSchema = t.Array(ResourceAttributeSchema)

export const PropertyNameSchema = t.String()

export const RequiresRecreationSchema = t.UnionEnum(['NEVER', 'CONDITIONALLY', 'ALWAYS'], {
  default: undefined,
})

export const ResourceTargetDefinitionSchema = t.Object(
  {
    Attribute: t.Optional(t.Intersect([ResourceAttributeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([PropertyNameSchema, t.Unknown()])),
    RequiresRecreation: t.Optional(t.Intersect([RequiresRecreationSchema, t.Unknown()])),
  },
  { description: 'Information about a change to a resource attribute.' },
)

export const EvaluationTypeSchema = t.UnionEnum(['STATIC', 'DYNAMIC'], { default: undefined })

export const CausingEntitySchema = t.String()

export const ResourceChangeDetailSchema = t.Object(
  {
    Target: t.Optional(t.Intersect([ResourceTargetDefinitionSchema, t.Unknown()])),
    Evaluation: t.Optional(t.Intersect([EvaluationTypeSchema, t.Unknown()])),
    CausingEntity: t.Optional(t.Intersect([CausingEntitySchema, t.Unknown()])),
  },
  { description: 'Information about a change to a resource attribute.' },
)

export const ResourceChangeDetailsSchema = t.Array(ResourceChangeDetailSchema)

export const ResourceChangeSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([ChangeActionSchema, t.Unknown()])),
    LogicalResourceId: t.Optional(t.Intersect([LogicalResourceIdSchema, t.Unknown()])),
    PhysicalResourceId: t.Optional(t.Intersect([PhysicalResourceIdSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([PlanResourceTypeSchema, t.Unknown()])),
    Replacement: t.Optional(t.Intersect([ReplacementSchema, t.Unknown()])),
    Scope: t.Optional(t.Intersect([ScopeSchema, t.Unknown()])),
    Details: t.Optional(t.Intersect([ResourceChangeDetailsSchema, t.Unknown()])),
  },
  { description: 'Information about a resource change that will occur when a plan is executed.' },
)

export const ResourceChangesSchema = t.Array(ResourceChangeSchema)

export const DescribeProvisionedProductPlanOutputSchema = t.Object({
  ProvisionedProductPlanDetails: t.Optional(
    t.Intersect([ProvisionedProductPlanDetailsSchema, t.Unknown()]),
  ),
  ResourceChanges: t.Optional(t.Intersect([ResourceChangesSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const PageSizeSchema = t.Integer({ minimum: 0, maximum: 20 })

export const DescribeProvisionedProductPlanInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PlanId: t.Intersect([IdSchema, t.Unknown()]),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeProvisionedProductPlanInput' },
)

export const DescribeProvisioningArtifactOutputSchema = t.Object({
  ProvisioningArtifactDetail: t.Optional(
    t.Intersect([ProvisioningArtifactDetailSchema, t.Unknown()]),
  ),
  Info: t.Optional(t.Intersect([ProvisioningArtifactInfoSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
})

export const VerboseSchema = t.Boolean()

export const DescribeProvisioningArtifactInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    ProvisioningArtifactId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProvisioningArtifactName: t.Optional(
      t.Intersect([ProvisioningArtifactNameSchema, t.Unknown()]),
    ),
    ProductName: t.Optional(t.Intersect([ProductViewNameSchema, t.Unknown()])),
    Verbose: t.Optional(t.Intersect([VerboseSchema, t.Unknown()])),
  },
  { title: 'DescribeProvisioningArtifactInput' },
)

export const DefaultValueSchema = t.String()

export const ParameterTypeSchema = t.String()

export const NoEchoSchema = t.Boolean()

export const DescriptionSchema = t.String()

export const StringSchema = t.String()

export const AllowedValuesSchema = t.Array(StringSchema)

export const ParameterConstraintsSchema = t.Object(
  {
    AllowedValues: t.Optional(t.Intersect([AllowedValuesSchema, t.Unknown()])),
    AllowedPattern: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConstraintDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxLength: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MinLength: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MinValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The constraints that the administrator has put on the parameter.' },
)

export const ProvisioningArtifactParameterSchema = t.Object(
  {
    ParameterKey: t.Optional(t.Intersect([ParameterKeySchema, t.Unknown()])),
    DefaultValue: t.Optional(t.Intersect([DefaultValueSchema, t.Unknown()])),
    ParameterType: t.Optional(t.Intersect([ParameterTypeSchema, t.Unknown()])),
    IsNoEcho: t.Optional(t.Intersect([NoEchoSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ParameterConstraints: t.Optional(t.Intersect([ParameterConstraintsSchema, t.Unknown()])),
  },
  { description: 'Information about a parameter used to provision a product.' },
)

export const ProvisioningArtifactParametersSchema = t.Array(ProvisioningArtifactParameterSchema)

export const ConstraintSummarySchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ConstraintTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ConstraintDescriptionSchema, t.Unknown()])),
  },
  { description: 'Summary information about a constraint.' },
)

export const ConstraintSummariesSchema = t.Array(ConstraintSummarySchema)

export const InstructionTypeSchema = t.String()

export const InstructionValueSchema = t.String()

export const UsageInstructionSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([InstructionTypeSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([InstructionValueSchema, t.Unknown()])),
  },
  { description: 'Additional information provided by the administrator.' },
)

export const UsageInstructionsSchema = t.Array(UsageInstructionSchema)

export const TagOptionValuesSchema = t.Array(TagOptionValueSchema)

export const TagOptionSummarySchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagOptionKeySchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([TagOptionValuesSchema, t.Unknown()])),
  },
  { description: 'Summary information about a TagOption.' },
)

export const TagOptionSummariesSchema = t.Array(TagOptionSummarySchema)

export const StackSetAccountsSchema = t.Array(AccountIdSchema)

export const RegionSchema = t.String()

export const StackSetRegionsSchema = t.Array(RegionSchema)

export const ProvisioningArtifactPreferencesSchema = t.Object(
  {
    StackSetAccounts: t.Optional(t.Intersect([StackSetAccountsSchema, t.Unknown()])),
    StackSetRegions: t.Optional(t.Intersect([StackSetRegionsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The user-defined preferences that will be applied during product provisioning, unless overridden by <code>ProvisioningPreferences</code> or <code>UpdateProvisioningPreferences</code>.</p> <p>For more information on maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a> in the <i>CloudFormation User Guide</i>.</p>',
  },
)

export const ProvisioningArtifactOutputKeySchema = t.String({
  pattern: '[a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 255,
})

export const OutputDescriptionSchema = t.String({ maxLength: 1024 })

export const ProvisioningArtifactOutputSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([ProvisioningArtifactOutputKeySchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([OutputDescriptionSchema, t.Unknown()])),
  },
  { description: 'Provisioning artifact output.' },
)

export const ProvisioningArtifactOutputsSchema = t.Array(ProvisioningArtifactOutputSchema, {
  maxItems: 60,
})

export const DescribeProvisioningParametersOutputSchema = t.Object({
  ProvisioningArtifactParameters: t.Optional(
    t.Intersect([ProvisioningArtifactParametersSchema, t.Unknown()]),
  ),
  ConstraintSummaries: t.Optional(t.Intersect([ConstraintSummariesSchema, t.Unknown()])),
  UsageInstructions: t.Optional(t.Intersect([UsageInstructionsSchema, t.Unknown()])),
  TagOptions: t.Optional(t.Intersect([TagOptionSummariesSchema, t.Unknown()])),
  ProvisioningArtifactPreferences: t.Optional(
    t.Intersect([ProvisioningArtifactPreferencesSchema, t.Unknown()]),
  ),
  ProvisioningArtifactOutputs: t.Optional(
    t.Intersect([ProvisioningArtifactOutputsSchema, t.Unknown()]),
  ),
  ProvisioningArtifactOutputKeys: t.Optional(
    t.Intersect([ProvisioningArtifactOutputsSchema, t.Unknown()]),
  ),
})

export const DescribeProvisioningParametersInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    ProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProductName: t.Optional(t.Intersect([ProductViewNameSchema, t.Unknown()])),
    ProvisioningArtifactId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProvisioningArtifactName: t.Optional(
      t.Intersect([ProvisioningArtifactNameSchema, t.Unknown()]),
    ),
    PathId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    PathName: t.Optional(t.Intersect([PortfolioDisplayNameSchema, t.Unknown()])),
  },
  { title: 'DescribeProvisioningParametersInput' },
)

export const RecordStatusSchema = t.UnionEnum(
  ['CREATED', 'IN_PROGRESS', 'IN_PROGRESS_IN_ERROR', 'SUCCEEDED', 'FAILED'],
  { default: undefined },
)

export const RecordTypeSchema = t.String()

export const ErrorCodeSchema = t.String()

export const ErrorDescriptionSchema = t.String()

export const RecordErrorSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ErrorDescriptionSchema, t.Unknown()])),
  },
  { description: 'The error code and description resulting from an operation.' },
)

export const RecordErrorsSchema = t.Array(RecordErrorSchema)

export const RecordTagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const RecordTagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 256,
})

export const RecordTagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([RecordTagKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([RecordTagValueSchema, t.Unknown()])),
  },
  { description: 'Information about a tag, which is a key-value pair.' },
)

export const RecordTagsSchema = t.Array(RecordTagSchema, { maxItems: 50 })

export const RecordDetailSchema = t.Object(
  {
    RecordId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProvisionedProductName: t.Optional(t.Intersect([ProvisionedProductNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([RecordStatusSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([CreatedTimeSchema, t.Unknown()])),
    UpdatedTime: t.Optional(t.Intersect([UpdatedTimeSchema, t.Unknown()])),
    ProvisionedProductType: t.Optional(t.Intersect([ProvisionedProductTypeSchema, t.Unknown()])),
    RecordType: t.Optional(t.Intersect([RecordTypeSchema, t.Unknown()])),
    ProvisionedProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProvisioningArtifactId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    PathId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    RecordErrors: t.Optional(t.Intersect([RecordErrorsSchema, t.Unknown()])),
    RecordTags: t.Optional(t.Intersect([RecordTagsSchema, t.Unknown()])),
    LaunchRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { description: 'Information about a request operation.' },
)

export const OutputKeySchema = t.String()

export const OutputValueSchema = t.String()

export const RecordOutputSchema = t.Object(
  {
    OutputKey: t.Optional(t.Intersect([OutputKeySchema, t.Unknown()])),
    OutputValue: t.Optional(t.Intersect([OutputValueSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'The output for the product created as the result of a request. For example, the output for a CloudFormation-backed product that creates an S3 bucket would include the S3 bucket URL.',
  },
)

export const RecordOutputsSchema = t.Array(RecordOutputSchema)

export const DescribeRecordOutputSchema = t.Object({
  RecordDetail: t.Optional(t.Intersect([RecordDetailSchema, t.Unknown()])),
  RecordOutputs: t.Optional(t.Intersect([RecordOutputsSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const DescribeRecordInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    Id: t.Intersect([IdSchema, t.Unknown()]),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'DescribeRecordInput' },
)

export const DescribeServiceActionOutputSchema = t.Object({
  ServiceActionDetail: t.Optional(t.Intersect([ServiceActionDetailSchema, t.Unknown()])),
})

export const DescribeServiceActionInputSchema = t.Object(
  {
    Id: t.Intersect([IdSchema, t.Unknown()]),
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
  },
  { title: 'DescribeServiceActionInput' },
)

export const ExecutionParameterKeySchema = t.String({ minLength: 1, maxLength: 50 })

export const ExecutionParameterTypeSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ExecutionParameterValueSchema = t.String({ minLength: 0, maxLength: 512 })

export const ExecutionParameterValueListSchema = t.Array(ExecutionParameterValueSchema, {
  minItems: 0,
  maxItems: 25,
})

export const ExecutionParameterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ExecutionParameterKeySchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ExecutionParameterTypeSchema, t.Unknown()])),
    DefaultValues: t.Optional(t.Intersect([ExecutionParameterValueListSchema, t.Unknown()])),
  },
  {
    description:
      'Details of an execution parameter value that is passed to a self-service action when executed on a provisioned product.',
  },
)

export const ExecutionParametersSchema = t.Array(ExecutionParameterSchema)

export const DescribeServiceActionExecutionParametersOutputSchema = t.Object({
  ServiceActionParameters: t.Optional(t.Intersect([ExecutionParametersSchema, t.Unknown()])),
})

export const DescribeServiceActionExecutionParametersInputSchema = t.Object(
  {
    ProvisionedProductId: t.Intersect([IdSchema, t.Unknown()]),
    ServiceActionId: t.Intersect([IdSchema, t.Unknown()]),
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
  },
  { title: 'DescribeServiceActionExecutionParametersInput' },
)

export const DescribeTagOptionOutputSchema = t.Object({
  TagOptionDetail: t.Optional(t.Intersect([TagOptionDetailSchema, t.Unknown()])),
})

export const DescribeTagOptionInputSchema = t.Object(
  { Id: t.Intersect([TagOptionIdSchema, t.Unknown()]) },
  { title: 'DescribeTagOptionInput' },
)

export const DisableAWSOrganizationsAccessOutputSchema = t.Object({})

export const DisableAWSOrganizationsAccessInputSchema = t.Object(
  {},
  { title: 'DisableAWSOrganizationsAccessInput' },
)

export const DisassociateBudgetFromResourceOutputSchema = t.Object({})

export const DisassociateBudgetFromResourceInputSchema = t.Object(
  {
    BudgetName: t.Intersect([BudgetNameSchema, t.Unknown()]),
    ResourceId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DisassociateBudgetFromResourceInput' },
)

export const DisassociatePrincipalFromPortfolioOutputSchema = t.Object({})

export const DisassociatePrincipalFromPortfolioInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PortfolioId: t.Intersect([IdSchema, t.Unknown()]),
    PrincipalARN: t.Intersect([PrincipalARNSchema, t.Unknown()]),
    PrincipalType: t.Optional(t.Intersect([PrincipalTypeSchema, t.Unknown()])),
  },
  { title: 'DisassociatePrincipalFromPortfolioInput' },
)

export const DisassociateProductFromPortfolioOutputSchema = t.Object({})

export const DisassociateProductFromPortfolioInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    ProductId: t.Intersect([IdSchema, t.Unknown()]),
    PortfolioId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DisassociateProductFromPortfolioInput' },
)

export const DisassociateServiceActionFromProvisioningArtifactOutputSchema = t.Object({})

export const DisassociateServiceActionFromProvisioningArtifactInputSchema = t.Object(
  {
    ProductId: t.Intersect([IdSchema, t.Unknown()]),
    ProvisioningArtifactId: t.Intersect([IdSchema, t.Unknown()]),
    ServiceActionId: t.Intersect([IdSchema, t.Unknown()]),
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
  },
  { title: 'DisassociateServiceActionFromProvisioningArtifactInput' },
)

export const DisassociateTagOptionFromResourceOutputSchema = t.Object({})

export const DisassociateTagOptionFromResourceInputSchema = t.Object(
  {
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    TagOptionId: t.Intersect([TagOptionIdSchema, t.Unknown()]),
  },
  { title: 'DisassociateTagOptionFromResourceInput' },
)

export const EnableAWSOrganizationsAccessOutputSchema = t.Object({})

export const EnableAWSOrganizationsAccessInputSchema = t.Object(
  {},
  { title: 'EnableAWSOrganizationsAccessInput' },
)

export const ExecuteProvisionedProductPlanOutputSchema = t.Object({
  RecordDetail: t.Optional(t.Intersect([RecordDetailSchema, t.Unknown()])),
})

export const ExecuteProvisionedProductPlanInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PlanId: t.Intersect([IdSchema, t.Unknown()]),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'ExecuteProvisionedProductPlanInput' },
)

export const ExecuteProvisionedProductServiceActionOutputSchema = t.Object({
  RecordDetail: t.Optional(t.Intersect([RecordDetailSchema, t.Unknown()])),
})

export const ExecutionParameterMapSchema = t.Record(t.String(), ExecutionParameterValueListSchema, {
  minProperties: 1,
  maxProperties: 200,
})

export const ExecuteProvisionedProductServiceActionInputSchema = t.Object(
  {
    ProvisionedProductId: t.Intersect([IdSchema, t.Unknown()]),
    ServiceActionId: t.Intersect([IdSchema, t.Unknown()]),
    ExecuteToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ExecutionParameterMapSchema, t.Unknown()])),
  },
  { title: 'ExecuteProvisionedProductServiceActionInput' },
)

export const AccessStatusSchema = t.UnionEnum(['ENABLED', 'UNDER_CHANGE', 'DISABLED'], {
  default: undefined,
})

export const GetAWSOrganizationsAccessStatusOutputSchema = t.Object({
  AccessStatus: t.Optional(t.Intersect([AccessStatusSchema, t.Unknown()])),
})

export const GetAWSOrganizationsAccessStatusInputSchema = t.Object(
  {},
  { title: 'GetAWSOrganizationsAccessStatusInput' },
)

export const GetProvisionedProductOutputsOutputSchema = t.Object({
  Outputs: t.Optional(t.Intersect([RecordOutputsSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const OutputKeysSchema = t.Array(OutputKeySchema, { maxItems: 60 })

export const GetProvisionedProductOutputsInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    ProvisionedProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProvisionedProductName: t.Optional(t.Intersect([ProvisionedProductNameSchema, t.Unknown()])),
    OutputKeys: t.Optional(t.Intersect([OutputKeysSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { title: 'GetProvisionedProductOutputsInput' },
)

export const ImportAsProvisionedProductOutputSchema = t.Object({
  RecordDetail: t.Optional(RecordDetailSchema),
})

export const PhysicalIdSchema = t.String()

export const ImportAsProvisionedProductInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    ProductId: t.Intersect([IdSchema, t.Unknown()]),
    ProvisioningArtifactId: t.Intersect([IdSchema, t.Unknown()]),
    ProvisionedProductName: t.Intersect([ProvisionedProductNameSchema, t.Unknown()]),
    PhysicalId: t.Intersect([PhysicalIdSchema, t.Unknown()]),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'ImportAsProvisionedProductInput' },
)

export const PortfolioDetailsSchema = t.Array(PortfolioDetailSchema)

export const ListAcceptedPortfolioSharesOutputSchema = t.Object({
  PortfolioDetails: t.Optional(t.Intersect([PortfolioDetailsSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListAcceptedPortfolioSharesInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeMax100Schema, t.Unknown()])),
    PortfolioShareType: t.Optional(t.Intersect([PortfolioShareTypeSchema, t.Unknown()])),
  },
  { title: 'ListAcceptedPortfolioSharesInput' },
)

export const ListBudgetsForResourceOutputSchema = t.Object({
  Budgets: t.Optional(t.Intersect([BudgetsSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListBudgetsForResourceInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    ResourceId: t.Intersect([IdSchema, t.Unknown()]),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { title: 'ListBudgetsForResourceInput' },
)

export const ConstraintDetailsSchema = t.Array(ConstraintDetailSchema)

export const ListConstraintsForPortfolioOutputSchema = t.Object({
  ConstraintDetails: t.Optional(t.Intersect([ConstraintDetailsSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListConstraintsForPortfolioInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PortfolioId: t.Intersect([IdSchema, t.Unknown()]),
    ProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { title: 'ListConstraintsForPortfolioInput' },
)

export const LaunchPathSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ConstraintSummaries: t.Optional(t.Intersect([ConstraintSummariesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([PortfolioNameSchema, t.Unknown()])),
  },
  { description: 'Summary information about a product path for a user.' },
)

export const LaunchPathSummariesSchema = t.Array(LaunchPathSummarySchema)

export const ListLaunchPathsOutputSchema = t.Object({
  LaunchPathSummaries: t.Optional(t.Intersect([LaunchPathSummariesSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListLaunchPathsInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    ProductId: t.Intersect([IdSchema, t.Unknown()]),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { title: 'ListLaunchPathsInput' },
)

export const OrganizationNodesSchema = t.Array(OrganizationNodeSchema)

export const ListOrganizationPortfolioAccessOutputSchema = t.Object({
  OrganizationNodes: t.Optional(t.Intersect([OrganizationNodesSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListOrganizationPortfolioAccessInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PortfolioId: t.Intersect([IdSchema, t.Unknown()]),
    OrganizationNodeType: t.Intersect([OrganizationNodeTypeSchema, t.Unknown()]),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'ListOrganizationPortfolioAccessInput' },
)

export const AccountIdsSchema = t.Array(AccountIdSchema)

export const ListPortfolioAccessOutputSchema = t.Object({
  AccountIds: t.Optional(t.Intersect([AccountIdsSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListPortfolioAccessInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PortfolioId: t.Intersect([IdSchema, t.Unknown()]),
    OrganizationParentId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeMax100Schema, t.Unknown()])),
  },
  { title: 'ListPortfolioAccessInput' },
)

export const ListPortfoliosOutputSchema = t.Object({
  PortfolioDetails: t.Optional(t.Intersect([PortfolioDetailsSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListPortfoliosInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeMax100Schema, t.Unknown()])),
  },
  { title: 'ListPortfoliosInput' },
)

export const ListPortfoliosForProductOutputSchema = t.Object({
  PortfolioDetails: t.Optional(t.Intersect([PortfolioDetailsSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListPortfoliosForProductInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    ProductId: t.Intersect([IdSchema, t.Unknown()]),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeMax100Schema, t.Unknown()])),
  },
  { title: 'ListPortfoliosForProductInput' },
)

export const PrincipalSchema = t.Object(
  {
    PrincipalARN: t.Optional(t.Intersect([PrincipalARNSchema, t.Unknown()])),
    PrincipalType: t.Optional(t.Intersect([PrincipalTypeSchema, t.Unknown()])),
  },
  { description: 'Information about a principal.' },
)

export const PrincipalsSchema = t.Array(PrincipalSchema)

export const ListPrincipalsForPortfolioOutputSchema = t.Object({
  Principals: t.Optional(t.Intersect([PrincipalsSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListPrincipalsForPortfolioInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PortfolioId: t.Intersect([IdSchema, t.Unknown()]),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { title: 'ListPrincipalsForPortfolioInput' },
)

export const ProvisionedProductPlanSummarySchema = t.Object(
  {
    PlanName: t.Optional(t.Intersect([ProvisionedProductPlanNameSchema, t.Unknown()])),
    PlanId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProvisionProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProvisionProductName: t.Optional(t.Intersect([ProvisionedProductNameSchema, t.Unknown()])),
    PlanType: t.Optional(t.Intersect([ProvisionedProductPlanTypeSchema, t.Unknown()])),
    ProvisioningArtifactId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  },
  { description: 'Summary information about a plan.' },
)

export const ProvisionedProductPlansSchema = t.Array(ProvisionedProductPlanSummarySchema)

export const ListProvisionedProductPlansOutputSchema = t.Object({
  ProvisionedProductPlans: t.Optional(t.Intersect([ProvisionedProductPlansSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const AccessLevelFilterKeySchema = t.UnionEnum(['Account', 'Role', 'User'], {
  default: undefined,
})

export const AccessLevelFilterValueSchema = t.String()

export const AccessLevelFilterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([AccessLevelFilterKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([AccessLevelFilterValueSchema, t.Unknown()])),
  },
  { description: 'The access level to use to filter results.' },
)

export const ListProvisionedProductPlansInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    ProvisionProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    AccessLevelFilter: t.Optional(t.Intersect([AccessLevelFilterSchema, t.Unknown()])),
  },
  { title: 'ListProvisionedProductPlansInput' },
)

export const ProvisioningArtifactDetailsSchema = t.Array(ProvisioningArtifactDetailSchema)

export const ListProvisioningArtifactsOutputSchema = t.Object({
  ProvisioningArtifactDetails: t.Optional(
    t.Intersect([ProvisioningArtifactDetailsSchema, t.Unknown()]),
  ),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListProvisioningArtifactsInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    ProductId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'ListProvisioningArtifactsInput' },
)

export const ProvisioningArtifactViewSchema = t.Object(
  {
    ProductViewSummary: t.Optional(t.Intersect([ProductViewSummarySchema, t.Unknown()])),
    ProvisioningArtifact: t.Optional(t.Intersect([ProvisioningArtifactSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains summary information about a product view and a provisioning artifact.',
  },
)

export const ProvisioningArtifactViewsSchema = t.Array(ProvisioningArtifactViewSchema)

export const ListProvisioningArtifactsForServiceActionOutputSchema = t.Object({
  ProvisioningArtifactViews: t.Optional(
    t.Intersect([ProvisioningArtifactViewsSchema, t.Unknown()]),
  ),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListProvisioningArtifactsForServiceActionInputSchema = t.Object(
  {
    ServiceActionId: t.Intersect([IdSchema, t.Unknown()]),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
  },
  { title: 'ListProvisioningArtifactsForServiceActionInput' },
)

export const RecordDetailsSchema = t.Array(RecordDetailSchema)

export const ListRecordHistoryOutputSchema = t.Object({
  RecordDetails: t.Optional(t.Intersect([RecordDetailsSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const SearchFilterKeySchema = t.String()

export const SearchFilterValueSchema = t.String()

export const ListRecordHistorySearchFilterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([SearchFilterKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([SearchFilterValueSchema, t.Unknown()])),
  },
  { description: 'The search filter to use when listing history records.' },
)

export const ListRecordHistoryInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    AccessLevelFilter: t.Optional(t.Intersect([AccessLevelFilterSchema, t.Unknown()])),
    SearchFilter: t.Optional(t.Intersect([ListRecordHistorySearchFilterSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { title: 'ListRecordHistoryInput' },
)

export const ResourceDetailIdSchema = t.String()

export const ResourceDetailARNSchema = t.String()

export const ResourceDetailNameSchema = t.String()

export const ResourceDetailDescriptionSchema = t.String()

export const ResourceDetailCreatedTimeSchema = t.Date()

export const ResourceDetailSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceDetailIdSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([ResourceDetailARNSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ResourceDetailNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ResourceDetailDescriptionSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([ResourceDetailCreatedTimeSchema, t.Unknown()])),
  },
  { description: 'Information about a resource.' },
)

export const ResourceDetailsSchema = t.Array(ResourceDetailSchema)

export const ListResourcesForTagOptionOutputSchema = t.Object({
  ResourceDetails: t.Optional(t.Intersect([ResourceDetailsSchema, t.Unknown()])),
  PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ResourceTypeSchema = t.String()

export const ListResourcesForTagOptionInputSchema = t.Object(
  {
    TagOptionId: t.Intersect([TagOptionIdSchema, t.Unknown()]),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { title: 'ListResourcesForTagOptionInput' },
)

export const ServiceActionSummariesSchema = t.Array(ServiceActionSummarySchema)

export const ListServiceActionsOutputSchema = t.Object({
  ServiceActionSummaries: t.Optional(t.Intersect([ServiceActionSummariesSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListServiceActionsInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { title: 'ListServiceActionsInput' },
)

export const ListServiceActionsForProvisioningArtifactOutputSchema = t.Object({
  ServiceActionSummaries: t.Optional(t.Intersect([ServiceActionSummariesSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListServiceActionsForProvisioningArtifactInputSchema = t.Object(
  {
    ProductId: t.Intersect([IdSchema, t.Unknown()]),
    ProvisioningArtifactId: t.Intersect([IdSchema, t.Unknown()]),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
  },
  { title: 'ListServiceActionsForProvisioningArtifactInput' },
)

export const StackInstanceStatusSchema = t.UnionEnum(['CURRENT', 'OUTDATED', 'INOPERABLE'], {
  default: undefined,
})

export const StackInstanceSchema = t.Object(
  {
    Account: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    StackInstanceStatus: t.Optional(t.Intersect([StackInstanceStatusSchema, t.Unknown()])),
  },
  {
    description:
      "An CloudFormation stack, in a specific account and Region, that's part of a stack set operation. A stack instance is a reference to an attempted or actual stack in a given account within a given Region. A stack instance can exist without a stack—for example, if the stack couldn't be created for some reason. A stack instance is associated with only one stack set. Each stack instance contains the ID of its associated stack set, as well as the ID of the actual stack and the stack status. ",
  },
)

export const StackInstancesSchema = t.Array(StackInstanceSchema)

export const ListStackInstancesForProvisionedProductOutputSchema = t.Object({
  StackInstances: t.Optional(t.Intersect([StackInstancesSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListStackInstancesForProvisionedProductInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    ProvisionedProductId: t.Intersect([IdSchema, t.Unknown()]),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'ListStackInstancesForProvisionedProductInput' },
)

export const ListTagOptionsOutputSchema = t.Object({
  TagOptionDetails: t.Optional(t.Intersect([TagOptionDetailsSchema, t.Unknown()])),
  PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ListTagOptionsFiltersSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagOptionKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TagOptionValueSchema, t.Unknown()])),
    Active: t.Optional(t.Intersect([TagOptionActiveSchema, t.Unknown()])),
  },
  { description: 'Filters to use when listing TagOptions.' },
)

export const ListTagOptionsInputSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([ListTagOptionsFiltersSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { title: 'ListTagOptionsInput' },
)

export const NotifyProvisionProductEngineWorkflowResultOutputSchema = t.Object({})

export const EngineWorkflowTokenSchema = t.String({
  pattern: '[0-9A-Za-z+\\/=]+',
  minLength: 1,
  maxLength: 20000,
})

export const EngineWorkflowStatusSchema = t.UnionEnum(['SUCCEEDED', 'FAILED'], {
  default: undefined,
})

export const EngineWorkflowFailureReasonSchema = t.String({
  pattern: '[\\u0009\\u000a\\u000d\\u0020-\\uD7FF\\uE000-\\uFFFD]*',
  minLength: 1,
  maxLength: 2048,
})

export const UniqueTagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const UniqueTagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]*)$',
  minLength: 1,
  maxLength: 256,
})

export const UniqueTagResourceIdentifierSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([UniqueTagKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([UniqueTagValueSchema, t.Unknown()])),
  },
  {
    description:
      ' The unique key-value pair for a tag that identifies provisioned product resources. ',
  },
)

export const EngineWorkflowResourceIdentifierSchema = t.Object(
  { UniqueTag: t.Optional(t.Intersect([UniqueTagResourceIdentifierSchema, t.Unknown()])) },
  {
    description:
      ' The ID for the provisioned product resources that are part of a resource group. ',
  },
)

export const NotifyProvisionProductEngineWorkflowResultInputSchema = t.Object(
  {
    WorkflowToken: t.Intersect([EngineWorkflowTokenSchema, t.Unknown()]),
    RecordId: t.Intersect([IdSchema, t.Unknown()]),
    Status: t.Intersect([EngineWorkflowStatusSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([EngineWorkflowFailureReasonSchema, t.Unknown()])),
    ResourceIdentifier: t.Optional(
      t.Intersect([EngineWorkflowResourceIdentifierSchema, t.Unknown()]),
    ),
    Outputs: t.Optional(t.Intersect([RecordOutputsSchema, t.Unknown()])),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'NotifyProvisionProductEngineWorkflowResultInput' },
)

export const NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema = t.Object({})

export const NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema = t.Object(
  {
    WorkflowToken: t.Intersect([EngineWorkflowTokenSchema, t.Unknown()]),
    RecordId: t.Intersect([IdSchema, t.Unknown()]),
    Status: t.Intersect([EngineWorkflowStatusSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([EngineWorkflowFailureReasonSchema, t.Unknown()])),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'NotifyTerminateProvisionedProductEngineWorkflowResultInput' },
)

export const NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema = t.Object({})

export const NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema = t.Object(
  {
    WorkflowToken: t.Intersect([EngineWorkflowTokenSchema, t.Unknown()]),
    RecordId: t.Intersect([IdSchema, t.Unknown()]),
    Status: t.Intersect([EngineWorkflowStatusSchema, t.Unknown()]),
    FailureReason: t.Optional(t.Intersect([EngineWorkflowFailureReasonSchema, t.Unknown()])),
    Outputs: t.Optional(t.Intersect([RecordOutputsSchema, t.Unknown()])),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'NotifyUpdateProvisionedProductEngineWorkflowResultInput' },
)

export const ProvisionProductOutputSchema = t.Object({
  RecordDetail: t.Optional(t.Intersect([RecordDetailSchema, t.Unknown()])),
})

export const ProvisioningParameterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([ParameterKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ParameterValueSchema, t.Unknown()])),
  },
  { description: 'Information about a parameter used to provision a product.' },
)

export const ProvisioningParametersSchema = t.Array(ProvisioningParameterSchema)

export const StackSetFailureToleranceCountSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
})

export const StackSetFailureTolerancePercentageSchema = t.Integer({ minimum: 0, maximum: 100 })

export const StackSetMaxConcurrencyCountSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const StackSetMaxConcurrencyPercentageSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ProvisioningPreferencesSchema = t.Object(
  {
    StackSetAccounts: t.Optional(t.Intersect([StackSetAccountsSchema, t.Unknown()])),
    StackSetRegions: t.Optional(t.Intersect([StackSetRegionsSchema, t.Unknown()])),
    StackSetFailureToleranceCount: t.Optional(
      t.Intersect([StackSetFailureToleranceCountSchema, t.Unknown()]),
    ),
    StackSetFailureTolerancePercentage: t.Optional(
      t.Intersect([StackSetFailureTolerancePercentageSchema, t.Unknown()]),
    ),
    StackSetMaxConcurrencyCount: t.Optional(
      t.Intersect([StackSetMaxConcurrencyCountSchema, t.Unknown()]),
    ),
    StackSetMaxConcurrencyPercentage: t.Optional(
      t.Intersect([StackSetMaxConcurrencyPercentageSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The user-defined preferences that will be applied when updating a provisioned product. Not all preferences are applicable to all provisioned product type</p> <p>One or more Amazon Web Services accounts that will have access to the provisioned product.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The Amazon Web Services accounts specified should be within the list of accounts in the <code>STACKSET</code> constraint. To get the list of accounts in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all accounts from the <code>STACKSET</code> constraint.</p>',
  },
)

export const ProvisionProductInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    ProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProductName: t.Optional(t.Intersect([ProductViewNameSchema, t.Unknown()])),
    ProvisioningArtifactId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProvisioningArtifactName: t.Optional(
      t.Intersect([ProvisioningArtifactNameSchema, t.Unknown()]),
    ),
    PathId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    PathName: t.Optional(t.Intersect([PortfolioDisplayNameSchema, t.Unknown()])),
    ProvisionedProductName: t.Intersect([ProvisionedProductNameSchema, t.Unknown()]),
    ProvisioningParameters: t.Optional(t.Intersect([ProvisioningParametersSchema, t.Unknown()])),
    ProvisioningPreferences: t.Optional(t.Intersect([ProvisioningPreferencesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    NotificationArns: t.Optional(t.Intersect([NotificationArnsSchema, t.Unknown()])),
    ProvisionToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'ProvisionProductInput' },
)

export const RejectPortfolioShareOutputSchema = t.Object({})

export const RejectPortfolioShareInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PortfolioId: t.Intersect([IdSchema, t.Unknown()]),
    PortfolioShareType: t.Optional(t.Intersect([PortfolioShareTypeSchema, t.Unknown()])),
  },
  { title: 'RejectPortfolioShareInput' },
)

export const ProvisionedProductDetailsSchema = t.Array(ProvisionedProductDetailSchema)

export const ScanProvisionedProductsOutputSchema = t.Object({
  ProvisionedProducts: t.Optional(t.Intersect([ProvisionedProductDetailsSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ScanProvisionedProductsInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    AccessLevelFilter: t.Optional(t.Intersect([AccessLevelFilterSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { title: 'ScanProvisionedProductsInput' },
)

export const ProductViewSummariesSchema = t.Array(ProductViewSummarySchema)

export const AttributeValueSchema = t.String()

export const ApproximateCountSchema = t.Integer({ maximum: 9007199254740991 })

export const ProductViewAggregationValueSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    ApproximateCount: t.Optional(t.Intersect([ApproximateCountSchema, t.Unknown()])),
  },
  {
    description:
      'A single product view aggregation value/count pair, containing metadata about each product to which the calling user has access.',
  },
)

export const ProductViewAggregationValuesSchema = t.Array(ProductViewAggregationValueSchema)

export const ProductViewAggregationsSchema = t.Record(
  t.String(),
  ProductViewAggregationValuesSchema,
)

export const SearchProductsOutputSchema = t.Object({
  ProductViewSummaries: t.Optional(t.Intersect([ProductViewSummariesSchema, t.Unknown()])),
  ProductViewAggregations: t.Optional(t.Intersect([ProductViewAggregationsSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ProductViewFilterValueSchema = t.String()

export const ProductViewFilterValuesSchema = t.Array(ProductViewFilterValueSchema)

export const ProductViewFiltersSchema = t.Record(t.String(), ProductViewFilterValuesSchema)

export const ProductViewSortBySchema = t.UnionEnum(['Title', 'VersionCount', 'CreationDate'], {
  default: undefined,
})

export const SortOrderSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })

export const SearchProductsInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([ProductViewFiltersSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeMax100Schema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([ProductViewSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { title: 'SearchProductsInput' },
)

export const ProductViewDetailsSchema = t.Array(ProductViewDetailSchema)

export const SearchProductsAsAdminOutputSchema = t.Object({
  ProductViewDetails: t.Optional(t.Intersect([ProductViewDetailsSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ProductSourceSchema = t.Literal('ACCOUNT')

export const SearchProductsAsAdminInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PortfolioId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([ProductViewFiltersSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([ProductViewSortBySchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    ProductSource: t.Optional(t.Intersect([ProductSourceSchema, t.Unknown()])),
  },
  { title: 'SearchProductsAsAdminInput' },
)

export const UserArnSchema = t.String()

export const UserArnSessionSchema = t.String()

export const ProvisionedProductAttributeSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ProvisionedProductNameOrArnSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ProvisionedProductNameOrArnSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ProvisionedProductTypeSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ProvisionedProductStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([ProvisionedProductStatusMessageSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([CreatedTimeSchema, t.Unknown()])),
    IdempotencyToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    LastRecordId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    LastProvisioningRecordId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    LastSuccessfulProvisioningRecordId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    PhysicalId: t.Optional(t.Intersect([PhysicalIdSchema, t.Unknown()])),
    ProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProductName: t.Optional(t.Intersect([ProductViewNameSchema, t.Unknown()])),
    ProvisioningArtifactId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProvisioningArtifactName: t.Optional(
      t.Intersect([ProvisioningArtifactNameSchema, t.Unknown()]),
    ),
    UserArn: t.Optional(t.Intersect([UserArnSchema, t.Unknown()])),
    UserArnSession: t.Optional(t.Intersect([UserArnSessionSchema, t.Unknown()])),
  },
  { description: 'Information about a provisioned product.' },
)

export const ProvisionedProductAttributesSchema = t.Array(ProvisionedProductAttributeSchema)

export const TotalResultsCountSchema = t.Integer({ maximum: 9007199254740991 })

export const SearchProvisionedProductsOutputSchema = t.Object({
  ProvisionedProducts: t.Optional(t.Intersect([ProvisionedProductAttributesSchema, t.Unknown()])),
  TotalResultsCount: t.Optional(t.Intersect([TotalResultsCountSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
})

export const ProvisionedProductViewFilterValueSchema = t.String()

export const ProvisionedProductViewFilterValuesSchema = t.Array(
  ProvisionedProductViewFilterValueSchema,
)

export const ProvisionedProductFiltersSchema = t.Record(
  t.String(),
  ProvisionedProductViewFilterValuesSchema,
)

export const SortFieldSchema = t.String()

export const SearchProvisionedProductsPageSizeSchema = t.Integer({ minimum: 0, maximum: 100 })

export const SearchProvisionedProductsInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    AccessLevelFilter: t.Optional(t.Intersect([AccessLevelFilterSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([ProvisionedProductFiltersSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortFieldSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([SearchProvisionedProductsPageSizeSchema, t.Unknown()])),
    PageToken: t.Optional(t.Intersect([PageTokenSchema, t.Unknown()])),
  },
  { title: 'SearchProvisionedProductsInput' },
)

export const TerminateProvisionedProductOutputSchema = t.Object({
  RecordDetail: t.Optional(t.Intersect([RecordDetailSchema, t.Unknown()])),
})

export const RetainPhysicalResourcesSchema = t.Boolean()

export const TerminateProvisionedProductInputSchema = t.Object(
  {
    ProvisionedProductName: t.Optional(
      t.Intersect([ProvisionedProductNameOrArnSchema, t.Unknown()]),
    ),
    ProvisionedProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    TerminateToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
    IgnoreErrors: t.Optional(t.Intersect([IgnoreErrorsSchema, t.Unknown()])),
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    RetainPhysicalResources: t.Optional(t.Intersect([RetainPhysicalResourcesSchema, t.Unknown()])),
  },
  { title: 'TerminateProvisionedProductInput' },
)

export const UpdateConstraintOutputSchema = t.Object({
  ConstraintDetail: t.Optional(t.Intersect([ConstraintDetailSchema, t.Unknown()])),
  ConstraintParameters: t.Optional(t.Intersect([ConstraintParametersSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
})

export const UpdateConstraintInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    Id: t.Intersect([IdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ConstraintDescriptionSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ConstraintParametersSchema, t.Unknown()])),
  },
  { title: 'UpdateConstraintInput' },
)

export const UpdatePortfolioOutputSchema = t.Object({
  PortfolioDetail: t.Optional(t.Intersect([PortfolioDetailSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const TagKeysSchema = t.Array(TagKeySchema)

export const UpdatePortfolioInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    Id: t.Intersect([IdSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([PortfolioDisplayNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([PortfolioDescriptionSchema, t.Unknown()])),
    ProviderName: t.Optional(t.Intersect([ProviderNameSchema, t.Unknown()])),
    AddTags: t.Optional(t.Intersect([AddTagsSchema, t.Unknown()])),
    RemoveTags: t.Optional(t.Intersect([TagKeysSchema, t.Unknown()])),
  },
  { title: 'UpdatePortfolioInput' },
)

export const UpdatePortfolioShareOutputSchema = t.Object({
  PortfolioShareToken: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ShareStatusSchema, t.Unknown()])),
})

export const NullableBooleanSchema = t.Boolean()

export const UpdatePortfolioShareInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    PortfolioId: t.Intersect([IdSchema, t.Unknown()]),
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    OrganizationNode: t.Optional(OrganizationNodeSchema),
    ShareTagOptions: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    SharePrincipals: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { title: 'UpdatePortfolioShareInput' },
)

export const UpdateProductOutputSchema = t.Object({
  ProductViewDetail: t.Optional(t.Intersect([ProductViewDetailSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const UpdateProductInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    Id: t.Intersect([IdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ProductViewNameSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([ProductViewOwnerSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ProductViewShortDescriptionSchema, t.Unknown()])),
    Distributor: t.Optional(t.Intersect([ProductViewOwnerSchema, t.Unknown()])),
    SupportDescription: t.Optional(t.Intersect([SupportDescriptionSchema, t.Unknown()])),
    SupportEmail: t.Optional(t.Intersect([SupportEmailSchema, t.Unknown()])),
    SupportUrl: t.Optional(t.Intersect([SupportUrlSchema, t.Unknown()])),
    AddTags: t.Optional(t.Intersect([AddTagsSchema, t.Unknown()])),
    RemoveTags: t.Optional(t.Intersect([TagKeysSchema, t.Unknown()])),
    SourceConnection: t.Optional(t.Intersect([SourceConnectionSchema, t.Unknown()])),
  },
  { title: 'UpdateProductInput' },
)

export const UpdateProvisionedProductOutputSchema = t.Object({
  RecordDetail: t.Optional(t.Intersect([RecordDetailSchema, t.Unknown()])),
})

export const StackSetOperationTypeSchema = t.UnionEnum(['CREATE', 'UPDATE', 'DELETE'], {
  default: undefined,
})

export const UpdateProvisioningPreferencesSchema = t.Object(
  {
    StackSetAccounts: t.Optional(t.Intersect([StackSetAccountsSchema, t.Unknown()])),
    StackSetRegions: t.Optional(t.Intersect([StackSetRegionsSchema, t.Unknown()])),
    StackSetFailureToleranceCount: t.Optional(
      t.Intersect([StackSetFailureToleranceCountSchema, t.Unknown()]),
    ),
    StackSetFailureTolerancePercentage: t.Optional(
      t.Intersect([StackSetFailureTolerancePercentageSchema, t.Unknown()]),
    ),
    StackSetMaxConcurrencyCount: t.Optional(
      t.Intersect([StackSetMaxConcurrencyCountSchema, t.Unknown()]),
    ),
    StackSetMaxConcurrencyPercentage: t.Optional(
      t.Intersect([StackSetMaxConcurrencyPercentageSchema, t.Unknown()]),
    ),
    StackSetOperationType: t.Optional(t.Intersect([StackSetOperationTypeSchema, t.Unknown()])),
  },
  {
    description:
      'The user-defined preferences that will be applied when updating a provisioned product. Not all preferences are applicable to all provisioned product types.',
  },
)

export const UpdateProvisionedProductInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    ProvisionedProductName: t.Optional(
      t.Intersect([ProvisionedProductNameOrArnSchema, t.Unknown()]),
    ),
    ProvisionedProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProductName: t.Optional(t.Intersect([ProductViewNameSchema, t.Unknown()])),
    ProvisioningArtifactId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    ProvisioningArtifactName: t.Optional(
      t.Intersect([ProvisioningArtifactNameSchema, t.Unknown()]),
    ),
    PathId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    PathName: t.Optional(t.Intersect([PortfolioDisplayNameSchema, t.Unknown()])),
    ProvisioningParameters: t.Optional(
      t.Intersect([UpdateProvisioningParametersSchema, t.Unknown()]),
    ),
    ProvisioningPreferences: t.Optional(
      t.Intersect([UpdateProvisioningPreferencesSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    UpdateToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'UpdateProvisionedProductInput' },
)

export const PropertyValueSchema = t.String({ minLength: 0, maxLength: 1024 })

export const ProvisionedProductPropertiesSchema = t.Record(t.String(), PropertyValueSchema, {
  minProperties: 1,
  maxProperties: 100,
})

export const UpdateProvisionedProductPropertiesOutputSchema = t.Object({
  ProvisionedProductId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  ProvisionedProductProperties: t.Optional(
    t.Intersect([ProvisionedProductPropertiesSchema, t.Unknown()]),
  ),
  RecordId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([RecordStatusSchema, t.Unknown()])),
})

export const UpdateProvisionedProductPropertiesInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    ProvisionedProductId: t.Intersect([IdSchema, t.Unknown()]),
    ProvisionedProductProperties: t.Intersect([ProvisionedProductPropertiesSchema, t.Unknown()]),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'UpdateProvisionedProductPropertiesInput' },
)

export const UpdateProvisioningArtifactOutputSchema = t.Object({
  ProvisioningArtifactDetail: t.Optional(
    t.Intersect([ProvisioningArtifactDetailSchema, t.Unknown()]),
  ),
  Info: t.Optional(t.Intersect([ProvisioningArtifactInfoSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
})

export const UpdateProvisioningArtifactInputSchema = t.Object(
  {
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
    ProductId: t.Intersect([IdSchema, t.Unknown()]),
    ProvisioningArtifactId: t.Intersect([IdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ProvisioningArtifactNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ProvisioningArtifactDescriptionSchema, t.Unknown()])),
    Active: t.Optional(t.Intersect([ProvisioningArtifactActiveSchema, t.Unknown()])),
    Guidance: t.Optional(t.Intersect([ProvisioningArtifactGuidanceSchema, t.Unknown()])),
  },
  { title: 'UpdateProvisioningArtifactInput' },
)

export const UpdateServiceActionOutputSchema = t.Object({
  ServiceActionDetail: t.Optional(t.Intersect([ServiceActionDetailSchema, t.Unknown()])),
})

export const UpdateServiceActionInputSchema = t.Object(
  {
    Id: t.Intersect([IdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ServiceActionNameSchema, t.Unknown()])),
    Definition: t.Optional(t.Intersect([ServiceActionDefinitionMapSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ServiceActionDescriptionSchema, t.Unknown()])),
    AcceptLanguage: t.Optional(t.Intersect([AcceptLanguageSchema, t.Unknown()])),
  },
  { title: 'UpdateServiceActionInput' },
)

export const UpdateTagOptionOutputSchema = t.Object({
  TagOptionDetail: t.Optional(t.Intersect([TagOptionDetailSchema, t.Unknown()])),
})

export const UpdateTagOptionInputSchema = t.Object(
  {
    Id: t.Intersect([TagOptionIdSchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([TagOptionValueSchema, t.Unknown()])),
    Active: t.Optional(t.Intersect([TagOptionActiveSchema, t.Unknown()])),
  },
  { title: 'UpdateTagOptionInput' },
)

export const ProductViewAggregationTypeSchema = t.String()

export const ProductViewFilterBySchema = t.UnionEnum(
  ['FullTextSearch', 'Owner', 'ProductType', 'SourceProductId'],
  { default: undefined },
)

export const PropertyKeySchema = t.UnionEnum(['OWNER', 'LAUNCH_ROLE'], { default: undefined })

export const ProvisionedProductViewFilterBySchema = t.Literal('SearchQuery')

export const ProvisioningArtifactInfoKeySchema = t.String()

export const ProvisioningArtifactPropertyNameSchema = t.Literal('Id')

export const ServiceActionDefinitionKeySchema = t.UnionEnum(
  ['Name', 'Version', 'AssumeRole', 'Parameters'],
  { default: undefined },
)
