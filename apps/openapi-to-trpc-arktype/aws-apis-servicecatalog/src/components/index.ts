import { type } from 'arktype'

export const AcceptPortfolioShareOutputSchema = type({})

export type AcceptPortfolioShareOutputSchema = typeof AcceptPortfolioShareOutputSchema.infer

export const AcceptLanguageSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
)

export type AcceptLanguageSchema = typeof AcceptLanguageSchema.infer

export const IdSchema = type('string')
  .and(/^[a-zA-Z0-9_\-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type IdSchema = typeof IdSchema.infer

export const PortfolioShareTypeSchema = type(
  "'IMPORTED' | 'AWS_SERVICECATALOG' | 'AWS_ORGANIZATIONS'",
)

export type PortfolioShareTypeSchema = typeof PortfolioShareTypeSchema.infer

export const AcceptPortfolioShareInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  PortfolioId: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
  'PortfolioShareType?': type(PortfolioShareTypeSchema).and(
    type('unknown').describe(
      '<p>The type of shared portfolios to accept. The default is to accept imported portfolios.</p> <ul> <li> <p> <code>AWS_ORGANIZATIONS</code> - Accept portfolios shared by the management account of your organization.</p> </li> <li> <p> <code>IMPORTED</code> - Accept imported portfolios.</p> </li> <li> <p> <code>AWS_SERVICECATALOG</code> - Not supported. (Throws ResourceNotFoundException.)</p> </li> </ul> <p>For example, <code>aws servicecatalog accept-portfolio-share --portfolio-id "port-2qwzkwxt3y5fk" --portfolio-share-type AWS_ORGANIZATIONS</code> </p>',
    ),
  ),
})

export type AcceptPortfolioShareInputSchema = typeof AcceptPortfolioShareInputSchema.infer

export const InvalidParametersExceptionSchema = type('unknown')

export type InvalidParametersExceptionSchema = typeof InvalidParametersExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededExceptionSchema = typeof LimitExceededExceptionSchema.infer

export const AssociateBudgetWithResourceOutputSchema = type({})

export type AssociateBudgetWithResourceOutputSchema =
  typeof AssociateBudgetWithResourceOutputSchema.infer

export const BudgetNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type BudgetNameSchema = typeof BudgetNameSchema.infer

export const AssociateBudgetWithResourceInputSchema = type({
  BudgetName: type(BudgetNameSchema).and(
    type('unknown').describe('The name of the budget you want to associate.'),
  ),
  ResourceId: type(IdSchema).and(
    type('unknown').describe(' The resource identifier. Either a portfolio-id or a product-id.'),
  ),
})

export type AssociateBudgetWithResourceInputSchema =
  typeof AssociateBudgetWithResourceInputSchema.infer

export const DuplicateResourceExceptionSchema = type('unknown')

export type DuplicateResourceExceptionSchema = typeof DuplicateResourceExceptionSchema.infer

export const AssociatePrincipalWithPortfolioOutputSchema = type({})

export type AssociatePrincipalWithPortfolioOutputSchema =
  typeof AssociatePrincipalWithPortfolioOutputSchema.infer

export const PrincipalARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type PrincipalARNSchema = typeof PrincipalARNSchema.infer

export const PrincipalTypeSchema = type("'IAM' | 'IAM_PATTERN'")

export type PrincipalTypeSchema = typeof PrincipalTypeSchema.infer

export const AssociatePrincipalWithPortfolioInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  PortfolioId: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
  PrincipalARN: type(PrincipalARNSchema).and(
    type('unknown').describe(
      '<p>The ARN of the principal (user, role, or group). This field allows an ARN with no <code>accountID</code> if <code>PrincipalType</code> is <code>IAM_PATTERN</code>. </p> <p>You can associate multiple <code>IAM</code> patterns even if the account has no principal with that name. This is useful in Principal Name Sharing if you want to share a principal without creating it in the account that owns the portfolio. </p>',
    ),
  ),
  PrincipalType: type(PrincipalTypeSchema).and(
    type('unknown').describe(
      'The principal type. The supported value is <code>IAM</code> if you use a fully defined ARN, or <code>IAM_PATTERN</code> if you use an ARN with no <code>accountID</code>. ',
    ),
  ),
})

export type AssociatePrincipalWithPortfolioInputSchema =
  typeof AssociatePrincipalWithPortfolioInputSchema.infer

export const AssociateProductWithPortfolioOutputSchema = type({})

export type AssociateProductWithPortfolioOutputSchema =
  typeof AssociateProductWithPortfolioOutputSchema.infer

export const AssociateProductWithPortfolioInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  ProductId: type(IdSchema).and(type('unknown').describe('The product identifier.')),
  PortfolioId: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
  'SourcePortfolioId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the source portfolio.'),
  ),
})

export type AssociateProductWithPortfolioInputSchema =
  typeof AssociateProductWithPortfolioInputSchema.infer

export const AssociateServiceActionWithProvisioningArtifactOutputSchema = type({})

export type AssociateServiceActionWithProvisioningArtifactOutputSchema =
  typeof AssociateServiceActionWithProvisioningArtifactOutputSchema.infer

export const AssociateServiceActionWithProvisioningArtifactInputSchema = type({
  ProductId: type(IdSchema).and(
    type('unknown').describe(
      'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
    ),
  ),
  ProvisioningArtifactId: type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
    ),
  ),
  ServiceActionId: type(IdSchema).and(
    type('unknown').describe(
      'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
    ),
  ),
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
})

export type AssociateServiceActionWithProvisioningArtifactInputSchema =
  typeof AssociateServiceActionWithProvisioningArtifactInputSchema.infer

export const AssociateTagOptionWithResourceOutputSchema = type({})

export type AssociateTagOptionWithResourceOutputSchema =
  typeof AssociateTagOptionWithResourceOutputSchema.infer

export const ResourceIdSchema = type('string')

export type ResourceIdSchema = typeof ResourceIdSchema.infer

export const TagOptionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type TagOptionIdSchema = typeof TagOptionIdSchema.infer

export const AssociateTagOptionWithResourceInputSchema = type({
  ResourceId: type(ResourceIdSchema).and(type('unknown').describe('The resource identifier.')),
  TagOptionId: type(TagOptionIdSchema).and(type('unknown').describe('The TagOption identifier.')),
})

export type AssociateTagOptionWithResourceInputSchema =
  typeof AssociateTagOptionWithResourceInputSchema.infer

export const TagOptionNotMigratedExceptionSchema = type('unknown')

export type TagOptionNotMigratedExceptionSchema = typeof TagOptionNotMigratedExceptionSchema.infer

export const InvalidStateExceptionSchema = type('unknown')

export type InvalidStateExceptionSchema = typeof InvalidStateExceptionSchema.infer

export const ServiceActionAssociationErrorCodeSchema = type(
  "'DUPLICATE_RESOURCE' | 'INTERNAL_FAILURE' | 'LIMIT_EXCEEDED' | 'RESOURCE_NOT_FOUND' | 'THROTTLING' | 'INVALID_PARAMETER'",
)

export type ServiceActionAssociationErrorCodeSchema =
  typeof ServiceActionAssociationErrorCodeSchema.infer

export const ServiceActionAssociationErrorMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ServiceActionAssociationErrorMessageSchema =
  typeof ServiceActionAssociationErrorMessageSchema.infer

export const FailedServiceActionAssociationSchema = type({
  'ServiceActionId?': type(IdSchema).and(
    type('unknown').describe(
      'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
    ),
  ),
  'ProductId?': type(IdSchema).and(
    type('unknown').describe(
      'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
    ),
  ),
  'ProvisioningArtifactId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
    ),
  ),
  'ErrorCode?': type(ServiceActionAssociationErrorCodeSchema).and(
    type('unknown').describe('The error code. Valid values are listed below.'),
  ),
  'ErrorMessage?': type(ServiceActionAssociationErrorMessageSchema).and(
    type('unknown').describe('A text description of the error.'),
  ),
}).describe(
  'An object containing information about the error, along with identifying information about the self-service action and its associations.',
)

export type FailedServiceActionAssociationSchema = typeof FailedServiceActionAssociationSchema.infer

export const FailedServiceActionAssociationsSchema = type(
  type(FailedServiceActionAssociationSchema).array(),
).and(type('unknown[] <= 50'))

export type FailedServiceActionAssociationsSchema =
  typeof FailedServiceActionAssociationsSchema.infer

export const BatchAssociateServiceActionWithProvisioningArtifactOutputSchema = type({
  'FailedServiceActionAssociations?': type(FailedServiceActionAssociationsSchema).and(
    type('unknown').describe(
      'An object that contains a list of errors, along with information to help you identify the self-service action.',
    ),
  ),
})

export type BatchAssociateServiceActionWithProvisioningArtifactOutputSchema =
  typeof BatchAssociateServiceActionWithProvisioningArtifactOutputSchema.infer

export const ServiceActionAssociationSchema = type({
  ServiceActionId: type(IdSchema).and(
    type('unknown').describe(
      'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
    ),
  ),
  ProductId: type(IdSchema).and(
    type('unknown').describe(
      'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
    ),
  ),
  ProvisioningArtifactId: type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
    ),
  ),
}).describe(
  'A self-service action association consisting of the Action ID, the Product ID, and the Provisioning Artifact ID.',
)

export type ServiceActionAssociationSchema = typeof ServiceActionAssociationSchema.infer

export const ServiceActionAssociationsSchema = type(
  type(ServiceActionAssociationSchema).array(),
).and(type('1 <= unknown[] <= 50'))

export type ServiceActionAssociationsSchema = typeof ServiceActionAssociationsSchema.infer

export const BatchAssociateServiceActionWithProvisioningArtifactInputSchema = type({
  ServiceActionAssociations: type(ServiceActionAssociationsSchema).and(
    type('unknown').describe(
      'One or more associations, each consisting of the Action ID, the Product ID, and the Provisioning Artifact ID.',
    ),
  ),
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
})

export type BatchAssociateServiceActionWithProvisioningArtifactInputSchema =
  typeof BatchAssociateServiceActionWithProvisioningArtifactInputSchema.infer

export const BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema = type({
  'FailedServiceActionAssociations?': type(FailedServiceActionAssociationsSchema).and(
    type('unknown').describe(
      'An object that contains a list of errors, along with information to help you identify the self-service action.',
    ),
  ),
})

export type BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema =
  typeof BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema.infer

export const BatchDisassociateServiceActionFromProvisioningArtifactInputSchema = type({
  ServiceActionAssociations: type(ServiceActionAssociationsSchema).and(
    type('unknown').describe(
      'One or more associations, each consisting of the Action ID, the Product ID, and the Provisioning Artifact ID.',
    ),
  ),
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
})

export type BatchDisassociateServiceActionFromProvisioningArtifactInputSchema =
  typeof BatchDisassociateServiceActionFromProvisioningArtifactInputSchema.infer

export const CopyProductOutputSchema = type({
  'CopyProductToken?': type(IdSchema).and(
    type('unknown').describe('The token to use to track the progress of the operation.'),
  ),
})

export type CopyProductOutputSchema = typeof CopyProductOutputSchema.infer

export const ProductArnSchema = type('string')
  .and(/arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))

export type ProductArnSchema = typeof ProductArnSchema.infer

export const ProductViewNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 8191 || ctx.mustBe('at most 8191 characters'),
)

export type ProductViewNameSchema = typeof ProductViewNameSchema.infer

export const ProvisioningArtifactPropertyValueSchema = type('string')

export type ProvisioningArtifactPropertyValueSchema =
  typeof ProvisioningArtifactPropertyValueSchema.infer

export const SourceProvisioningArtifactPropertiesMapSchema = type({
  '[string]': ProvisioningArtifactPropertyValueSchema,
})

export type SourceProvisioningArtifactPropertiesMapSchema =
  typeof SourceProvisioningArtifactPropertiesMapSchema.infer

export const SourceProvisioningArtifactPropertiesSchema = type(
  SourceProvisioningArtifactPropertiesMapSchema,
).array()

export type SourceProvisioningArtifactPropertiesSchema =
  typeof SourceProvisioningArtifactPropertiesSchema.infer

export const CopyOptionSchema = type("'CopyTags'")

export type CopyOptionSchema = typeof CopyOptionSchema.infer

export const CopyOptionsSchema = type(CopyOptionSchema).array()

export type CopyOptionsSchema = typeof CopyOptionsSchema.infer

export const IdempotencyTokenSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type IdempotencyTokenSchema = typeof IdempotencyTokenSchema.infer

export const CopyProductInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  SourceProductArn: type(ProductArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the source product.'),
  ),
  'TargetProductId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the target product. By default, a new product is created.',
    ),
  ),
  'TargetProductName?': type(ProductViewNameSchema).and(
    type('unknown').describe(
      'A name for the target product. The default is the name of the source product.',
    ),
  ),
  'SourceProvisioningArtifactIdentifiers?': type(SourceProvisioningArtifactPropertiesSchema).and(
    type('unknown').describe(
      'The identifiers of the provisioning artifacts (also known as versions) of the product to copy. By default, all provisioning artifacts are copied.',
    ),
  ),
  'CopyOptions?': type(CopyOptionsSchema).and(
    type('unknown').describe(
      'The copy options. If the value is <code>CopyTags</code>, the tags from the source product are copied to the target product.',
    ),
  ),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      ' A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request. ',
    ),
  ),
})

export type CopyProductInputSchema = typeof CopyProductInputSchema.infer

export const ConstraintTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ConstraintTypeSchema = typeof ConstraintTypeSchema.infer

export const ConstraintDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
)

export type ConstraintDescriptionSchema = typeof ConstraintDescriptionSchema.infer

export const AccountIdSchema = type('string').and(/^[0-9]{12}$/)

export type AccountIdSchema = typeof AccountIdSchema.infer

export const ConstraintDetailSchema = type({
  'ConstraintId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the constraint.'),
  ),
  'Type?': type(ConstraintTypeSchema).and(
    type('unknown').describe(
      '<p>The type of constraint.</p> <ul> <li> <p> <code>LAUNCH</code> </p> </li> <li> <p> <code>NOTIFICATION</code> </p> </li> <li> <p>STACKSET</p> </li> <li> <p> <code>TEMPLATE</code> </p> </li> </ul>',
    ),
  ),
  'Description?': type(ConstraintDescriptionSchema).and(
    type('unknown').describe('The description of the constraint.'),
  ),
  'Owner?': type(AccountIdSchema).and(type('unknown').describe('The owner of the constraint.')),
  'ProductId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the product the constraint applies to. Note that a constraint applies to a specific instance of a product within a certain portfolio.',
    ),
  ),
  'PortfolioId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the portfolio the product resides in. The constraint applies only to the instance of the product that lives within this portfolio.',
    ),
  ),
}).describe('Information about a constraint.')

export type ConstraintDetailSchema = typeof ConstraintDetailSchema.infer

export const ConstraintParametersSchema = type('string')

export type ConstraintParametersSchema = typeof ConstraintParametersSchema.infer

export const StatusSchema = type("'AVAILABLE' | 'CREATING' | 'FAILED'")

export type StatusSchema = typeof StatusSchema.infer

export const CreateConstraintOutputSchema = type({
  'ConstraintDetail?': type(ConstraintDetailSchema).and(
    type('unknown').describe('Information about the constraint.'),
  ),
  'ConstraintParameters?': type(ConstraintParametersSchema).and(
    type('unknown').describe('The constraint parameters.'),
  ),
  'Status?': type(StatusSchema).and(type('unknown').describe('The status of the current request.')),
})

export type CreateConstraintOutputSchema = typeof CreateConstraintOutputSchema.infer

export const CreateConstraintInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  PortfolioId: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
  ProductId: type(IdSchema).and(type('unknown').describe('The product identifier.')),
  Parameters: type(ConstraintParametersSchema).and(
    type('unknown').describe(
      '<p>The constraint parameters, in JSON format. The syntax depends on the constraint type as follows:</p> <dl> <dt>LAUNCH</dt> <dd> <p>You are required to specify either the <code>RoleArn</code> or the <code>LocalRoleName</code> but can\'t use both.</p> <p>Specify the <code>RoleArn</code> property as follows:</p> <p> <code>{"RoleArn" : "arn:aws:iam::123456789012:role/LaunchRole"}</code> </p> <p>Specify the <code>LocalRoleName</code> property as follows:</p> <p> <code>{"LocalRoleName": "SCBasicLaunchRole"}</code> </p> <p>If you specify the <code>LocalRoleName</code> property, when an account uses the launch constraint, the IAM role with that name in the account will be used. This allows launch-role constraints to be account-agnostic so the administrator can create fewer resources per shared account.</p> <note> <p>The given role name must exist in the account used to create the launch constraint and the account of the user who launches a product with this launch constraint.</p> </note> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>LAUNCH</code> constraint on a product and portfolio.</p> </dd> <dt>NOTIFICATION</dt> <dd> <p>Specify the <code>NotificationArns</code> property as follows:</p> <p> <code>{"NotificationArns" : ["arn:aws:sns:us-east-1:123456789012:Topic"]}</code> </p> </dd> <dt>RESOURCE_UPDATE</dt> <dd> <p>Specify the <code>TagUpdatesOnProvisionedProduct</code> property as follows:</p> <p> <code>{"Version":"2.0","Properties":{"TagUpdateOnProvisionedProduct":"String"}}</code> </p> <p>The <code>TagUpdatesOnProvisionedProduct</code> property accepts a string value of <code>ALLOWED</code> or <code>NOT_ALLOWED</code>.</p> </dd> <dt>STACKSET</dt> <dd> <p>Specify the <code>Parameters</code> property as follows:</p> <p> <code>{"Version": "String", "Properties": {"AccountList": [ "String" ], "RegionList": [ "String" ], "AdminRole": "String", "ExecutionRole": "String"}}</code> </p> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>STACKSET</code> constraint on a product and portfolio.</p> <p>Products with a <code>STACKSET</code> constraint will launch an CloudFormation stack set.</p> </dd> <dt>TEMPLATE</dt> <dd> <p>Specify the <code>Rules</code> property. For more information, see <a href="http://docs.aws.amazon.com/servicecatalog/latest/adminguide/reference-template_constraint_rules.html">Template Constraint Rules</a>.</p> </dd> </dl>',
    ),
  ),
  Type: type(ConstraintTypeSchema).and(
    type('unknown').describe(
      '<p>The type of constraint.</p> <ul> <li> <p> <code>LAUNCH</code> </p> </li> <li> <p> <code>NOTIFICATION</code> </p> </li> <li> <p> <code>RESOURCE_UPDATE</code> </p> </li> <li> <p> <code>STACKSET</code> </p> </li> <li> <p> <code>TEMPLATE</code> </p> </li> </ul>',
    ),
  ),
  'Description?': type(ConstraintDescriptionSchema).and(
    type('unknown').describe('The description of the constraint.'),
  ),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
    ),
  ),
})

export type CreateConstraintInputSchema = typeof CreateConstraintInputSchema.infer

export const ResourceARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))

export type ResourceARNSchema = typeof ResourceARNSchema.infer

export const PortfolioDisplayNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type PortfolioDisplayNameSchema = typeof PortfolioDisplayNameSchema.infer

export const PortfolioDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
)

export type PortfolioDescriptionSchema = typeof PortfolioDescriptionSchema.infer

export const CreationTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreationTimeSchema = typeof CreationTimeSchema.infer

export const ProviderNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type ProviderNameSchema = typeof ProviderNameSchema.infer

export const PortfolioDetailSchema = type({
  'Id?': type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
  'ARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The ARN assigned to the portfolio.'),
  ),
  'DisplayName?': type(PortfolioDisplayNameSchema).and(
    type('unknown').describe('The name to use for display purposes.'),
  ),
  'Description?': type(PortfolioDescriptionSchema).and(
    type('unknown').describe('The description of the portfolio.'),
  ),
  'CreatedTime?': type(CreationTimeSchema).and(
    type('unknown').describe('The UTC time stamp of the creation time.'),
  ),
  'ProviderName?': type(ProviderNameSchema).and(
    type('unknown').describe('The name of the portfolio provider.'),
  ),
}).describe('Information about a portfolio.')

export type PortfolioDetailSchema = typeof PortfolioDetailSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The tag key.')),
  Value: type(TagValueSchema).and(type('unknown').describe('The value for this key.')),
}).describe(
  'Information about a tag. A tag is a key-value pair. Tags are propagated to the resources created when provisioning a product.',
)

export type TagSchema = typeof TagSchema.infer

export const TagsSchema = type(type(TagSchema).array()).and(type('unknown[] <= 50'))

export type TagsSchema = typeof TagsSchema.infer

export const CreatePortfolioOutputSchema = type({
  'PortfolioDetail?': type(PortfolioDetailSchema).and(
    type('unknown').describe('Information about the portfolio.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('Information about the tags associated with the portfolio.'),
  ),
})

export type CreatePortfolioOutputSchema = typeof CreatePortfolioOutputSchema.infer

export const AddTagsSchema = type(type(TagSchema).array()).and(type('unknown[] <= 20'))

export type AddTagsSchema = typeof AddTagsSchema.infer

export const CreatePortfolioInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  DisplayName: type(PortfolioDisplayNameSchema).and(
    type('unknown').describe('The name to use for display purposes.'),
  ),
  'Description?': type(PortfolioDescriptionSchema).and(
    type('unknown').describe('The description of the portfolio.'),
  ),
  ProviderName: type(ProviderNameSchema).and(
    type('unknown').describe('The name of the portfolio provider.'),
  ),
  'Tags?': type(AddTagsSchema).and(type('unknown').describe('One or more tags.')),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
    ),
  ),
})

export type CreatePortfolioInputSchema = typeof CreatePortfolioInputSchema.infer

export const CreatePortfolioShareOutputSchema = type({
  'PortfolioShareToken?': type(IdSchema).and(
    type('unknown').describe(
      'The portfolio shares a unique identifier that only returns if the portfolio is shared to an organization node.',
    ),
  ),
})

export type CreatePortfolioShareOutputSchema = typeof CreatePortfolioShareOutputSchema.infer

export const OrganizationNodeTypeSchema = type("'ORGANIZATION' | 'ORGANIZATIONAL_UNIT' | 'ACCOUNT'")

export type OrganizationNodeTypeSchema = typeof OrganizationNodeTypeSchema.infer

export const OrganizationNodeValueSchema = type('string').and(
  /(^[0-9]{12}$)|(^arn:aws:organizations::\d{12}:organization\/o-[a-z0-9]{10,32})|(^o-[a-z0-9]{10,32}$)|(^arn:aws:organizations::\d{12}:ou\/o-[a-z0-9]{10,32}\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}$)|(^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$)/,
)

export type OrganizationNodeValueSchema = typeof OrganizationNodeValueSchema.infer

export const OrganizationNodeSchema = type({
  'Type?': type(OrganizationNodeTypeSchema).and(
    type('unknown').describe('The organization node type.'),
  ),
  'Value?': type(OrganizationNodeValueSchema).and(
    type('unknown').describe('The identifier of the organization node.'),
  ),
}).describe('Information about the organization node.')

export type OrganizationNodeSchema = typeof OrganizationNodeSchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const CreatePortfolioShareInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  PortfolioId: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID. For example, <code>123456789012</code>.',
    ),
  ),
  'OrganizationNode?': type(OrganizationNodeSchema).and(
    type('unknown').describe(
      'The organization node to whom you are going to share. When you pass <code>OrganizationNode</code>, it creates <code>PortfolioShare</code> for all of the Amazon Web Services accounts that are associated to the <code>OrganizationNode</code>. The output returns a <code>PortfolioShareToken</code>, which enables the administrator to monitor the status of the <code>PortfolioShare</code> creation process.',
    ),
  ),
  'ShareTagOptions?': type(BooleanSchema).and(
    type('unknown').describe(
      'Enables or disables <code>TagOptions </code> sharing when creating the portfolio share. If this flag is not provided, TagOptions sharing is disabled.',
    ),
  ),
  'SharePrincipals?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Enables or disables <code>Principal</code> sharing when creating the portfolio share. If this flag is not provided, principal sharing is disabled. </p> <p>When you enable Principal Name Sharing for a portfolio share, the share recipient account end users with a principal that matches any of the associated IAM patterns can provision products from the portfolio. Once shared, the share recipient can view associations of <code>PrincipalType</code>: <code>IAM_PATTERN</code> on their portfolio. You can create the principals in the recipient account before or after creating the share. </p>',
    ),
  ),
})

export type CreatePortfolioShareInputSchema = typeof CreatePortfolioShareInputSchema.infer

export const OperationNotSupportedExceptionSchema = type('unknown')

export type OperationNotSupportedExceptionSchema = typeof OperationNotSupportedExceptionSchema.infer

export const ProductViewOwnerSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 8191 || ctx.mustBe('at most 8191 characters'),
)

export type ProductViewOwnerSchema = typeof ProductViewOwnerSchema.infer

export const ProductViewShortDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 8191 || ctx.mustBe('at most 8191 characters'),
)

export type ProductViewShortDescriptionSchema = typeof ProductViewShortDescriptionSchema.infer

export const ProductTypeSchema = type(
  "'CLOUD_FORMATION_TEMPLATE' | 'MARKETPLACE' | 'TERRAFORM_OPEN_SOURCE'",
)

export type ProductTypeSchema = typeof ProductTypeSchema.infer

export const ProductViewDistributorSchema = type('string')

export type ProductViewDistributorSchema = typeof ProductViewDistributorSchema.infer

export const HasDefaultPathSchema = type('boolean')

export type HasDefaultPathSchema = typeof HasDefaultPathSchema.infer

export const SupportEmailSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
)

export type SupportEmailSchema = typeof SupportEmailSchema.infer

export const SupportDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 8191 || ctx.mustBe('at most 8191 characters'),
)

export type SupportDescriptionSchema = typeof SupportDescriptionSchema.infer

export const SupportUrlSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'),
)

export type SupportUrlSchema = typeof SupportUrlSchema.infer

export const ProductViewSummarySchema = type({
  'Id?': type(IdSchema).and(type('unknown').describe('The product view identifier.')),
  'ProductId?': type(IdSchema).and(type('unknown').describe('The product identifier.')),
  'Name?': type(ProductViewNameSchema).and(type('unknown').describe('The name of the product.')),
  'Owner?': type(ProductViewOwnerSchema).and(
    type('unknown').describe(
      'The owner of the product. Contact the product administrator for the significance of this value.',
    ),
  ),
  'ShortDescription?': type(ProductViewShortDescriptionSchema).and(
    type('unknown').describe('Short description of the product.'),
  ),
  'Type?': type(ProductTypeSchema).and(
    type('unknown').describe(
      'The product type. Contact the product administrator for the significance of this value. If this value is <code>MARKETPLACE</code>, the product was created by Amazon Web Services Marketplace.',
    ),
  ),
  'Distributor?': type(ProductViewDistributorSchema).and(
    type('unknown').describe(
      'The distributor of the product. Contact the product administrator for the significance of this value.',
    ),
  ),
  'HasDefaultPath?': type(HasDefaultPathSchema).and(
    type('unknown').describe(
      'Indicates whether the product has a default path. If the product does not have a default path, call <a>ListLaunchPaths</a> to disambiguate between paths. Otherwise, <a>ListLaunchPaths</a> is not required, and the output of <a>ProductViewSummary</a> can be used directly with <a>DescribeProvisioningParameters</a>.',
    ),
  ),
  'SupportEmail?': type(SupportEmailSchema).and(
    type('unknown').describe('The email contact information to obtain support for this Product.'),
  ),
  'SupportDescription?': type(SupportDescriptionSchema).and(
    type('unknown').describe('The description of the support for this Product.'),
  ),
  'SupportUrl?': type(SupportUrlSchema).and(
    type('unknown').describe('The URL information to obtain support for this Product.'),
  ),
}).describe('Summary information about a product view.')

export type ProductViewSummarySchema = typeof ProductViewSummarySchema.infer

export const CreatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreatedTimeSchema = typeof CreatedTimeSchema.infer

export const SourceTypeSchema = type("'CODESTAR'")

export type SourceTypeSchema = typeof SourceTypeSchema.infer

export const CodeStarConnectionArnSchema = type('string')
  .and(
    /arn:[a-z0-9][-.a-z0-9]{0,62}:codestar-connections:([a-z0-9][-.a-z0-9]{0,62})?:([a-z0-9][-.a-z0-9]{0,62})?:[^\/].{0,1023}$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))

export type CodeStarConnectionArnSchema = typeof CodeStarConnectionArnSchema.infer

export const RepositorySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type RepositorySchema = typeof RepositorySchema.infer

export const RepositoryBranchSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))

export type RepositoryBranchSchema = typeof RepositoryBranchSchema.infer

export const RepositoryArtifactPathSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type RepositoryArtifactPathSchema = typeof RepositoryArtifactPathSchema.infer

export const CodeStarParametersSchema = type({
  ConnectionArn: type(CodeStarConnectionArnSchema).and(
    type('unknown').describe(
      'The CodeStar ARN, which is the connection between Service Catalog and the external repository.',
    ),
  ),
  Repository: type(RepositorySchema).and(
    type('unknown').describe(
      'The specific repository where the product’s artifact-to-be-synced resides, formatted as "Account/Repo." ',
    ),
  ),
  Branch: type(RepositoryBranchSchema).and(
    type('unknown').describe('The specific branch where the artifact resides. '),
  ),
  ArtifactPath: type(RepositoryArtifactPathSchema).and(
    type('unknown').describe(
      'The absolute path wehre the artifact resides within the repo and branch, formatted as "folder/file.json." ',
    ),
  ),
}).describe('The subtype containing details about the Codestar connection <code>Type</code>. ')

export type CodeStarParametersSchema = typeof CodeStarParametersSchema.infer

export const SourceConnectionParametersSchema = type({
  'CodeStar?': type(CodeStarParametersSchema).and(
    type('unknown').describe('Provides <code>ConnectionType</code> details.'),
  ),
}).describe('Provides connection details.')

export type SourceConnectionParametersSchema = typeof SourceConnectionParametersSchema.infer

export const LastSyncTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastSyncTimeSchema = typeof LastSyncTimeSchema.infer

export const LastSyncStatusSchema = type("'SUCCEEDED' | 'FAILED'")

export type LastSyncStatusSchema = typeof LastSyncStatusSchema.infer

export const LastSyncStatusMessageSchema = type('string')

export type LastSyncStatusMessageSchema = typeof LastSyncStatusMessageSchema.infer

export const LastSuccessfulSyncTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastSuccessfulSyncTimeSchema = typeof LastSuccessfulSyncTimeSchema.infer

export const LastSyncSchema = type({
  'LastSyncTime?': type(LastSyncTimeSchema).and(
    type('unknown').describe(
      'The time of the last attempted sync from the repository to the Service Catalog product. ',
    ),
  ),
  'LastSyncStatus?': type(LastSyncStatusSchema).and(
    type('unknown').describe(
      'The current status of the sync. Responses include <code>SUCCEEDED</code> or <code>FAILED</code>. ',
    ),
  ),
  'LastSyncStatusMessage?': type(LastSyncStatusMessageSchema).and(
    type('unknown').describe("The sync's status message. "),
  ),
  'LastSuccessfulSyncTime?': type(LastSuccessfulSyncTimeSchema).and(
    type('unknown').describe(
      'The time of the latest successful sync from the source repo artifact to the Service Catalog product.',
    ),
  ),
  'LastSuccessfulSyncProvisioningArtifactId?': type(IdSchema).and(
    type('unknown').describe(
      'The ProvisioningArtifactID of the ProvisioningArtifact created from the latest successful sync. ',
    ),
  ),
}).describe(
  "<p>Provides details about the product's connection sync and contains the following sub-fields. </p> <ul> <li> <p> <code>LastSyncTime</code> </p> </li> <li> <p> <code>LastSyncStatus</code> </p> </li> <li> <p> <code>LastSyncStatusMessage</code> </p> </li> <li> <p> <code>LastSuccessfulSyncTime</code> </p> </li> <li> <p> <code>LastSuccessfulSyncProvisioningArtifactID</code> </p> </li> </ul>",
)

export type LastSyncSchema = typeof LastSyncSchema.infer

export const SourceConnectionDetailSchema = type({
  'Type?': type(SourceTypeSchema).and(
    type('unknown').describe('The only supported <code>SourceConnection</code> type is Codestar.'),
  ),
  'ConnectionParameters?': type(SourceConnectionParametersSchema).and(
    type('unknown').describe('The connection details based on the connection <code>Type</code>.'),
  ),
  'LastSync?': type(LastSyncSchema).and(
    type('unknown').describe(
      "<p>Provides details about the product's connection sync and contains the following sub-fields. </p> <ul> <li> <p> <code>LastSyncTime</code> </p> </li> <li> <p> <code>LastSyncStatus</code> </p> </li> <li> <p> <code>LastSyncStatusMessage</code> </p> </li> <li> <p> <code>LastSuccessfulSyncTime</code> </p> </li> <li> <p> <code>LastSuccessfulSyncProvisioningArtifactID</code> </p> </li> </ul>",
    ),
  ),
}).describe('Provides details about the configured <code>SourceConnection</code>. ')

export type SourceConnectionDetailSchema = typeof SourceConnectionDetailSchema.infer

export const ProductViewDetailSchema = type({
  'ProductViewSummary?': type(ProductViewSummarySchema).and(
    type('unknown').describe('Summary information about the product view.'),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p>The status of the product.</p> <ul> <li> <p> <code>AVAILABLE</code> - The product is ready for use.</p> </li> <li> <p> <code>CREATING</code> - Product creation has started; the product is not ready for use.</p> </li> <li> <p> <code>FAILED</code> - An action failed.</p> </li> </ul>',
    ),
  ),
  'ProductARN?': type(ResourceARNSchema).and(type('unknown').describe('The ARN of the product.')),
  'CreatedTime?': type(CreatedTimeSchema).and(
    type('unknown').describe('The UTC time stamp of the creation time.'),
  ),
  'SourceConnection?': type(SourceConnectionDetailSchema).and(
    type('unknown').describe(
      'A top level <code>ProductViewDetail</code> response containing details about the product’s connection. Service Catalog returns this field for the <code>CreateProduct</code>, <code>UpdateProduct</code>, <code>DescribeProductAsAdmin</code>, and <code>SearchProductAsAdmin</code> APIs. This response contains the same fields as the <code>ConnectionParameters</code> request, with the addition of the <code>LastSync</code> response.',
    ),
  ),
}).describe('Information about a product view.')

export type ProductViewDetailSchema = typeof ProductViewDetailSchema.infer

export const ProvisioningArtifactNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'),
)

export type ProvisioningArtifactNameSchema = typeof ProvisioningArtifactNameSchema.infer

export const ProvisioningArtifactTypeSchema = type(
  "'CLOUD_FORMATION_TEMPLATE' | 'MARKETPLACE_AMI' | 'MARKETPLACE_CAR' | 'TERRAFORM_OPEN_SOURCE'",
)

export type ProvisioningArtifactTypeSchema = typeof ProvisioningArtifactTypeSchema.infer

export const ProvisioningArtifactActiveSchema = type('boolean')

export type ProvisioningArtifactActiveSchema = typeof ProvisioningArtifactActiveSchema.infer

export const ProvisioningArtifactGuidanceSchema = type("'DEFAULT' | 'DEPRECATED'")

export type ProvisioningArtifactGuidanceSchema = typeof ProvisioningArtifactGuidanceSchema.infer

export const SourceRevisionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type SourceRevisionSchema = typeof SourceRevisionSchema.infer

export const ProvisioningArtifactDetailSchema = type({
  'Id?': type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioning artifact.'),
  ),
  'Name?': type(ProvisioningArtifactNameSchema).and(
    type('unknown').describe('The name of the provisioning artifact.'),
  ),
  'Description?': type(ProvisioningArtifactNameSchema).and(
    type('unknown').describe('The description of the provisioning artifact.'),
  ),
  'Type?': type(ProvisioningArtifactTypeSchema).and(
    type('unknown').describe(
      '<p>The type of provisioning artifact.</p> <ul> <li> <p> <code>CLOUD_FORMATION_TEMPLATE</code> - CloudFormation template</p> </li> <li> <p> <code>MARKETPLACE_AMI</code> - Amazon Web Services Marketplace AMI</p> </li> <li> <p> <code>MARKETPLACE_CAR</code> - Amazon Web Services Marketplace Clusters and Amazon Web Services Resources</p> </li> </ul>',
    ),
  ),
  'CreatedTime?': type(CreationTimeSchema).and(
    type('unknown').describe('The UTC time stamp of the creation time.'),
  ),
  'Active?': type(ProvisioningArtifactActiveSchema).and(
    type('unknown').describe('Indicates whether the product version is active.'),
  ),
  'Guidance?': type(ProvisioningArtifactGuidanceSchema).and(
    type('unknown').describe(
      'Information set by the administrator to provide guidance to end users about which provisioning artifacts to use.',
    ),
  ),
  'SourceRevision?': type(SourceRevisionSchema).and(
    type('unknown').describe(
      '<p>Specifies the revision of the external artifact that was used to automatically sync the Service Catalog product and create the provisioning artifact. Service Catalog includes this response parameter as a high level field to the existing <code>ProvisioningArtifactDetail</code> type, which is returned as part of the response for <code>CreateProduct</code>, <code>UpdateProduct</code>, <code>DescribeProductAsAdmin</code>, <code>DescribeProvisioningArtifact</code>, <code>ListProvisioningArtifact</code>, and <code>UpdateProvisioningArticat</code> APIs. </p> <p>This field only exists for Repo-Synced products. </p>',
    ),
  ),
}).describe('Information about a provisioning artifact (also known as a version) for a product.')

export type ProvisioningArtifactDetailSchema = typeof ProvisioningArtifactDetailSchema.infer

export const CreateProductOutputSchema = type({
  'ProductViewDetail?': type(ProductViewDetailSchema).and(
    type('unknown').describe('Information about the product view.'),
  ),
  'ProvisioningArtifactDetail?': type(ProvisioningArtifactDetailSchema).and(
    type('unknown').describe('Information about the provisioning artifact. '),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('Information about the tags associated with the product.'),
  ),
})

export type CreateProductOutputSchema = typeof CreateProductOutputSchema.infer

export const ProvisioningArtifactDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'),
)

export type ProvisioningArtifactDescriptionSchema =
  typeof ProvisioningArtifactDescriptionSchema.infer

export const ProvisioningArtifactInfoValueSchema = type('string')

export type ProvisioningArtifactInfoValueSchema = typeof ProvisioningArtifactInfoValueSchema.infer

export const ProvisioningArtifactInfoSchema = type({
  '[string]': ProvisioningArtifactInfoValueSchema,
})

export type ProvisioningArtifactInfoSchema = typeof ProvisioningArtifactInfoSchema.infer

export const DisableTemplateValidationSchema = type('boolean')

export type DisableTemplateValidationSchema = typeof DisableTemplateValidationSchema.infer

export const ProvisioningArtifactPropertiesSchema = type({
  'Name?': type(ProvisioningArtifactNameSchema).and(
    type('unknown').describe(
      'The name of the provisioning artifact (for example, v1 v2beta). No spaces are allowed.',
    ),
  ),
  'Description?': type(ProvisioningArtifactDescriptionSchema).and(
    type('unknown').describe(
      'The description of the provisioning artifact, including how it differs from the previous provisioning artifact.',
    ),
  ),
  'Info?': type(ProvisioningArtifactInfoSchema).and(
    type('unknown').describe(
      '<p>Specify the template source with one of the following options, but not both. Keys accepted: [ <code>LoadTemplateFromURL</code>, <code>ImportFromPhysicalId</code> ]</p> <p>The URL of the CloudFormation template in Amazon S3 or GitHub in JSON format. Specify the URL in JSON format as follows:</p> <p> <code>"LoadTemplateFromURL": "https://s3.amazonaws.com/cf-templates-ozkq9d3hgiq2-us-east-1/..."</code> </p> <p> <code>ImportFromPhysicalId</code>: The physical id of the resource that contains the template. Currently only supports CloudFormation stack arn. Specify the physical id in JSON format as follows: <code>ImportFromPhysicalId: “arn:aws:cloudformation:[us-east-1]:[accountId]:stack/[StackName]/[resourceId]</code> </p>',
    ),
  ),
  'Type?': type(ProvisioningArtifactTypeSchema).and(
    type('unknown').describe(
      '<p>The type of provisioning artifact.</p> <ul> <li> <p> <code>CLOUD_FORMATION_TEMPLATE</code> - CloudFormation template</p> </li> <li> <p> <code>MARKETPLACE_AMI</code> - Amazon Web Services Marketplace AMI</p> </li> <li> <p> <code>MARKETPLACE_CAR</code> - Amazon Web Services Marketplace Clusters and Amazon Web Services Resources</p> </li> <li> <p> <code>TERRAFORM_OPEN_SOURCE</code> - Terraform open source configuration file</p> </li> </ul>',
    ),
  ),
  'DisableTemplateValidation?': type(DisableTemplateValidationSchema).and(
    type('unknown').describe(
      'If set to true, Service Catalog stops validating the specified provisioning artifact even if it is invalid.',
    ),
  ),
}).describe('Information about a provisioning artifact (also known as a version) for a product.')

export type ProvisioningArtifactPropertiesSchema = typeof ProvisioningArtifactPropertiesSchema.infer

export const SourceConnectionSchema = type({
  'Type?': type(SourceTypeSchema).and(
    type('unknown').describe('The only supported <code>SourceConnection</code> type is Codestar. '),
  ),
  ConnectionParameters: type(SourceConnectionParametersSchema).and(
    type('unknown').describe('The connection details based on the connection <code>Type</code>. '),
  ),
}).describe(
  'A top level <code>ProductViewDetail</code> response containing details about the product’s connection. Service Catalog returns this field for the <code>CreateProduct</code>, <code>UpdateProduct</code>, <code>DescribeProductAsAdmin</code>, and <code>SearchProductAsAdmin</code> APIs. This response contains the same fields as the <code>ConnectionParameters</code> request, with the addition of the <code>LastSync</code> response.',
)

export type SourceConnectionSchema = typeof SourceConnectionSchema.infer

export const CreateProductInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  Name: type(ProductViewNameSchema).and(type('unknown').describe('The name of the product.')),
  Owner: type(ProductViewOwnerSchema).and(type('unknown').describe('The owner of the product.')),
  'Description?': type(ProductViewShortDescriptionSchema).and(
    type('unknown').describe('The description of the product.'),
  ),
  'Distributor?': type(ProductViewOwnerSchema).and(
    type('unknown').describe('The distributor of the product.'),
  ),
  'SupportDescription?': type(SupportDescriptionSchema).and(
    type('unknown').describe('The support information about the product.'),
  ),
  'SupportEmail?': type(SupportEmailSchema).and(
    type('unknown').describe('The contact email for product support.'),
  ),
  'SupportUrl?': type(SupportUrlSchema).and(
    type('unknown').describe(
      '<p>The contact URL for product support.</p> <p> <code>^https?:\\/\\// </code>/ is the pattern used to validate SupportUrl.</p>',
    ),
  ),
  ProductType: type(ProductTypeSchema).and(type('unknown').describe('The type of product.')),
  'Tags?': type(AddTagsSchema).and(type('unknown').describe('One or more tags.')),
  'ProvisioningArtifactParameters?': type(ProvisioningArtifactPropertiesSchema).and(
    type('unknown').describe('The configuration of the provisioning artifact. '),
  ),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
    ),
  ),
  'SourceConnection?': type(SourceConnectionSchema).and(
    type('unknown').describe(
      "<p>Specifies connection details for the created product and syncs the product to the connection source artifact. This automatically manages the product's artifacts based on changes to the source. The <code>SourceConnection</code> parameter consists of the following sub-fields.</p> <ul> <li> <p> <code>Type</code> </p> </li> <li> <p> <code>ConnectionParamters</code> </p> </li> </ul>",
    ),
  ),
})

export type CreateProductInputSchema = typeof CreateProductInputSchema.infer

export const ProvisionedProductPlanNameSchema = type('string')

export type ProvisionedProductPlanNameSchema = typeof ProvisionedProductPlanNameSchema.infer

export const ProvisionedProductNameSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9._-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ProvisionedProductNameSchema = typeof ProvisionedProductNameSchema.infer

export const CreateProvisionedProductPlanOutputSchema = type({
  'PlanName?': type(ProvisionedProductPlanNameSchema).and(
    type('unknown').describe('The name of the plan.'),
  ),
  'PlanId?': type(IdSchema).and(type('unknown').describe('The plan identifier.')),
  'ProvisionProductId?': type(IdSchema).and(type('unknown').describe('The product identifier.')),
  'ProvisionedProductName?': type(ProvisionedProductNameSchema).and(
    type('unknown').describe('The user-friendly name of the provisioned product.'),
  ),
  'ProvisioningArtifactId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioning artifact.'),
  ),
})

export type CreateProvisionedProductPlanOutputSchema =
  typeof CreateProvisionedProductPlanOutputSchema.infer

export const ProvisionedProductPlanTypeSchema = type("'CLOUDFORMATION'")

export type ProvisionedProductPlanTypeSchema = typeof ProvisionedProductPlanTypeSchema.infer

export const NotificationArnSchema = type('string')
  .and(/arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))

export type NotificationArnSchema = typeof NotificationArnSchema.infer

export const NotificationArnsSchema = type(type(NotificationArnSchema).array()).and(
  type('unknown[] <= 5'),
)

export type NotificationArnsSchema = typeof NotificationArnsSchema.infer

export const ParameterKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type ParameterKeySchema = typeof ParameterKeySchema.infer

export const ParameterValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
)

export type ParameterValueSchema = typeof ParameterValueSchema.infer

export const UsePreviousValueSchema = type('boolean')

export type UsePreviousValueSchema = typeof UsePreviousValueSchema.infer

export const UpdateProvisioningParameterSchema = type({
  'Key?': type(ParameterKeySchema).and(type('unknown').describe('The parameter key.')),
  'Value?': type(ParameterValueSchema).and(type('unknown').describe('The parameter value.')),
  'UsePreviousValue?': type(UsePreviousValueSchema).and(
    type('unknown').describe(
      'If set to true, <code>Value</code> is ignored and the previous parameter value is kept.',
    ),
  ),
}).describe('The parameter key-value pair used to update a provisioned product.')

export type UpdateProvisioningParameterSchema = typeof UpdateProvisioningParameterSchema.infer

export const UpdateProvisioningParametersSchema = type(UpdateProvisioningParameterSchema).array()

export type UpdateProvisioningParametersSchema = typeof UpdateProvisioningParametersSchema.infer

export const CreateProvisionedProductPlanInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  PlanName: type(ProvisionedProductPlanNameSchema).and(
    type('unknown').describe('The name of the plan.'),
  ),
  PlanType: type(ProvisionedProductPlanTypeSchema).and(type('unknown').describe('The plan type.')),
  'NotificationArns?': type(NotificationArnsSchema).and(
    type('unknown').describe(
      'Passed to CloudFormation. The SNS topic ARNs to which to publish stack-related events.',
    ),
  ),
  'PathId?': type(IdSchema).and(
    type('unknown').describe(
      'The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>.',
    ),
  ),
  ProductId: type(IdSchema).and(type('unknown').describe('The product identifier.')),
  ProvisionedProductName: type(ProvisionedProductNameSchema).and(
    type('unknown').describe(
      'A user-friendly name for the provisioned product. This value must be unique for the Amazon Web Services account and cannot be updated after the product is provisioned.',
    ),
  ),
  ProvisioningArtifactId: type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioning artifact.'),
  ),
  'ProvisioningParameters?': type(UpdateProvisioningParametersSchema).and(
    type('unknown').describe(
      'Parameters specified by the administrator that are required for provisioning the product.',
    ),
  ),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>One or more tags.</p> <p>If the plan is for an existing provisioned product, the product must have a <code>RESOURCE_UPDATE</code> constraint with <code>TagUpdatesOnProvisionedProduct</code> set to <code>ALLOWED</code> to allow tag updates.</p>',
    ),
  ),
})

export type CreateProvisionedProductPlanInputSchema =
  typeof CreateProvisionedProductPlanInputSchema.infer

export const CreateProvisioningArtifactOutputSchema = type({
  'ProvisioningArtifactDetail?': type(ProvisioningArtifactDetailSchema).and(
    type('unknown').describe('Information about the provisioning artifact.'),
  ),
  'Info?': type(ProvisioningArtifactInfoSchema).and(
    type('unknown').describe(
      '<p>Specify the template source with one of the following options, but not both. Keys accepted: [ <code>LoadTemplateFromURL</code>, <code>ImportFromPhysicalId</code> ].</p> <p>Use the URL of the CloudFormation template in Amazon S3 or GitHub in JSON format. </p> <p> <code>LoadTemplateFromURL</code> </p> <p>Use the URL of the CloudFormation template in Amazon S3 or GitHub in JSON format.</p> <p> <code>ImportFromPhysicalId</code> </p> <p>Use the physical id of the resource that contains the template; currently supports CloudFormation stack ARN.</p>',
    ),
  ),
  'Status?': type(StatusSchema).and(type('unknown').describe('The status of the current request.')),
})

export type CreateProvisioningArtifactOutputSchema =
  typeof CreateProvisioningArtifactOutputSchema.infer

export const CreateProvisioningArtifactInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  ProductId: type(IdSchema).and(type('unknown').describe('The product identifier.')),
  Parameters: type(ProvisioningArtifactPropertiesSchema).and(
    type('unknown').describe('The configuration for the provisioning artifact.'),
  ),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
    ),
  ),
})

export type CreateProvisioningArtifactInputSchema =
  typeof CreateProvisioningArtifactInputSchema.infer

export const ServiceActionNameSchema = type('string')
  .and(/^[a-zA-Z0-9_\-.]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ServiceActionNameSchema = typeof ServiceActionNameSchema.infer

export const ServiceActionDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type ServiceActionDescriptionSchema = typeof ServiceActionDescriptionSchema.infer

export const ServiceActionDefinitionTypeSchema = type("'SSM_AUTOMATION'")

export type ServiceActionDefinitionTypeSchema = typeof ServiceActionDefinitionTypeSchema.infer

export const ServiceActionSummarySchema = type({
  'Id?': type(IdSchema).and(type('unknown').describe('The self-service action identifier.')),
  'Name?': type(ServiceActionNameSchema).and(
    type('unknown').describe('The self-service action name.'),
  ),
  'Description?': type(ServiceActionDescriptionSchema).and(
    type('unknown').describe('The self-service action description.'),
  ),
  'DefinitionType?': type(ServiceActionDefinitionTypeSchema).and(
    type('unknown').describe(
      'The self-service action definition type. For example, <code>SSM_AUTOMATION</code>.',
    ),
  ),
}).describe('Detailed information about the self-service action.')

export type ServiceActionSummarySchema = typeof ServiceActionSummarySchema.infer

export const ServiceActionDefinitionValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ServiceActionDefinitionValueSchema = typeof ServiceActionDefinitionValueSchema.infer

export const ServiceActionDefinitionMapSchema = type({
  '[string]': ServiceActionDefinitionValueSchema,
})

export type ServiceActionDefinitionMapSchema = typeof ServiceActionDefinitionMapSchema.infer

export const ServiceActionDetailSchema = type({
  'ServiceActionSummary?': type(ServiceActionSummarySchema).and(
    type('unknown').describe('Summary information about the self-service action.'),
  ),
  'Definition?': type(ServiceActionDefinitionMapSchema).and(
    type('unknown').describe('A map that defines the self-service action.'),
  ),
}).describe('An object containing detailed information about the self-service action.')

export type ServiceActionDetailSchema = typeof ServiceActionDetailSchema.infer

export const CreateServiceActionOutputSchema = type({
  'ServiceActionDetail?': type(ServiceActionDetailSchema).and(
    type('unknown').describe('An object containing information about the self-service action.'),
  ),
})

export type CreateServiceActionOutputSchema = typeof CreateServiceActionOutputSchema.infer

export const CreateServiceActionInputSchema = type({
  Name: type(ServiceActionNameSchema).and(
    type('unknown').describe('The self-service action name.'),
  ),
  DefinitionType: type(ServiceActionDefinitionTypeSchema).and(
    type('unknown').describe(
      'The service action definition type. For example, <code>SSM_AUTOMATION</code>.',
    ),
  ),
  Definition: type(ServiceActionDefinitionMapSchema).and(
    type('unknown').describe(
      '<p>The self-service action definition. Can be one of the following:</p> <dl> <dt>Name</dt> <dd> <p>The name of the Amazon Web Services Systems Manager document (SSM document). For example, <code>AWS-RestartEC2Instance</code>.</p> <p>If you are using a shared SSM document, you must provide the ARN instead of the name.</p> </dd> <dt>Version</dt> <dd> <p>The Amazon Web Services Systems Manager automation document version. For example, <code>"Version": "1"</code> </p> </dd> <dt>AssumeRole</dt> <dd> <p>The Amazon Resource Name (ARN) of the role that performs the self-service actions on your behalf. For example, <code>"AssumeRole": "arn:aws:iam::12345678910:role/ActionRole"</code>.</p> <p>To reuse the provisioned product launch role, set to <code>"AssumeRole": "LAUNCH_ROLE"</code>.</p> </dd> <dt>Parameters</dt> <dd> <p>The list of parameters in JSON format.</p> <p>For example: <code>[{\\"Name\\":\\"InstanceId\\",\\"Type\\":\\"TARGET\\"}]</code> or <code>[{\\"Name\\":\\"InstanceId\\",\\"Type\\":\\"TEXT_VALUE\\"}]</code>.</p> </dd> </dl>',
    ),
  ),
  'Description?': type(ServiceActionDescriptionSchema).and(
    type('unknown').describe('The self-service action description.'),
  ),
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
    ),
  ),
})

export type CreateServiceActionInputSchema = typeof CreateServiceActionInputSchema.infer

export const TagOptionKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagOptionKeySchema = typeof TagOptionKeySchema.infer

export const TagOptionValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagOptionValueSchema = typeof TagOptionValueSchema.infer

export const TagOptionActiveSchema = type('boolean')

export type TagOptionActiveSchema = typeof TagOptionActiveSchema.infer

export const OwnerSchema = type('string')

export type OwnerSchema = typeof OwnerSchema.infer

export const TagOptionDetailSchema = type({
  'Key?': type(TagOptionKeySchema).and(type('unknown').describe('The TagOption key.')),
  'Value?': type(TagOptionValueSchema).and(type('unknown').describe('The TagOption value.')),
  'Active?': type(TagOptionActiveSchema).and(
    type('unknown').describe('The TagOption active state.'),
  ),
  'Id?': type(TagOptionIdSchema).and(type('unknown').describe('The TagOption identifier.')),
  'Owner?': type(OwnerSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account Id of the owner account that created the TagOption.',
    ),
  ),
}).describe('Information about a TagOption.')

export type TagOptionDetailSchema = typeof TagOptionDetailSchema.infer

export const CreateTagOptionOutputSchema = type({
  'TagOptionDetail?': type(TagOptionDetailSchema).and(
    type('unknown').describe('Information about the TagOption.'),
  ),
})

export type CreateTagOptionOutputSchema = typeof CreateTagOptionOutputSchema.infer

export const CreateTagOptionInputSchema = type({
  Key: type(TagOptionKeySchema).and(type('unknown').describe('The TagOption key.')),
  Value: type(TagOptionValueSchema).and(type('unknown').describe('The TagOption value.')),
})

export type CreateTagOptionInputSchema = typeof CreateTagOptionInputSchema.infer

export const DeleteConstraintOutputSchema = type({})

export type DeleteConstraintOutputSchema = typeof DeleteConstraintOutputSchema.infer

export const DeleteConstraintInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  Id: type(IdSchema).and(type('unknown').describe('The identifier of the constraint.')),
})

export type DeleteConstraintInputSchema = typeof DeleteConstraintInputSchema.infer

export const DeletePortfolioOutputSchema = type({})

export type DeletePortfolioOutputSchema = typeof DeletePortfolioOutputSchema.infer

export const DeletePortfolioInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  Id: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
})

export type DeletePortfolioInputSchema = typeof DeletePortfolioInputSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseExceptionSchema = typeof ResourceInUseExceptionSchema.infer

export const DeletePortfolioShareOutputSchema = type({
  'PortfolioShareToken?': type(IdSchema).and(
    type('unknown').describe(
      'The portfolio share unique identifier. This will only be returned if delete is made to an organization node.',
    ),
  ),
})

export type DeletePortfolioShareOutputSchema = typeof DeletePortfolioShareOutputSchema.infer

export const DeletePortfolioShareInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  PortfolioId: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID.'),
  ),
  'OrganizationNode?': type(OrganizationNodeSchema).and(
    type('unknown').describe('The organization node to whom you are going to stop sharing.'),
  ),
})

export type DeletePortfolioShareInputSchema = typeof DeletePortfolioShareInputSchema.infer

export const DeleteProductOutputSchema = type({})

export type DeleteProductOutputSchema = typeof DeleteProductOutputSchema.infer

export const DeleteProductInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  Id: type(IdSchema).and(type('unknown').describe('The product identifier.')),
})

export type DeleteProductInputSchema = typeof DeleteProductInputSchema.infer

export const DeleteProvisionedProductPlanOutputSchema = type({})

export type DeleteProvisionedProductPlanOutputSchema =
  typeof DeleteProvisionedProductPlanOutputSchema.infer

export const IgnoreErrorsSchema = type('boolean')

export type IgnoreErrorsSchema = typeof IgnoreErrorsSchema.infer

export const DeleteProvisionedProductPlanInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  PlanId: type(IdSchema).and(type('unknown').describe('The plan identifier.')),
  'IgnoreErrors?': type(IgnoreErrorsSchema).and(
    type('unknown').describe(
      'If set to true, Service Catalog stops managing the specified provisioned product even if it cannot delete the underlying resources.',
    ),
  ),
})

export type DeleteProvisionedProductPlanInputSchema =
  typeof DeleteProvisionedProductPlanInputSchema.infer

export const DeleteProvisioningArtifactOutputSchema = type({})

export type DeleteProvisioningArtifactOutputSchema =
  typeof DeleteProvisioningArtifactOutputSchema.infer

export const DeleteProvisioningArtifactInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  ProductId: type(IdSchema).and(type('unknown').describe('The product identifier.')),
  ProvisioningArtifactId: type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioning artifact.'),
  ),
})

export type DeleteProvisioningArtifactInputSchema =
  typeof DeleteProvisioningArtifactInputSchema.infer

export const DeleteServiceActionOutputSchema = type({})

export type DeleteServiceActionOutputSchema = typeof DeleteServiceActionOutputSchema.infer

export const DeleteServiceActionInputSchema = type({
  Id: type(IdSchema).and(
    type('unknown').describe(
      'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
    ),
  ),
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
})

export type DeleteServiceActionInputSchema = typeof DeleteServiceActionInputSchema.infer

export const DeleteTagOptionOutputSchema = type({})

export type DeleteTagOptionOutputSchema = typeof DeleteTagOptionOutputSchema.infer

export const DeleteTagOptionInputSchema = type({
  Id: type(TagOptionIdSchema).and(type('unknown').describe('The TagOption identifier.')),
})

export type DeleteTagOptionInputSchema = typeof DeleteTagOptionInputSchema.infer

export const DescribeConstraintOutputSchema = type({
  'ConstraintDetail?': type(ConstraintDetailSchema).and(
    type('unknown').describe('Information about the constraint.'),
  ),
  'ConstraintParameters?': type(ConstraintParametersSchema).and(
    type('unknown').describe('The constraint parameters.'),
  ),
  'Status?': type(StatusSchema).and(type('unknown').describe('The status of the current request.')),
})

export type DescribeConstraintOutputSchema = typeof DescribeConstraintOutputSchema.infer

export const DescribeConstraintInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  Id: type(IdSchema).and(type('unknown').describe('The identifier of the constraint.')),
})

export type DescribeConstraintInputSchema = typeof DescribeConstraintInputSchema.infer

export const CopyProductStatusSchema = type("'SUCCEEDED' | 'IN_PROGRESS' | 'FAILED'")

export type CopyProductStatusSchema = typeof CopyProductStatusSchema.infer

export const StatusDetailSchema = type('string')

export type StatusDetailSchema = typeof StatusDetailSchema.infer

export const DescribeCopyProductStatusOutputSchema = type({
  'CopyProductStatus?': type(CopyProductStatusSchema).and(
    type('unknown').describe('The status of the copy product operation.'),
  ),
  'TargetProductId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the copied product.'),
  ),
  'StatusDetail?': type(StatusDetailSchema).and(type('unknown').describe('The status message.')),
})

export type DescribeCopyProductStatusOutputSchema =
  typeof DescribeCopyProductStatusOutputSchema.infer

export const DescribeCopyProductStatusInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  CopyProductToken: type(IdSchema).and(
    type('unknown').describe(
      'The token for the copy product operation. This token is returned by <a>CopyProduct</a>.',
    ),
  ),
})

export type DescribeCopyProductStatusInputSchema = typeof DescribeCopyProductStatusInputSchema.infer

export const TagOptionDetailsSchema = type(TagOptionDetailSchema).array()

export type TagOptionDetailsSchema = typeof TagOptionDetailsSchema.infer

export const BudgetDetailSchema = type({
  'BudgetName?': type(BudgetNameSchema).and(
    type('unknown').describe('Name of the associated budget.'),
  ),
}).describe('Information about a budget.')

export type BudgetDetailSchema = typeof BudgetDetailSchema.infer

export const BudgetsSchema = type(BudgetDetailSchema).array()

export type BudgetsSchema = typeof BudgetsSchema.infer

export const DescribePortfolioOutputSchema = type({
  'PortfolioDetail?': type(PortfolioDetailSchema).and(
    type('unknown').describe('Information about the portfolio.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('Information about the tags associated with the portfolio.'),
  ),
  'TagOptions?': type(TagOptionDetailsSchema).and(
    type('unknown').describe('Information about the TagOptions associated with the portfolio.'),
  ),
  'Budgets?': type(BudgetsSchema).and(
    type('unknown').describe('Information about the associated budgets.'),
  ),
})

export type DescribePortfolioOutputSchema = typeof DescribePortfolioOutputSchema.infer

export const DescribePortfolioInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  Id: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
})

export type DescribePortfolioInputSchema = typeof DescribePortfolioInputSchema.infer

export const ShareStatusSchema = type(
  "'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' | 'COMPLETED_WITH_ERRORS' | 'ERROR'",
)

export type ShareStatusSchema = typeof ShareStatusSchema.infer

export const SuccessfulSharesSchema = type(AccountIdSchema).array()

export type SuccessfulSharesSchema = typeof SuccessfulSharesSchema.infer

export const NamespacesSchema = type(AccountIdSchema).array()

export type NamespacesSchema = typeof NamespacesSchema.infer

export const MessageSchema = type('string')

export type MessageSchema = typeof MessageSchema.infer

export const ErrorSchema = type('string')

export type ErrorSchema = typeof ErrorSchema.infer

export const ShareErrorSchema = type({
  'Accounts?': type(NamespacesSchema).and(
    type('unknown').describe('List of accounts impacted by the error.'),
  ),
  'Message?': type(MessageSchema).and(type('unknown').describe('Information about the error.')),
  'Error?': type(ErrorSchema).and(
    type('unknown').describe('Error type that happened when processing the operation.'),
  ),
}).describe('Errors that occurred during the portfolio share operation.')

export type ShareErrorSchema = typeof ShareErrorSchema.infer

export const ShareErrorsSchema = type(ShareErrorSchema).array()

export type ShareErrorsSchema = typeof ShareErrorsSchema.infer

export const ShareDetailsSchema = type({
  'SuccessfulShares?': type(SuccessfulSharesSchema).and(
    type('unknown').describe('List of accounts for whom the operation succeeded.'),
  ),
  'ShareErrors?': type(ShareErrorsSchema).and(type('unknown').describe('List of errors.')),
}).describe('Information about the portfolio share operation.')

export type ShareDetailsSchema = typeof ShareDetailsSchema.infer

export const DescribePortfolioShareStatusOutputSchema = type({
  'PortfolioShareToken?': type(IdSchema).and(
    type('unknown').describe(
      'The token for the portfolio share operation. For example, <code>share-6v24abcdefghi</code>.',
    ),
  ),
  'PortfolioId?': type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
  'OrganizationNodeValue?': type(OrganizationNodeValueSchema).and(
    type('unknown').describe(
      'Organization node identifier. It can be either account id, organizational unit id or organization id.',
    ),
  ),
  'Status?': type(ShareStatusSchema).and(
    type('unknown').describe('Status of the portfolio share operation.'),
  ),
  'ShareDetails?': type(ShareDetailsSchema).and(
    type('unknown').describe('Information about the portfolio share operation.'),
  ),
})

export type DescribePortfolioShareStatusOutputSchema =
  typeof DescribePortfolioShareStatusOutputSchema.infer

export const DescribePortfolioShareStatusInputSchema = type({
  PortfolioShareToken: type(IdSchema).and(
    type('unknown').describe(
      'The token for the portfolio share operation. This token is returned either by CreatePortfolioShare or by DeletePortfolioShare.',
    ),
  ),
})

export type DescribePortfolioShareStatusInputSchema =
  typeof DescribePortfolioShareStatusInputSchema.infer

export const PageTokenSchema = type('string')
  .and(/[\u0009\u000a\u000d\u0020-\uD7FF\uE000-\uFFFD]*/)
  .narrow((data, ctx) => [...data].length <= 2024 || ctx.mustBe('at most 2024 characters'))

export type PageTokenSchema = typeof PageTokenSchema.infer

export const DescribePortfolioShareTypeSchema = type(
  "'ACCOUNT' | 'ORGANIZATION' | 'ORGANIZATIONAL_UNIT' | 'ORGANIZATION_MEMBER_ACCOUNT'",
)

export type DescribePortfolioShareTypeSchema = typeof DescribePortfolioShareTypeSchema.infer

export const PortfolioShareDetailSchema = type({
  'PrincipalId?': type(IdSchema).and(
    type('unknown').describe(
      '<p>The identifier of the recipient entity that received the portfolio share. The recipient entity can be one of the following:</p> <p>1. An external account.</p> <p>2. An organziation member account.</p> <p>3. An organzational unit (OU).</p> <p>4. The organization itself. (This shares with every account in the organization).</p>',
    ),
  ),
  'Type?': type(DescribePortfolioShareTypeSchema).and(
    type('unknown').describe('The type of the portfolio share.'),
  ),
  'Accepted?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the shared portfolio is imported by the recipient account. If the recipient is in an organization node, the share is automatically imported, and the field is always set to true.',
    ),
  ),
  'ShareTagOptions?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether TagOptions sharing is enabled or disabled for the portfolio share.',
    ),
  ),
  'SharePrincipals?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates if <code>Principal</code> sharing is enabled or disabled for the portfolio share. ',
    ),
  ),
}).describe('Information about the portfolio share.')

export type PortfolioShareDetailSchema = typeof PortfolioShareDetailSchema.infer

export const PortfolioShareDetailsSchema = type(PortfolioShareDetailSchema).array()

export type PortfolioShareDetailsSchema = typeof PortfolioShareDetailsSchema.infer

export const DescribePortfolioSharesOutputSchema = type({
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
  'PortfolioShareDetails?': type(PortfolioShareDetailsSchema).and(
    type('unknown').describe('Summaries about each of the portfolio shares.'),
  ),
})

export type DescribePortfolioSharesOutputSchema = typeof DescribePortfolioSharesOutputSchema.infer

export const PageSizeMax100Schema = type('number.integer >= 0 & number.integer <= 100')

export type PageSizeMax100Schema = typeof PageSizeMax100Schema.infer

export const DescribePortfolioSharesInputSchema = type({
  PortfolioId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier of the portfolio for which shares will be retrieved.',
    ),
  ),
  Type: type(DescribePortfolioShareTypeSchema).and(
    type('unknown').describe(
      '<p>The type of portfolio share to summarize. This field acts as a filter on the type of portfolio share, which can be one of the following:</p> <p>1. <code>ACCOUNT</code> - Represents an external account to account share.</p> <p>2. <code>ORGANIZATION</code> - Represents a share to an organization. This share is available to every account in the organization.</p> <p>3. <code>ORGANIZATIONAL_UNIT</code> - Represents a share to an organizational unit.</p> <p>4. <code>ORGANIZATION_MEMBER_ACCOUNT</code> - Represents a share to an account in the organization.</p>',
    ),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
  'PageSize?': type(PageSizeMax100Schema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
})

export type DescribePortfolioSharesInputSchema = typeof DescribePortfolioSharesInputSchema.infer

export const ProvisioningArtifactCreatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ProvisioningArtifactCreatedTimeSchema =
  typeof ProvisioningArtifactCreatedTimeSchema.infer

export const ProvisioningArtifactSchema = type({
  'Id?': type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioning artifact.'),
  ),
  'Name?': type(ProvisioningArtifactNameSchema).and(
    type('unknown').describe('The name of the provisioning artifact.'),
  ),
  'Description?': type(ProvisioningArtifactDescriptionSchema).and(
    type('unknown').describe('The description of the provisioning artifact.'),
  ),
  'CreatedTime?': type(ProvisioningArtifactCreatedTimeSchema).and(
    type('unknown').describe('The UTC time stamp of the creation time.'),
  ),
  'Guidance?': type(ProvisioningArtifactGuidanceSchema).and(
    type('unknown').describe(
      'Information set by the administrator to provide guidance to end users about which provisioning artifacts to use.',
    ),
  ),
}).describe(
  'Information about a provisioning artifact. A provisioning artifact is also known as a product version.',
)

export type ProvisioningArtifactSchema = typeof ProvisioningArtifactSchema.infer

export const ProvisioningArtifactsSchema = type(ProvisioningArtifactSchema).array()

export type ProvisioningArtifactsSchema = typeof ProvisioningArtifactsSchema.infer

export const PortfolioNameSchema = type('string')

export type PortfolioNameSchema = typeof PortfolioNameSchema.infer

export const LaunchPathSchema = type({
  'Id?': type(IdSchema).and(type('unknown').describe('The identifier of the launch path.')),
  'Name?': type(PortfolioNameSchema).and(type('unknown').describe('The name of the launch path.')),
}).describe('A launch path object.')

export type LaunchPathSchema = typeof LaunchPathSchema.infer

export const LaunchPathsSchema = type(LaunchPathSchema).array()

export type LaunchPathsSchema = typeof LaunchPathsSchema.infer

export const DescribeProductOutputSchema = type({
  'ProductViewSummary?': type(ProductViewSummarySchema).and(
    type('unknown').describe('Summary information about the product view.'),
  ),
  'ProvisioningArtifacts?': type(ProvisioningArtifactsSchema).and(
    type('unknown').describe(
      'Information about the provisioning artifacts for the specified product.',
    ),
  ),
  'Budgets?': type(BudgetsSchema).and(
    type('unknown').describe('Information about the associated budgets.'),
  ),
  'LaunchPaths?': type(LaunchPathsSchema).and(
    type('unknown').describe('Information about the associated launch paths.'),
  ),
})

export type DescribeProductOutputSchema = typeof DescribeProductOutputSchema.infer

export const DescribeProductInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'Id?': type(IdSchema).and(type('unknown').describe('The product identifier.')),
  'Name?': type(ProductViewNameSchema).and(type('unknown').describe('The product name.')),
})

export type DescribeProductInputSchema = typeof DescribeProductInputSchema.infer

export const ProvisioningArtifactSummarySchema = type({
  'Id?': type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioning artifact.'),
  ),
  'Name?': type(ProvisioningArtifactNameSchema).and(
    type('unknown').describe('The name of the provisioning artifact.'),
  ),
  'Description?': type(ProvisioningArtifactDescriptionSchema).and(
    type('unknown').describe('The description of the provisioning artifact.'),
  ),
  'CreatedTime?': type(ProvisioningArtifactCreatedTimeSchema).and(
    type('unknown').describe('The UTC time stamp of the creation time.'),
  ),
  'ProvisioningArtifactMetadata?': type(ProvisioningArtifactInfoSchema).and(
    type('unknown').describe(
      'The metadata for the provisioning artifact. This is used with Amazon Web Services Marketplace products.',
    ),
  ),
}).describe(
  'Summary information about a provisioning artifact (also known as a version) for a product.',
)

export type ProvisioningArtifactSummarySchema = typeof ProvisioningArtifactSummarySchema.infer

export const ProvisioningArtifactSummariesSchema = type(ProvisioningArtifactSummarySchema).array()

export type ProvisioningArtifactSummariesSchema = typeof ProvisioningArtifactSummariesSchema.infer

export const DescribeProductAsAdminOutputSchema = type({
  'ProductViewDetail?': type(ProductViewDetailSchema).and(
    type('unknown').describe('Information about the product view.'),
  ),
  'ProvisioningArtifactSummaries?': type(ProvisioningArtifactSummariesSchema).and(
    type('unknown').describe(
      'Information about the provisioning artifacts (also known as versions) for the specified product.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('Information about the tags associated with the product.'),
  ),
  'TagOptions?': type(TagOptionDetailsSchema).and(
    type('unknown').describe('Information about the TagOptions associated with the product.'),
  ),
  'Budgets?': type(BudgetsSchema).and(
    type('unknown').describe('Information about the associated budgets.'),
  ),
})

export type DescribeProductAsAdminOutputSchema = typeof DescribeProductAsAdminOutputSchema.infer

export const DescribeProductAsAdminInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'Id?': type(IdSchema).and(type('unknown').describe('The product identifier.')),
  'Name?': type(ProductViewNameSchema).and(type('unknown').describe('The product name.')),
  'SourcePortfolioId?': type(IdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the shared portfolio that the specified product is associated with.</p> <p>You can provide this parameter to retrieve the shared TagOptions associated with the product. If this parameter is provided and if TagOptions sharing is enabled in the portfolio share, the API returns both local and shared TagOptions associated with the product. Otherwise only local TagOptions will be returned. </p>',
    ),
  ),
})

export type DescribeProductAsAdminInputSchema = typeof DescribeProductAsAdminInputSchema.infer

export const DescribeProductViewOutputSchema = type({
  'ProductViewSummary?': type(ProductViewSummarySchema).and(
    type('unknown').describe('Summary information about the product.'),
  ),
  'ProvisioningArtifacts?': type(ProvisioningArtifactsSchema).and(
    type('unknown').describe('Information about the provisioning artifacts for the product.'),
  ),
})

export type DescribeProductViewOutputSchema = typeof DescribeProductViewOutputSchema.infer

export const DescribeProductViewInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  Id: type(IdSchema).and(type('unknown').describe('The product view identifier.')),
})

export type DescribeProductViewInputSchema = typeof DescribeProductViewInputSchema.infer

export const ProvisionedProductNameOrArnSchema = type('string')
  .and(
    /[a-zA-Z0-9][a-zA-Z0-9._-]{0,127}|arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))

export type ProvisionedProductNameOrArnSchema = typeof ProvisionedProductNameOrArnSchema.infer

export const ProvisionedProductTypeSchema = type('string')

export type ProvisionedProductTypeSchema = typeof ProvisionedProductTypeSchema.infer

export const ProvisionedProductIdSchema = type('string')

export type ProvisionedProductIdSchema = typeof ProvisionedProductIdSchema.infer

export const ProvisionedProductStatusSchema = type(
  "'AVAILABLE' | 'UNDER_CHANGE' | 'TAINTED' | 'ERROR' | 'PLAN_IN_PROGRESS'",
)

export type ProvisionedProductStatusSchema = typeof ProvisionedProductStatusSchema.infer

export const ProvisionedProductStatusMessageSchema = type('string')

export type ProvisionedProductStatusMessageSchema =
  typeof ProvisionedProductStatusMessageSchema.infer

export const LastRequestIdSchema = type('string')

export type LastRequestIdSchema = typeof LastRequestIdSchema.infer

export const RoleArnSchema = type('string')
  .and(/arn:[a-z0-9-\.]{1,63}:iam::[a-z0-9-\.]{0,63}:role\/.{0,1023}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))

export type RoleArnSchema = typeof RoleArnSchema.infer

export const ProvisionedProductDetailSchema = type({
  'Name?': type(ProvisionedProductNameOrArnSchema).and(
    type('unknown').describe('The user-friendly name of the provisioned product.'),
  ),
  'Arn?': type(ProvisionedProductNameOrArnSchema).and(
    type('unknown').describe('The ARN of the provisioned product.'),
  ),
  'Type?': type(ProvisionedProductTypeSchema).and(
    type('unknown').describe(
      'The type of provisioned product. The supported values are <code>CFN_STACK</code> and <code>CFN_STACKSET</code>.',
    ),
  ),
  'Id?': type(ProvisionedProductIdSchema).and(
    type('unknown').describe('The identifier of the provisioned product.'),
  ),
  'Status?': type(ProvisionedProductStatusSchema).and(
    type('unknown').describe(
      '<p>The current status of the provisioned product.</p> <ul> <li> <p> <code>AVAILABLE</code> - Stable state, ready to perform any operation. The most recent operation succeeded and completed.</p> </li> <li> <p> <code>UNDER_CHANGE</code> - Transitive state. Operations performed might not have valid results. Wait for an <code>AVAILABLE</code> status before performing operations.</p> </li> <li> <p> <code>TAINTED</code> - Stable state, ready to perform any operation. The stack has completed the requested operation but is not exactly what was requested. For example, a request to update to a new version failed and the stack rolled back to the current version.</p> </li> <li> <p> <code>ERROR</code> - An unexpected error occurred. The provisioned product exists but the stack is not running. For example, CloudFormation received a parameter value that was not valid and could not launch the stack.</p> </li> <li> <p> <code>PLAN_IN_PROGRESS</code> - Transitive state. The plan operations were performed to provision a new product, but resources have not yet been created. After reviewing the list of resources to be created, execute the plan. Wait for an <code>AVAILABLE</code> status before performing operations.</p> </li> </ul>',
    ),
  ),
  'StatusMessage?': type(ProvisionedProductStatusMessageSchema).and(
    type('unknown').describe('The current status message of the provisioned product.'),
  ),
  'CreatedTime?': type(CreatedTimeSchema).and(
    type('unknown').describe('The UTC time stamp of the creation time.'),
  ),
  'IdempotencyToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
    ),
  ),
  'LastRecordId?': type(LastRequestIdSchema).and(
    type('unknown').describe(
      'The record identifier of the last request performed on this provisioned product.',
    ),
  ),
  'LastProvisioningRecordId?': type(IdSchema).and(
    type('unknown').describe(
      '<p>The record identifier of the last request performed on this provisioned product of the following types:</p> <ul> <li> <p> ProvisionedProduct </p> </li> <li> <p> UpdateProvisionedProduct </p> </li> <li> <p> ExecuteProvisionedProductPlan </p> </li> <li> <p> TerminateProvisionedProduct </p> </li> </ul>',
    ),
  ),
  'LastSuccessfulProvisioningRecordId?': type(IdSchema).and(
    type('unknown').describe(
      '<p>The record identifier of the last successful request performed on this provisioned product of the following types:</p> <ul> <li> <p> ProvisionedProduct </p> </li> <li> <p> UpdateProvisionedProduct </p> </li> <li> <p> ExecuteProvisionedProductPlan </p> </li> <li> <p> TerminateProvisionedProduct </p> </li> </ul>',
    ),
  ),
  'ProductId?': type(IdSchema).and(
    type('unknown').describe(
      'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
    ),
  ),
  'ProvisioningArtifactId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
    ),
  ),
  'LaunchRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe('The ARN of the launch role associated with the provisioned product.'),
  ),
}).describe('Information about a provisioned product.')

export type ProvisionedProductDetailSchema = typeof ProvisionedProductDetailSchema.infer

export const CloudWatchDashboardNameSchema = type('string')

export type CloudWatchDashboardNameSchema = typeof CloudWatchDashboardNameSchema.infer

export const CloudWatchDashboardSchema = type({
  'Name?': type(CloudWatchDashboardNameSchema).and(
    type('unknown').describe('The name of the CloudWatch dashboard.'),
  ),
}).describe('Information about a CloudWatch dashboard.')

export type CloudWatchDashboardSchema = typeof CloudWatchDashboardSchema.infer

export const CloudWatchDashboardsSchema = type(CloudWatchDashboardSchema).array()

export type CloudWatchDashboardsSchema = typeof CloudWatchDashboardsSchema.infer

export const DescribeProvisionedProductOutputSchema = type({
  'ProvisionedProductDetail?': type(ProvisionedProductDetailSchema).and(
    type('unknown').describe('Information about the provisioned product.'),
  ),
  'CloudWatchDashboards?': type(CloudWatchDashboardsSchema).and(
    type('unknown').describe(
      'Any CloudWatch dashboards that were created when provisioning the product.',
    ),
  ),
})

export type DescribeProvisionedProductOutputSchema =
  typeof DescribeProvisionedProductOutputSchema.infer

export const DescribeProvisionedProductInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'Id?': type(IdSchema).and(
    type('unknown').describe(
      '<p>The provisioned product identifier. You must provide the name or ID, but not both.</p> <p>If you do not provide a name or ID, or you provide both name and ID, an <code>InvalidParametersException</code> will occur.</p>',
    ),
  ),
  'Name?': type(ProvisionedProductNameSchema).and(
    type('unknown').describe(
      '<p>The name of the provisioned product. You must provide the name or ID, but not both.</p> <p>If you do not provide a name or ID, or you provide both name and ID, an <code>InvalidParametersException</code> will occur.</p>',
    ),
  ),
}).describe(
  'DescribeProvisionedProductAPI input structure. AcceptLanguage - [Optional] The language code for localization. Id - [Optional] The provisioned product identifier. Name - [Optional] Another provisioned product identifier. Customers must provide either Id or Name.',
)

export type DescribeProvisionedProductInputSchema =
  typeof DescribeProvisionedProductInputSchema.infer

export const ProvisionedProductPlanStatusSchema = type(
  "'CREATE_IN_PROGRESS' | 'CREATE_SUCCESS' | 'CREATE_FAILED' | 'EXECUTE_IN_PROGRESS' | 'EXECUTE_SUCCESS' | 'EXECUTE_FAILED'",
)

export type ProvisionedProductPlanStatusSchema = typeof ProvisionedProductPlanStatusSchema.infer

export const UpdatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type UpdatedTimeSchema = typeof UpdatedTimeSchema.infer

export const StatusMessageSchema = type('string').and(
  /[\u0009\u000a\u000d\u0020-\uD7FF\uE000-\uFFFD]*/,
)

export type StatusMessageSchema = typeof StatusMessageSchema.infer

export const ProvisionedProductPlanDetailsSchema = type({
  'CreatedTime?': type(CreatedTimeSchema).and(
    type('unknown').describe('The UTC time stamp of the creation time.'),
  ),
  'PathId?': type(IdSchema).and(
    type('unknown').describe(
      'The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>.',
    ),
  ),
  'ProductId?': type(IdSchema).and(type('unknown').describe('The product identifier.')),
  'PlanName?': type(ProvisionedProductPlanNameSchema).and(
    type('unknown').describe('The name of the plan.'),
  ),
  'PlanId?': type(IdSchema).and(type('unknown').describe('The plan identifier.')),
  'ProvisionProductId?': type(IdSchema).and(type('unknown').describe('The product identifier.')),
  'ProvisionProductName?': type(ProvisionedProductNameSchema).and(
    type('unknown').describe('The user-friendly name of the provisioned product.'),
  ),
  'PlanType?': type(ProvisionedProductPlanTypeSchema).and(
    type('unknown').describe('The plan type.'),
  ),
  'ProvisioningArtifactId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioning artifact.'),
  ),
  'Status?': type(ProvisionedProductPlanStatusSchema).and(type('unknown').describe('The status.')),
  'UpdatedTime?': type(UpdatedTimeSchema).and(
    type('unknown').describe('The UTC time stamp when the plan was last updated.'),
  ),
  'NotificationArns?': type(NotificationArnsSchema).and(
    type('unknown').describe(
      'Passed to CloudFormation. The SNS topic ARNs to which to publish stack-related events.',
    ),
  ),
  'ProvisioningParameters?': type(UpdateProvisioningParametersSchema).and(
    type('unknown').describe(
      'Parameters specified by the administrator that are required for provisioning the product.',
    ),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('One or more tags.')),
  'StatusMessage?': type(StatusMessageSchema).and(type('unknown').describe('The status message.')),
}).describe('Information about a plan.')

export type ProvisionedProductPlanDetailsSchema = typeof ProvisionedProductPlanDetailsSchema.infer

export const ChangeActionSchema = type("'ADD' | 'MODIFY' | 'REMOVE'")

export type ChangeActionSchema = typeof ChangeActionSchema.infer

export const LogicalResourceIdSchema = type('string')

export type LogicalResourceIdSchema = typeof LogicalResourceIdSchema.infer

export const PhysicalResourceIdSchema = type('string')

export type PhysicalResourceIdSchema = typeof PhysicalResourceIdSchema.infer

export const PlanResourceTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PlanResourceTypeSchema = typeof PlanResourceTypeSchema.infer

export const ReplacementSchema = type("'TRUE' | 'FALSE' | 'CONDITIONAL'")

export type ReplacementSchema = typeof ReplacementSchema.infer

export const ResourceAttributeSchema = type(
  "'PROPERTIES' | 'METADATA' | 'CREATIONPOLICY' | 'UPDATEPOLICY' | 'DELETIONPOLICY' | 'TAGS'",
)

export type ResourceAttributeSchema = typeof ResourceAttributeSchema.infer

export const ScopeSchema = type(ResourceAttributeSchema).array()

export type ScopeSchema = typeof ScopeSchema.infer

export const PropertyNameSchema = type('string')

export type PropertyNameSchema = typeof PropertyNameSchema.infer

export const RequiresRecreationSchema = type("'NEVER' | 'CONDITIONALLY' | 'ALWAYS'")

export type RequiresRecreationSchema = typeof RequiresRecreationSchema.infer

export const ResourceTargetDefinitionSchema = type({
  'Attribute?': type(ResourceAttributeSchema).and(
    type('unknown').describe('The attribute to be changed.'),
  ),
  'Name?': type(PropertyNameSchema).and(
    type('unknown').describe(
      'If the attribute is <code>Properties</code>, the value is the name of the property. Otherwise, the value is null.',
    ),
  ),
  'RequiresRecreation?': type(RequiresRecreationSchema).and(
    type('unknown').describe(
      'If the attribute is <code>Properties</code>, indicates whether a change to this property causes the resource to be re-created.',
    ),
  ),
}).describe('Information about a change to a resource attribute.')

export type ResourceTargetDefinitionSchema = typeof ResourceTargetDefinitionSchema.infer

export const EvaluationTypeSchema = type("'STATIC' | 'DYNAMIC'")

export type EvaluationTypeSchema = typeof EvaluationTypeSchema.infer

export const CausingEntitySchema = type('string')

export type CausingEntitySchema = typeof CausingEntitySchema.infer

export const ResourceChangeDetailSchema = type({
  'Target?': type(ResourceTargetDefinitionSchema).and(
    type('unknown').describe('Information about the resource attribute to be modified.'),
  ),
  'Evaluation?': type(EvaluationTypeSchema).and(
    type('unknown').describe(
      'For static evaluations, the value of the resource attribute will change and the new value is known. For dynamic evaluations, the value might change, and any new value will be determined when the plan is updated.',
    ),
  ),
  'CausingEntity?': type(CausingEntitySchema).and(
    type('unknown').describe('The ID of the entity that caused the change.'),
  ),
}).describe('Information about a change to a resource attribute.')

export type ResourceChangeDetailSchema = typeof ResourceChangeDetailSchema.infer

export const ResourceChangeDetailsSchema = type(ResourceChangeDetailSchema).array()

export type ResourceChangeDetailsSchema = typeof ResourceChangeDetailsSchema.infer

export const ResourceChangeSchema = type({
  'Action?': type(ChangeActionSchema).and(type('unknown').describe('The change action.')),
  'LogicalResourceId?': type(LogicalResourceIdSchema).and(
    type('unknown').describe('The ID of the resource, as defined in the CloudFormation template.'),
  ),
  'PhysicalResourceId?': type(PhysicalResourceIdSchema).and(
    type('unknown').describe('The ID of the resource, if it was already created.'),
  ),
  'ResourceType?': type(PlanResourceTypeSchema).and(
    type('unknown').describe('The type of resource.'),
  ),
  'Replacement?': type(ReplacementSchema).and(
    type('unknown').describe(
      'If the change type is <code>Modify</code>, indicates whether the existing resource is deleted and replaced with a new one.',
    ),
  ),
  'Scope?': type(ScopeSchema).and(type('unknown').describe('The change scope.')),
  'Details?': type(ResourceChangeDetailsSchema).and(
    type('unknown').describe('Information about the resource changes.'),
  ),
}).describe('Information about a resource change that will occur when a plan is executed.')

export type ResourceChangeSchema = typeof ResourceChangeSchema.infer

export const ResourceChangesSchema = type(ResourceChangeSchema).array()

export type ResourceChangesSchema = typeof ResourceChangesSchema.infer

export const DescribeProvisionedProductPlanOutputSchema = type({
  'ProvisionedProductPlanDetails?': type(ProvisionedProductPlanDetailsSchema).and(
    type('unknown').describe('Information about the plan.'),
  ),
  'ResourceChanges?': type(ResourceChangesSchema).and(
    type('unknown').describe(
      'Information about the resource changes that will occur when the plan is executed.',
    ),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type DescribeProvisionedProductPlanOutputSchema =
  typeof DescribeProvisionedProductPlanOutputSchema.infer

export const PageSizeSchema = type('number.integer >= 0 & number.integer <= 20')

export type PageSizeSchema = typeof PageSizeSchema.infer

export const DescribeProvisionedProductPlanInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  PlanId: type(IdSchema).and(type('unknown').describe('The plan identifier.')),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
})

export type DescribeProvisionedProductPlanInputSchema =
  typeof DescribeProvisionedProductPlanInputSchema.infer

export const DescribeProvisioningArtifactOutputSchema = type({
  'ProvisioningArtifactDetail?': type(ProvisioningArtifactDetailSchema).and(
    type('unknown').describe('Information about the provisioning artifact.'),
  ),
  'Info?': type(ProvisioningArtifactInfoSchema).and(
    type('unknown').describe(
      'The URL of the CloudFormation template in Amazon S3 or GitHub in JSON format.',
    ),
  ),
  'Status?': type(StatusSchema).and(type('unknown').describe('The status of the current request.')),
})

export type DescribeProvisioningArtifactOutputSchema =
  typeof DescribeProvisioningArtifactOutputSchema.infer

export const VerboseSchema = type('boolean')

export type VerboseSchema = typeof VerboseSchema.infer

export const DescribeProvisioningArtifactInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'ProvisioningArtifactId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioning artifact.'),
  ),
  'ProductId?': type(IdSchema).and(type('unknown').describe('The product identifier.')),
  'ProvisioningArtifactName?': type(ProvisioningArtifactNameSchema).and(
    type('unknown').describe('The provisioning artifact name.'),
  ),
  'ProductName?': type(ProductViewNameSchema).and(type('unknown').describe('The product name.')),
  'Verbose?': type(VerboseSchema).and(
    type('unknown').describe('Indicates whether a verbose level of detail is enabled.'),
  ),
})

export type DescribeProvisioningArtifactInputSchema =
  typeof DescribeProvisioningArtifactInputSchema.infer

export const DefaultValueSchema = type('string')

export type DefaultValueSchema = typeof DefaultValueSchema.infer

export const ParameterTypeSchema = type('string')

export type ParameterTypeSchema = typeof ParameterTypeSchema.infer

export const NoEchoSchema = type('boolean')

export type NoEchoSchema = typeof NoEchoSchema.infer

export const DescriptionSchema = type('string')

export type DescriptionSchema = typeof DescriptionSchema.infer

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const AllowedValuesSchema = type(StringSchema).array()

export type AllowedValuesSchema = typeof AllowedValuesSchema.infer

export const ParameterConstraintsSchema = type({
  'AllowedValues?': type(AllowedValuesSchema).and(
    type('unknown').describe('The values that the administrator has allowed for the parameter.'),
  ),
  'AllowedPattern?': type(StringSchema).and(
    type('unknown').describe(
      'A regular expression that represents the patterns that allow for <code>String</code> types. The pattern must match the entire parameter value provided.',
    ),
  ),
  'ConstraintDescription?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A string that explains a constraint when the constraint is violated. For example, without a constraint description, a parameter that has an allowed pattern of <code>[A-Za-z0-9]+</code> displays the following error message when the user specifies an invalid value:</p> <p> <code>Malformed input-Parameter MyParameter must match pattern [A-Za-z0-9]+</code> </p> <p>By adding a constraint description, such as must only contain letters (uppercase and lowercase) and numbers, you can display the following customized error message:</p> <p> <code>Malformed input-Parameter MyParameter must only contain uppercase and lowercase letters and numbers.</code> </p>',
    ),
  ),
  'MaxLength?': type(StringSchema).and(
    type('unknown').describe(
      'An integer value that determines the largest number of characters you want to allow for <code>String</code> types. ',
    ),
  ),
  'MinLength?': type(StringSchema).and(
    type('unknown').describe(
      'An integer value that determines the smallest number of characters you want to allow for <code>String</code> types.',
    ),
  ),
  'MaxValue?': type(StringSchema).and(
    type('unknown').describe(
      'A numeric value that determines the largest numeric value you want to allow for <code>Number</code> types.',
    ),
  ),
  'MinValue?': type(StringSchema).and(
    type('unknown').describe(
      'A numeric value that determines the smallest numeric value you want to allow for <code>Number</code> types. ',
    ),
  ),
}).describe('The constraints that the administrator has put on the parameter.')

export type ParameterConstraintsSchema = typeof ParameterConstraintsSchema.infer

export const ProvisioningArtifactParameterSchema = type({
  'ParameterKey?': type(ParameterKeySchema).and(type('unknown').describe('The parameter key.')),
  'DefaultValue?': type(DefaultValueSchema).and(type('unknown').describe('The default value.')),
  'ParameterType?': type(ParameterTypeSchema).and(type('unknown').describe('The parameter type.')),
  'IsNoEcho?': type(NoEchoSchema).and(
    type('unknown').describe(
      'If this value is true, the value for this parameter is obfuscated from view when the parameter is retrieved. This parameter is used to hide sensitive information.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the parameter.'),
  ),
  'ParameterConstraints?': type(ParameterConstraintsSchema).and(
    type('unknown').describe('Constraints that the administrator has put on a parameter.'),
  ),
}).describe('Information about a parameter used to provision a product.')

export type ProvisioningArtifactParameterSchema = typeof ProvisioningArtifactParameterSchema.infer

export const ProvisioningArtifactParametersSchema = type(
  ProvisioningArtifactParameterSchema,
).array()

export type ProvisioningArtifactParametersSchema = typeof ProvisioningArtifactParametersSchema.infer

export const ConstraintSummarySchema = type({
  'Type?': type(ConstraintTypeSchema).and(
    type('unknown').describe(
      '<p>The type of constraint.</p> <ul> <li> <p> <code>LAUNCH</code> </p> </li> <li> <p> <code>NOTIFICATION</code> </p> </li> <li> <p>STACKSET</p> </li> <li> <p> <code>TEMPLATE</code> </p> </li> </ul>',
    ),
  ),
  'Description?': type(ConstraintDescriptionSchema).and(
    type('unknown').describe('The description of the constraint.'),
  ),
}).describe('Summary information about a constraint.')

export type ConstraintSummarySchema = typeof ConstraintSummarySchema.infer

export const ConstraintSummariesSchema = type(ConstraintSummarySchema).array()

export type ConstraintSummariesSchema = typeof ConstraintSummariesSchema.infer

export const InstructionTypeSchema = type('string')

export type InstructionTypeSchema = typeof InstructionTypeSchema.infer

export const InstructionValueSchema = type('string')

export type InstructionValueSchema = typeof InstructionValueSchema.infer

export const UsageInstructionSchema = type({
  'Type?': type(InstructionTypeSchema).and(
    type('unknown').describe('The usage instruction type for the value.'),
  ),
  'Value?': type(InstructionValueSchema).and(
    type('unknown').describe('The usage instruction value for this type.'),
  ),
}).describe('Additional information provided by the administrator.')

export type UsageInstructionSchema = typeof UsageInstructionSchema.infer

export const UsageInstructionsSchema = type(UsageInstructionSchema).array()

export type UsageInstructionsSchema = typeof UsageInstructionsSchema.infer

export const TagOptionValuesSchema = type(TagOptionValueSchema).array()

export type TagOptionValuesSchema = typeof TagOptionValuesSchema.infer

export const TagOptionSummarySchema = type({
  'Key?': type(TagOptionKeySchema).and(type('unknown').describe('The TagOption key.')),
  'Values?': type(TagOptionValuesSchema).and(type('unknown').describe('The TagOption value.')),
}).describe('Summary information about a TagOption.')

export type TagOptionSummarySchema = typeof TagOptionSummarySchema.infer

export const TagOptionSummariesSchema = type(TagOptionSummarySchema).array()

export type TagOptionSummariesSchema = typeof TagOptionSummariesSchema.infer

export const StackSetAccountsSchema = type(AccountIdSchema).array()

export type StackSetAccountsSchema = typeof StackSetAccountsSchema.infer

export const RegionSchema = type('string')

export type RegionSchema = typeof RegionSchema.infer

export const StackSetRegionsSchema = type(RegionSchema).array()

export type StackSetRegionsSchema = typeof StackSetRegionsSchema.infer

export const ProvisioningArtifactPreferencesSchema = type({
  'StackSetAccounts?': type(StackSetAccountsSchema).and(
    type('unknown').describe(
      '<p>One or more Amazon Web Services accounts where stack instances are deployed from the stack set. These accounts can be scoped in <code>ProvisioningPreferences$StackSetAccounts</code> and <code>UpdateProvisioningPreferences$StackSetAccounts</code>.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p>',
    ),
  ),
  'StackSetRegions?': type(StackSetRegionsSchema).and(
    type('unknown').describe(
      '<p>One or more Amazon Web Services Regions where stack instances are deployed from the stack set. These Regions can be scoped in <code>ProvisioningPreferences$StackSetRegions</code> and <code>UpdateProvisioningPreferences$StackSetRegions</code>.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p>',
    ),
  ),
}).describe(
  '<p>The user-defined preferences that will be applied during product provisioning, unless overridden by <code>ProvisioningPreferences</code> or <code>UpdateProvisioningPreferences</code>.</p> <p>For more information on maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a> in the <i>CloudFormation User Guide</i>.</p>',
)

export type ProvisioningArtifactPreferencesSchema =
  typeof ProvisioningArtifactPreferencesSchema.infer

export const ProvisioningArtifactOutputKeySchema = type('string')
  .and(/[a-zA-Z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ProvisioningArtifactOutputKeySchema = typeof ProvisioningArtifactOutputKeySchema.infer

export const OutputDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type OutputDescriptionSchema = typeof OutputDescriptionSchema.infer

export const ProvisioningArtifactOutputSchema = type({
  'Key?': type(ProvisioningArtifactOutputKeySchema).and(
    type('unknown').describe('The provisioning artifact output key.'),
  ),
  'Description?': type(OutputDescriptionSchema).and(
    type('unknown').describe('Description of the provisioning artifact output key.'),
  ),
}).describe('Provisioning artifact output.')

export type ProvisioningArtifactOutputSchema = typeof ProvisioningArtifactOutputSchema.infer

export const ProvisioningArtifactOutputsSchema = type(
  type(ProvisioningArtifactOutputSchema).array(),
).and(type('unknown[] <= 60'))

export type ProvisioningArtifactOutputsSchema = typeof ProvisioningArtifactOutputsSchema.infer

export const DescribeProvisioningParametersOutputSchema = type({
  'ProvisioningArtifactParameters?': type(ProvisioningArtifactParametersSchema).and(
    type('unknown').describe('Information about the parameters used to provision the product.'),
  ),
  'ConstraintSummaries?': type(ConstraintSummariesSchema).and(
    type('unknown').describe('Information about the constraints used to provision the product.'),
  ),
  'UsageInstructions?': type(UsageInstructionsSchema).and(
    type('unknown').describe(
      'Any additional metadata specifically related to the provisioning of the product. For example, see the <code>Version</code> field of the CloudFormation template.',
    ),
  ),
  'TagOptions?': type(TagOptionSummariesSchema).and(
    type('unknown').describe('Information about the TagOptions associated with the resource.'),
  ),
  'ProvisioningArtifactPreferences?': type(ProvisioningArtifactPreferencesSchema).and(
    type('unknown').describe(
      'An object that contains information about preferences, such as Regions and accounts, for the provisioning artifact.',
    ),
  ),
  'ProvisioningArtifactOutputs?': type(ProvisioningArtifactOutputsSchema).and(
    type('unknown').describe(
      'The output of the provisioning artifact.This property is deprecated and returns the Id and Description of the Provisioning Artifact. Use ProvisioningArtifactOutputKeys instead to get the Keys and Descriptions of the outputs.',
    ),
  ),
  'ProvisioningArtifactOutputKeys?': type(ProvisioningArtifactOutputsSchema).and(
    type('unknown').describe(
      'A list of the keys and descriptions of the outputs. These outputs can be referenced from a provisioned product launched from this provisioning artifact.',
    ),
  ),
})

export type DescribeProvisioningParametersOutputSchema =
  typeof DescribeProvisioningParametersOutputSchema.infer

export const DescribeProvisioningParametersInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'ProductId?': type(IdSchema).and(
    type('unknown').describe(
      'The product identifier. You must provide the product name or ID, but not both.',
    ),
  ),
  'ProductName?': type(ProductViewNameSchema).and(
    type('unknown').describe(
      'The name of the product. You must provide the name or ID, but not both.',
    ),
  ),
  'ProvisioningArtifactId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the provisioning artifact. You must provide the name or ID, but not both.',
    ),
  ),
  'ProvisioningArtifactName?': type(ProvisioningArtifactNameSchema).and(
    type('unknown').describe(
      'The name of the provisioning artifact. You must provide the name or ID, but not both.',
    ),
  ),
  'PathId?': type(IdSchema).and(
    type('unknown').describe(
      'The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>. You must provide the name or ID, but not both.',
    ),
  ),
  'PathName?': type(PortfolioDisplayNameSchema).and(
    type('unknown').describe(
      'The name of the path. You must provide the name or ID, but not both.',
    ),
  ),
})

export type DescribeProvisioningParametersInputSchema =
  typeof DescribeProvisioningParametersInputSchema.infer

export const RecordStatusSchema = type(
  "'CREATED' | 'IN_PROGRESS' | 'IN_PROGRESS_IN_ERROR' | 'SUCCEEDED' | 'FAILED'",
)

export type RecordStatusSchema = typeof RecordStatusSchema.infer

export const RecordTypeSchema = type('string')

export type RecordTypeSchema = typeof RecordTypeSchema.infer

export const ErrorCodeSchema = type('string')

export type ErrorCodeSchema = typeof ErrorCodeSchema.infer

export const ErrorDescriptionSchema = type('string')

export type ErrorDescriptionSchema = typeof ErrorDescriptionSchema.infer

export const RecordErrorSchema = type({
  'Code?': type(ErrorCodeSchema).and(type('unknown').describe('The numeric value of the error.')),
  'Description?': type(ErrorDescriptionSchema).and(
    type('unknown').describe('The description of the error.'),
  ),
}).describe('The error code and description resulting from an operation.')

export type RecordErrorSchema = typeof RecordErrorSchema.infer

export const RecordErrorsSchema = type(RecordErrorSchema).array()

export type RecordErrorsSchema = typeof RecordErrorsSchema.infer

export const RecordTagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type RecordTagKeySchema = typeof RecordTagKeySchema.infer

export const RecordTagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type RecordTagValueSchema = typeof RecordTagValueSchema.infer

export const RecordTagSchema = type({
  'Key?': type(RecordTagKeySchema).and(type('unknown').describe('The key for this tag.')),
  'Value?': type(RecordTagValueSchema).and(type('unknown').describe('The value for this tag.')),
}).describe('Information about a tag, which is a key-value pair.')

export type RecordTagSchema = typeof RecordTagSchema.infer

export const RecordTagsSchema = type(type(RecordTagSchema).array()).and(type('unknown[] <= 50'))

export type RecordTagsSchema = typeof RecordTagsSchema.infer

export const RecordDetailSchema = type({
  'RecordId?': type(IdSchema).and(type('unknown').describe('The identifier of the record.')),
  'ProvisionedProductName?': type(ProvisionedProductNameSchema).and(
    type('unknown').describe('The user-friendly name of the provisioned product.'),
  ),
  'Status?': type(RecordStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the provisioned product.</p> <ul> <li> <p> <code>CREATED</code> - The request was created but the operation has not started.</p> </li> <li> <p> <code>IN_PROGRESS</code> - The requested operation is in progress.</p> </li> <li> <p> <code>IN_PROGRESS_IN_ERROR</code> - The provisioned product is under change but the requested operation failed and some remediation is occurring. For example, a rollback.</p> </li> <li> <p> <code>SUCCEEDED</code> - The requested operation has successfully completed.</p> </li> <li> <p> <code>FAILED</code> - The requested operation has unsuccessfully completed. Investigate using the error messages returned.</p> </li> </ul>',
    ),
  ),
  'CreatedTime?': type(CreatedTimeSchema).and(
    type('unknown').describe('The UTC time stamp of the creation time.'),
  ),
  'UpdatedTime?': type(UpdatedTimeSchema).and(
    type('unknown').describe('The time when the record was last updated.'),
  ),
  'ProvisionedProductType?': type(ProvisionedProductTypeSchema).and(
    type('unknown').describe(
      'The type of provisioned product. The supported values are <code>CFN_STACK</code> and <code>CFN_STACKSET</code>.',
    ),
  ),
  'RecordType?': type(RecordTypeSchema).and(
    type('unknown').describe(
      '<p>The record type.</p> <ul> <li> <p> <code>PROVISION_PRODUCT</code> </p> </li> <li> <p> <code>UPDATE_PROVISIONED_PRODUCT</code> </p> </li> <li> <p> <code>TERMINATE_PROVISIONED_PRODUCT</code> </p> </li> </ul>',
    ),
  ),
  'ProvisionedProductId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioned product.'),
  ),
  'ProductId?': type(IdSchema).and(type('unknown').describe('The product identifier.')),
  'ProvisioningArtifactId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioning artifact.'),
  ),
  'PathId?': type(IdSchema).and(type('unknown').describe('The path identifier.')),
  'RecordErrors?': type(RecordErrorsSchema).and(
    type('unknown').describe('The errors that occurred.'),
  ),
  'RecordTags?': type(RecordTagsSchema).and(type('unknown').describe('One or more tags.')),
  'LaunchRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe('The ARN of the launch role associated with the provisioned product.'),
  ),
}).describe('Information about a request operation.')

export type RecordDetailSchema = typeof RecordDetailSchema.infer

export const OutputKeySchema = type('string')

export type OutputKeySchema = typeof OutputKeySchema.infer

export const OutputValueSchema = type('string')

export type OutputValueSchema = typeof OutputValueSchema.infer

export const RecordOutputSchema = type({
  'OutputKey?': type(OutputKeySchema).and(type('unknown').describe('The output key.')),
  'OutputValue?': type(OutputValueSchema).and(type('unknown').describe('The output value.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the output.'),
  ),
}).describe(
  'The output for the product created as the result of a request. For example, the output for a CloudFormation-backed product that creates an S3 bucket would include the S3 bucket URL.',
)

export type RecordOutputSchema = typeof RecordOutputSchema.infer

export const RecordOutputsSchema = type(RecordOutputSchema).array()

export type RecordOutputsSchema = typeof RecordOutputsSchema.infer

export const DescribeRecordOutputSchema = type({
  'RecordDetail?': type(RecordDetailSchema).and(
    type('unknown').describe('Information about the product.'),
  ),
  'RecordOutputs?': type(RecordOutputsSchema).and(
    type('unknown').describe(
      'Information about the product created as the result of a request. For example, the output for a CloudFormation-backed product that creates an S3 bucket would include the S3 bucket URL.',
    ),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type DescribeRecordOutputSchema = typeof DescribeRecordOutputSchema.infer

export const DescribeRecordInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  Id: type(IdSchema).and(
    type('unknown').describe(
      'The record identifier of the provisioned product. This identifier is returned by the request operation.',
    ),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
})

export type DescribeRecordInputSchema = typeof DescribeRecordInputSchema.infer

export const DescribeServiceActionOutputSchema = type({
  'ServiceActionDetail?': type(ServiceActionDetailSchema).and(
    type('unknown').describe('Detailed information about the self-service action.'),
  ),
})

export type DescribeServiceActionOutputSchema = typeof DescribeServiceActionOutputSchema.infer

export const DescribeServiceActionInputSchema = type({
  Id: type(IdSchema).and(type('unknown').describe('The self-service action identifier.')),
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
})

export type DescribeServiceActionInputSchema = typeof DescribeServiceActionInputSchema.infer

export const ExecutionParameterKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type ExecutionParameterKeySchema = typeof ExecutionParameterKeySchema.infer

export const ExecutionParameterTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ExecutionParameterTypeSchema = typeof ExecutionParameterTypeSchema.infer

export const ExecutionParameterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ExecutionParameterValueSchema = typeof ExecutionParameterValueSchema.infer

export const ExecutionParameterValueListSchema = type(
  type(ExecutionParameterValueSchema).array(),
).and(type('0 <= unknown[] <= 25'))

export type ExecutionParameterValueListSchema = typeof ExecutionParameterValueListSchema.infer

export const ExecutionParameterSchema = type({
  'Name?': type(ExecutionParameterKeySchema).and(
    type('unknown').describe('The name of the execution parameter.'),
  ),
  'Type?': type(ExecutionParameterTypeSchema).and(
    type('unknown').describe('The execution parameter type.'),
  ),
  'DefaultValues?': type(ExecutionParameterValueListSchema).and(
    type('unknown').describe('The default values for the execution parameter.'),
  ),
}).describe(
  'Details of an execution parameter value that is passed to a self-service action when executed on a provisioned product.',
)

export type ExecutionParameterSchema = typeof ExecutionParameterSchema.infer

export const ExecutionParametersSchema = type(ExecutionParameterSchema).array()

export type ExecutionParametersSchema = typeof ExecutionParametersSchema.infer

export const DescribeServiceActionExecutionParametersOutputSchema = type({
  'ServiceActionParameters?': type(ExecutionParametersSchema).and(
    type('unknown').describe('The parameters of the self-service action.'),
  ),
})

export type DescribeServiceActionExecutionParametersOutputSchema =
  typeof DescribeServiceActionExecutionParametersOutputSchema.infer

export const DescribeServiceActionExecutionParametersInputSchema = type({
  ProvisionedProductId: type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioned product.'),
  ),
  ServiceActionId: type(IdSchema).and(
    type('unknown').describe('The self-service action identifier.'),
  ),
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
})

export type DescribeServiceActionExecutionParametersInputSchema =
  typeof DescribeServiceActionExecutionParametersInputSchema.infer

export const DescribeTagOptionOutputSchema = type({
  'TagOptionDetail?': type(TagOptionDetailSchema).and(
    type('unknown').describe('Information about the TagOption.'),
  ),
})

export type DescribeTagOptionOutputSchema = typeof DescribeTagOptionOutputSchema.infer

export const DescribeTagOptionInputSchema = type({
  Id: type(TagOptionIdSchema).and(type('unknown').describe('The TagOption identifier.')),
})

export type DescribeTagOptionInputSchema = typeof DescribeTagOptionInputSchema.infer

export const DisableAWSOrganizationsAccessOutputSchema = type({})

export type DisableAWSOrganizationsAccessOutputSchema =
  typeof DisableAWSOrganizationsAccessOutputSchema.infer

export const DisableAWSOrganizationsAccessInputSchema = type({})

export type DisableAWSOrganizationsAccessInputSchema =
  typeof DisableAWSOrganizationsAccessInputSchema.infer

export const DisassociateBudgetFromResourceOutputSchema = type({})

export type DisassociateBudgetFromResourceOutputSchema =
  typeof DisassociateBudgetFromResourceOutputSchema.infer

export const DisassociateBudgetFromResourceInputSchema = type({
  BudgetName: type(BudgetNameSchema).and(
    type('unknown').describe('The name of the budget you want to disassociate.'),
  ),
  ResourceId: type(IdSchema).and(
    type('unknown').describe(
      'The resource identifier you want to disassociate from. Either a portfolio-id or a product-id.',
    ),
  ),
})

export type DisassociateBudgetFromResourceInputSchema =
  typeof DisassociateBudgetFromResourceInputSchema.infer

export const DisassociatePrincipalFromPortfolioOutputSchema = type({})

export type DisassociatePrincipalFromPortfolioOutputSchema =
  typeof DisassociatePrincipalFromPortfolioOutputSchema.infer

export const DisassociatePrincipalFromPortfolioInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  PortfolioId: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
  PrincipalARN: type(PrincipalARNSchema).and(
    type('unknown').describe(
      'The ARN of the principal (user, role, or group). This field allows an ARN with no <code>accountID</code> if <code>PrincipalType</code> is <code>IAM_PATTERN</code>.',
    ),
  ),
  'PrincipalType?': type(PrincipalTypeSchema).and(
    type('unknown').describe(
      'The supported value is <code>IAM</code> if you use a fully defined ARN, or <code>IAM_PATTERN</code> if you use no <code>accountID</code>. ',
    ),
  ),
})

export type DisassociatePrincipalFromPortfolioInputSchema =
  typeof DisassociatePrincipalFromPortfolioInputSchema.infer

export const DisassociateProductFromPortfolioOutputSchema = type({})

export type DisassociateProductFromPortfolioOutputSchema =
  typeof DisassociateProductFromPortfolioOutputSchema.infer

export const DisassociateProductFromPortfolioInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  ProductId: type(IdSchema).and(type('unknown').describe('The product identifier.')),
  PortfolioId: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
})

export type DisassociateProductFromPortfolioInputSchema =
  typeof DisassociateProductFromPortfolioInputSchema.infer

export const DisassociateServiceActionFromProvisioningArtifactOutputSchema = type({})

export type DisassociateServiceActionFromProvisioningArtifactOutputSchema =
  typeof DisassociateServiceActionFromProvisioningArtifactOutputSchema.infer

export const DisassociateServiceActionFromProvisioningArtifactInputSchema = type({
  ProductId: type(IdSchema).and(
    type('unknown').describe(
      'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
    ),
  ),
  ProvisioningArtifactId: type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
    ),
  ),
  ServiceActionId: type(IdSchema).and(
    type('unknown').describe(
      'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
    ),
  ),
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
})

export type DisassociateServiceActionFromProvisioningArtifactInputSchema =
  typeof DisassociateServiceActionFromProvisioningArtifactInputSchema.infer

export const DisassociateTagOptionFromResourceOutputSchema = type({})

export type DisassociateTagOptionFromResourceOutputSchema =
  typeof DisassociateTagOptionFromResourceOutputSchema.infer

export const DisassociateTagOptionFromResourceInputSchema = type({
  ResourceId: type(ResourceIdSchema).and(type('unknown').describe('The resource identifier.')),
  TagOptionId: type(TagOptionIdSchema).and(type('unknown').describe('The TagOption identifier.')),
})

export type DisassociateTagOptionFromResourceInputSchema =
  typeof DisassociateTagOptionFromResourceInputSchema.infer

export const EnableAWSOrganizationsAccessOutputSchema = type({})

export type EnableAWSOrganizationsAccessOutputSchema =
  typeof EnableAWSOrganizationsAccessOutputSchema.infer

export const EnableAWSOrganizationsAccessInputSchema = type({})

export type EnableAWSOrganizationsAccessInputSchema =
  typeof EnableAWSOrganizationsAccessInputSchema.infer

export const ExecuteProvisionedProductPlanOutputSchema = type({
  'RecordDetail?': type(RecordDetailSchema).and(
    type('unknown').describe('Information about the result of provisioning the product.'),
  ),
})

export type ExecuteProvisionedProductPlanOutputSchema =
  typeof ExecuteProvisionedProductPlanOutputSchema.infer

export const ExecuteProvisionedProductPlanInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  PlanId: type(IdSchema).and(type('unknown').describe('The plan identifier.')),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
    ),
  ),
})

export type ExecuteProvisionedProductPlanInputSchema =
  typeof ExecuteProvisionedProductPlanInputSchema.infer

export const ExecuteProvisionedProductServiceActionOutputSchema = type({
  'RecordDetail?': type(RecordDetailSchema).and(
    type('unknown').describe(
      'An object containing detailed information about the result of provisioning the product.',
    ),
  ),
})

export type ExecuteProvisionedProductServiceActionOutputSchema =
  typeof ExecuteProvisionedProductServiceActionOutputSchema.infer

export const ExecutionParameterMapSchema = type({ '[string]': ExecutionParameterValueListSchema })

export type ExecutionParameterMapSchema = typeof ExecutionParameterMapSchema.infer

export const ExecuteProvisionedProductServiceActionInputSchema = type({
  ProvisionedProductId: type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioned product.'),
  ),
  ServiceActionId: type(IdSchema).and(
    type('unknown').describe(
      'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
    ),
  ),
  ExecuteToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe('An idempotency token that uniquely identifies the execute request.'),
  ),
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'Parameters?': type(ExecutionParameterMapSchema).and(
    type('unknown').describe(
      'A map of all self-service action parameters and their values. If a provided parameter is of a special type, such as <code>TARGET</code>, the provided value will override the default value generated by Service Catalog. If the parameters field is not provided, no additional parameters are passed and default values will be used for any special parameters such as <code>TARGET</code>.',
    ),
  ),
})

export type ExecuteProvisionedProductServiceActionInputSchema =
  typeof ExecuteProvisionedProductServiceActionInputSchema.infer

export const AccessStatusSchema = type("'ENABLED' | 'UNDER_CHANGE' | 'DISABLED'")

export type AccessStatusSchema = typeof AccessStatusSchema.infer

export const GetAWSOrganizationsAccessStatusOutputSchema = type({
  'AccessStatus?': type(AccessStatusSchema).and(
    type('unknown').describe('The status of the portfolio share feature.'),
  ),
})

export type GetAWSOrganizationsAccessStatusOutputSchema =
  typeof GetAWSOrganizationsAccessStatusOutputSchema.infer

export const GetAWSOrganizationsAccessStatusInputSchema = type({})

export type GetAWSOrganizationsAccessStatusInputSchema =
  typeof GetAWSOrganizationsAccessStatusInputSchema.infer

export const GetProvisionedProductOutputsOutputSchema = type({
  'Outputs?': type(RecordOutputsSchema).and(
    type('unknown').describe(
      'Information about the product created as the result of a request. For example, the output for a CloudFormation-backed product that creates an S3 bucket would include the S3 bucket URL. ',
    ),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type GetProvisionedProductOutputsOutputSchema =
  typeof GetProvisionedProductOutputsOutputSchema.infer

export const OutputKeysSchema = type(type(OutputKeySchema).array()).and(type('unknown[] <= 60'))

export type OutputKeysSchema = typeof OutputKeysSchema.infer

export const GetProvisionedProductOutputsInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'ProvisionedProductId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the provisioned product that you want the outputs from.',
    ),
  ),
  'ProvisionedProductName?': type(ProvisionedProductNameSchema).and(
    type('unknown').describe('The name of the provisioned product that you want the outputs from.'),
  ),
  'OutputKeys?': type(OutputKeysSchema).and(
    type('unknown').describe(
      'The list of keys that the API should return with their values. If none are provided, the API will return all outputs of the provisioned product.',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
})

export type GetProvisionedProductOutputsInputSchema =
  typeof GetProvisionedProductOutputsInputSchema.infer

export const ImportAsProvisionedProductOutputSchema = type({ 'RecordDetail?': RecordDetailSchema })

export type ImportAsProvisionedProductOutputSchema =
  typeof ImportAsProvisionedProductOutputSchema.infer

export const PhysicalIdSchema = type('string')

export type PhysicalIdSchema = typeof PhysicalIdSchema.infer

export const ImportAsProvisionedProductInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  ProductId: type(IdSchema).and(type('unknown').describe('The product identifier.')),
  ProvisioningArtifactId: type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioning artifact.'),
  ),
  ProvisionedProductName: type(ProvisionedProductNameSchema).and(
    type('unknown').describe(
      'The user-friendly name of the provisioned product. The value must be unique for the Amazon Web Services account. The name cannot be updated after the product is provisioned. ',
    ),
  ),
  PhysicalId: type(PhysicalIdSchema).and(
    type('unknown').describe(
      'The unique identifier of the resource to be imported. It only currently supports CloudFormation stack IDs.',
    ),
  ),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
    ),
  ),
})

export type ImportAsProvisionedProductInputSchema =
  typeof ImportAsProvisionedProductInputSchema.infer

export const PortfolioDetailsSchema = type(PortfolioDetailSchema).array()

export type PortfolioDetailsSchema = typeof PortfolioDetailsSchema.infer

export const ListAcceptedPortfolioSharesOutputSchema = type({
  'PortfolioDetails?': type(PortfolioDetailsSchema).and(
    type('unknown').describe('Information about the portfolios.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type ListAcceptedPortfolioSharesOutputSchema =
  typeof ListAcceptedPortfolioSharesOutputSchema.infer

export const ListAcceptedPortfolioSharesInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
  'PageSize?': type(PageSizeMax100Schema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
  'PortfolioShareType?': type(PortfolioShareTypeSchema).and(
    type('unknown').describe(
      '<p>The type of shared portfolios to list. The default is to list imported portfolios.</p> <ul> <li> <p> <code>AWS_ORGANIZATIONS</code> - List portfolios accepted and shared via organizational sharing by the management account or delegated administrator of your organization.</p> </li> <li> <p> <code>AWS_SERVICECATALOG</code> - Deprecated type.</p> </li> <li> <p> <code>IMPORTED</code> - List imported portfolios that have been accepted and shared through account-to-account sharing.</p> </li> </ul>',
    ),
  ),
})

export type ListAcceptedPortfolioSharesInputSchema =
  typeof ListAcceptedPortfolioSharesInputSchema.infer

export const ListBudgetsForResourceOutputSchema = type({
  'Budgets?': type(BudgetsSchema).and(
    type('unknown').describe('Information about the associated budgets.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type ListBudgetsForResourceOutputSchema = typeof ListBudgetsForResourceOutputSchema.infer

export const ListBudgetsForResourceInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  ResourceId: type(IdSchema).and(type('unknown').describe('The resource identifier.')),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
})

export type ListBudgetsForResourceInputSchema = typeof ListBudgetsForResourceInputSchema.infer

export const ConstraintDetailsSchema = type(ConstraintDetailSchema).array()

export type ConstraintDetailsSchema = typeof ConstraintDetailsSchema.infer

export const ListConstraintsForPortfolioOutputSchema = type({
  'ConstraintDetails?': type(ConstraintDetailsSchema).and(
    type('unknown').describe('Information about the constraints.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type ListConstraintsForPortfolioOutputSchema =
  typeof ListConstraintsForPortfolioOutputSchema.infer

export const ListConstraintsForPortfolioInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  PortfolioId: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
  'ProductId?': type(IdSchema).and(type('unknown').describe('The product identifier.')),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
})

export type ListConstraintsForPortfolioInputSchema =
  typeof ListConstraintsForPortfolioInputSchema.infer

export const LaunchPathSummarySchema = type({
  'Id?': type(IdSchema).and(type('unknown').describe('The identifier of the product path.')),
  'ConstraintSummaries?': type(ConstraintSummariesSchema).and(
    type('unknown').describe('The constraints on the portfolio-product relationship.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The tags associated with this product path.'),
  ),
  'Name?': type(PortfolioNameSchema).and(
    type('unknown').describe('The name of the portfolio that contains the product. '),
  ),
}).describe('Summary information about a product path for a user.')

export type LaunchPathSummarySchema = typeof LaunchPathSummarySchema.infer

export const LaunchPathSummariesSchema = type(LaunchPathSummarySchema).array()

export type LaunchPathSummariesSchema = typeof LaunchPathSummariesSchema.infer

export const ListLaunchPathsOutputSchema = type({
  'LaunchPathSummaries?': type(LaunchPathSummariesSchema).and(
    type('unknown').describe('Information about the launch path.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type ListLaunchPathsOutputSchema = typeof ListLaunchPathsOutputSchema.infer

export const ListLaunchPathsInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  ProductId: type(IdSchema).and(type('unknown').describe('The product identifier.')),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
})

export type ListLaunchPathsInputSchema = typeof ListLaunchPathsInputSchema.infer

export const OrganizationNodesSchema = type(OrganizationNodeSchema).array()

export type OrganizationNodesSchema = typeof OrganizationNodesSchema.infer

export const ListOrganizationPortfolioAccessOutputSchema = type({
  'OrganizationNodes?': type(OrganizationNodesSchema).and(
    type('unknown').describe('Displays information about the organization nodes.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type ListOrganizationPortfolioAccessOutputSchema =
  typeof ListOrganizationPortfolioAccessOutputSchema.infer

export const ListOrganizationPortfolioAccessInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  PortfolioId: type(IdSchema).and(
    type('unknown').describe(
      'The portfolio identifier. For example, <code>port-2abcdext3y5fk</code>.',
    ),
  ),
  OrganizationNodeType: type(OrganizationNodeTypeSchema).and(
    type('unknown').describe(
      '<p>The organization node type that will be returned in the output.</p> <ul> <li> <p> <code>ORGANIZATION</code> - Organization that has access to the portfolio. </p> </li> <li> <p> <code>ORGANIZATIONAL_UNIT</code> - Organizational unit that has access to the portfolio within your organization.</p> </li> <li> <p> <code>ACCOUNT</code> - Account that has access to the portfolio within your organization.</p> </li> </ul>',
    ),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
})

export type ListOrganizationPortfolioAccessInputSchema =
  typeof ListOrganizationPortfolioAccessInputSchema.infer

export const AccountIdsSchema = type(AccountIdSchema).array()

export type AccountIdsSchema = typeof AccountIdsSchema.infer

export const ListPortfolioAccessOutputSchema = type({
  'AccountIds?': type(AccountIdsSchema).and(
    type('unknown').describe(
      'Information about the Amazon Web Services accounts with access to the portfolio.',
    ),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type ListPortfolioAccessOutputSchema = typeof ListPortfolioAccessOutputSchema.infer

export const ListPortfolioAccessInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  PortfolioId: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
  'OrganizationParentId?': type(IdSchema).and(
    type('unknown').describe(
      'The ID of an organization node the portfolio is shared with. All children of this node with an inherited portfolio share will be returned.',
    ),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
  'PageSize?': type(PageSizeMax100Schema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
})

export type ListPortfolioAccessInputSchema = typeof ListPortfolioAccessInputSchema.infer

export const ListPortfoliosOutputSchema = type({
  'PortfolioDetails?': type(PortfolioDetailsSchema).and(
    type('unknown').describe('Information about the portfolios.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type ListPortfoliosOutputSchema = typeof ListPortfoliosOutputSchema.infer

export const ListPortfoliosInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
  'PageSize?': type(PageSizeMax100Schema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
})

export type ListPortfoliosInputSchema = typeof ListPortfoliosInputSchema.infer

export const ListPortfoliosForProductOutputSchema = type({
  'PortfolioDetails?': type(PortfolioDetailsSchema).and(
    type('unknown').describe('Information about the portfolios.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type ListPortfoliosForProductOutputSchema = typeof ListPortfoliosForProductOutputSchema.infer

export const ListPortfoliosForProductInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  ProductId: type(IdSchema).and(type('unknown').describe('The product identifier.')),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
  'PageSize?': type(PageSizeMax100Schema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
})

export type ListPortfoliosForProductInputSchema = typeof ListPortfoliosForProductInputSchema.infer

export const PrincipalSchema = type({
  'PrincipalARN?': type(PrincipalARNSchema).and(
    type('unknown').describe(
      'The ARN of the principal (user, role, or group). This field allows for an ARN with no <code>accountID</code> if the <code>PrincipalType</code> is an <code>IAM_PATTERN</code>. ',
    ),
  ),
  'PrincipalType?': type(PrincipalTypeSchema).and(
    type('unknown').describe(
      'The principal type. The supported value is <code>IAM</code> if you use a fully defined ARN, or <code>IAM_PATTERN</code> if you use an ARN with no <code>accountID</code>. ',
    ),
  ),
}).describe('Information about a principal.')

export type PrincipalSchema = typeof PrincipalSchema.infer

export const PrincipalsSchema = type(PrincipalSchema).array()

export type PrincipalsSchema = typeof PrincipalsSchema.infer

export const ListPrincipalsForPortfolioOutputSchema = type({
  'Principals?': type(PrincipalsSchema).and(
    type('unknown').describe(
      'The <code>PrincipalARN</code>s and corresponding <code>PrincipalType</code>s associated with the portfolio.',
    ),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type ListPrincipalsForPortfolioOutputSchema =
  typeof ListPrincipalsForPortfolioOutputSchema.infer

export const ListPrincipalsForPortfolioInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  PortfolioId: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
})

export type ListPrincipalsForPortfolioInputSchema =
  typeof ListPrincipalsForPortfolioInputSchema.infer

export const ProvisionedProductPlanSummarySchema = type({
  'PlanName?': type(ProvisionedProductPlanNameSchema).and(
    type('unknown').describe('The name of the plan.'),
  ),
  'PlanId?': type(IdSchema).and(type('unknown').describe('The plan identifier.')),
  'ProvisionProductId?': type(IdSchema).and(type('unknown').describe('The product identifier.')),
  'ProvisionProductName?': type(ProvisionedProductNameSchema).and(
    type('unknown').describe('The user-friendly name of the provisioned product.'),
  ),
  'PlanType?': type(ProvisionedProductPlanTypeSchema).and(
    type('unknown').describe('The plan type.'),
  ),
  'ProvisioningArtifactId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioning artifact.'),
  ),
}).describe('Summary information about a plan.')

export type ProvisionedProductPlanSummarySchema = typeof ProvisionedProductPlanSummarySchema.infer

export const ProvisionedProductPlansSchema = type(ProvisionedProductPlanSummarySchema).array()

export type ProvisionedProductPlansSchema = typeof ProvisionedProductPlansSchema.infer

export const ListProvisionedProductPlansOutputSchema = type({
  'ProvisionedProductPlans?': type(ProvisionedProductPlansSchema).and(
    type('unknown').describe('Information about the plans.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type ListProvisionedProductPlansOutputSchema =
  typeof ListProvisionedProductPlansOutputSchema.infer

export const AccessLevelFilterKeySchema = type("'Account' | 'Role' | 'User'")

export type AccessLevelFilterKeySchema = typeof AccessLevelFilterKeySchema.infer

export const AccessLevelFilterValueSchema = type('string')

export type AccessLevelFilterValueSchema = typeof AccessLevelFilterValueSchema.infer

export const AccessLevelFilterSchema = type({
  'Key?': type(AccessLevelFilterKeySchema).and(
    type('unknown').describe(
      '<p>The access level.</p> <ul> <li> <p> <code>Account</code> - Filter results based on the account.</p> </li> <li> <p> <code>Role</code> - Filter results based on the federated role of the specified user.</p> </li> <li> <p> <code>User</code> - Filter results based on the specified user.</p> </li> </ul>',
    ),
  ),
  'Value?': type(AccessLevelFilterValueSchema).and(
    type('unknown').describe(
      'The user to which the access level applies. The only supported value is <code>Self</code>.',
    ),
  ),
}).describe('The access level to use to filter results.')

export type AccessLevelFilterSchema = typeof AccessLevelFilterSchema.infer

export const ListProvisionedProductPlansInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'ProvisionProductId?': type(IdSchema).and(type('unknown').describe('The product identifier.')),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
  'AccessLevelFilter?': type(AccessLevelFilterSchema).and(
    type('unknown').describe(
      'The access level to use to obtain results. The default is <code>User</code>.',
    ),
  ),
})

export type ListProvisionedProductPlansInputSchema =
  typeof ListProvisionedProductPlansInputSchema.infer

export const ProvisioningArtifactDetailsSchema = type(ProvisioningArtifactDetailSchema).array()

export type ProvisioningArtifactDetailsSchema = typeof ProvisioningArtifactDetailsSchema.infer

export const ListProvisioningArtifactsOutputSchema = type({
  'ProvisioningArtifactDetails?': type(ProvisioningArtifactDetailsSchema).and(
    type('unknown').describe('Information about the provisioning artifacts.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type ListProvisioningArtifactsOutputSchema =
  typeof ListProvisioningArtifactsOutputSchema.infer

export const ListProvisioningArtifactsInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  ProductId: type(IdSchema).and(type('unknown').describe('The product identifier.')),
})

export type ListProvisioningArtifactsInputSchema = typeof ListProvisioningArtifactsInputSchema.infer

export const ProvisioningArtifactViewSchema = type({
  'ProductViewSummary?': type(ProductViewSummarySchema).and(
    type('unknown').describe('Summary information about a product view.'),
  ),
  'ProvisioningArtifact?': type(ProvisioningArtifactSchema).and(
    type('unknown').describe(
      'Information about a provisioning artifact. A provisioning artifact is also known as a product version.',
    ),
  ),
}).describe(
  'An object that contains summary information about a product view and a provisioning artifact.',
)

export type ProvisioningArtifactViewSchema = typeof ProvisioningArtifactViewSchema.infer

export const ProvisioningArtifactViewsSchema = type(ProvisioningArtifactViewSchema).array()

export type ProvisioningArtifactViewsSchema = typeof ProvisioningArtifactViewsSchema.infer

export const ListProvisioningArtifactsForServiceActionOutputSchema = type({
  'ProvisioningArtifactViews?': type(ProvisioningArtifactViewsSchema).and(
    type('unknown').describe(
      'An array of objects with information about product views and provisioning artifacts.',
    ),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type ListProvisioningArtifactsForServiceActionOutputSchema =
  typeof ListProvisioningArtifactsForServiceActionOutputSchema.infer

export const ListProvisioningArtifactsForServiceActionInputSchema = type({
  ServiceActionId: type(IdSchema).and(
    type('unknown').describe(
      'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
})

export type ListProvisioningArtifactsForServiceActionInputSchema =
  typeof ListProvisioningArtifactsForServiceActionInputSchema.infer

export const RecordDetailsSchema = type(RecordDetailSchema).array()

export type RecordDetailsSchema = typeof RecordDetailsSchema.infer

export const ListRecordHistoryOutputSchema = type({
  'RecordDetails?': type(RecordDetailsSchema).and(
    type('unknown').describe('The records, in reverse chronological order.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type ListRecordHistoryOutputSchema = typeof ListRecordHistoryOutputSchema.infer

export const SearchFilterKeySchema = type('string')

export type SearchFilterKeySchema = typeof SearchFilterKeySchema.infer

export const SearchFilterValueSchema = type('string')

export type SearchFilterValueSchema = typeof SearchFilterValueSchema.infer

export const ListRecordHistorySearchFilterSchema = type({
  'Key?': type(SearchFilterKeySchema).and(
    type('unknown').describe(
      '<p>The filter key.</p> <ul> <li> <p> <code>product</code> - Filter results based on the specified product identifier.</p> </li> <li> <p> <code>provisionedproduct</code> - Filter results based on the provisioned product identifier.</p> </li> </ul>',
    ),
  ),
  'Value?': type(SearchFilterValueSchema).and(type('unknown').describe('The filter value.')),
}).describe('The search filter to use when listing history records.')

export type ListRecordHistorySearchFilterSchema = typeof ListRecordHistorySearchFilterSchema.infer

export const ListRecordHistoryInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'AccessLevelFilter?': type(AccessLevelFilterSchema).and(
    type('unknown').describe(
      'The access level to use to obtain results. The default is <code>User</code>.',
    ),
  ),
  'SearchFilter?': type(ListRecordHistorySearchFilterSchema).and(
    type('unknown').describe('The search filter to scope the results.'),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
})

export type ListRecordHistoryInputSchema = typeof ListRecordHistoryInputSchema.infer

export const ResourceDetailIdSchema = type('string')

export type ResourceDetailIdSchema = typeof ResourceDetailIdSchema.infer

export const ResourceDetailARNSchema = type('string')

export type ResourceDetailARNSchema = typeof ResourceDetailARNSchema.infer

export const ResourceDetailNameSchema = type('string')

export type ResourceDetailNameSchema = typeof ResourceDetailNameSchema.infer

export const ResourceDetailDescriptionSchema = type('string')

export type ResourceDetailDescriptionSchema = typeof ResourceDetailDescriptionSchema.infer

export const ResourceDetailCreatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ResourceDetailCreatedTimeSchema = typeof ResourceDetailCreatedTimeSchema.infer

export const ResourceDetailSchema = type({
  'Id?': type(ResourceDetailIdSchema).and(
    type('unknown').describe('The identifier of the resource.'),
  ),
  'ARN?': type(ResourceDetailARNSchema).and(type('unknown').describe('The ARN of the resource.')),
  'Name?': type(ResourceDetailNameSchema).and(
    type('unknown').describe('The name of the resource.'),
  ),
  'Description?': type(ResourceDetailDescriptionSchema).and(
    type('unknown').describe('The description of the resource.'),
  ),
  'CreatedTime?': type(ResourceDetailCreatedTimeSchema).and(
    type('unknown').describe('The creation time of the resource.'),
  ),
}).describe('Information about a resource.')

export type ResourceDetailSchema = typeof ResourceDetailSchema.infer

export const ResourceDetailsSchema = type(ResourceDetailSchema).array()

export type ResourceDetailsSchema = typeof ResourceDetailsSchema.infer

export const ListResourcesForTagOptionOutputSchema = type({
  'ResourceDetails?': type(ResourceDetailsSchema).and(
    type('unknown').describe('Information about the resources.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
})

export type ListResourcesForTagOptionOutputSchema =
  typeof ListResourcesForTagOptionOutputSchema.infer

export const ResourceTypeSchema = type('string')

export type ResourceTypeSchema = typeof ResourceTypeSchema.infer

export const ListResourcesForTagOptionInputSchema = type({
  TagOptionId: type(TagOptionIdSchema).and(type('unknown').describe('The TagOption identifier.')),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      '<p>The resource type.</p> <ul> <li> <p> <code>Portfolio</code> </p> </li> <li> <p> <code>Product</code> </p> </li> </ul>',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
})

export type ListResourcesForTagOptionInputSchema = typeof ListResourcesForTagOptionInputSchema.infer

export const ServiceActionSummariesSchema = type(ServiceActionSummarySchema).array()

export type ServiceActionSummariesSchema = typeof ServiceActionSummariesSchema.infer

export const ListServiceActionsOutputSchema = type({
  'ServiceActionSummaries?': type(ServiceActionSummariesSchema).and(
    type('unknown').describe(
      'An object containing information about the service actions associated with the provisioning artifact.',
    ),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type ListServiceActionsOutputSchema = typeof ListServiceActionsOutputSchema.infer

export const ListServiceActionsInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
})

export type ListServiceActionsInputSchema = typeof ListServiceActionsInputSchema.infer

export const ListServiceActionsForProvisioningArtifactOutputSchema = type({
  'ServiceActionSummaries?': type(ServiceActionSummariesSchema).and(
    type('unknown').describe(
      'An object containing information about the self-service actions associated with the provisioning artifact.',
    ),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type ListServiceActionsForProvisioningArtifactOutputSchema =
  typeof ListServiceActionsForProvisioningArtifactOutputSchema.infer

export const ListServiceActionsForProvisioningArtifactInputSchema = type({
  ProductId: type(IdSchema).and(
    type('unknown').describe(
      'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
    ),
  ),
  ProvisioningArtifactId: type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
})

export type ListServiceActionsForProvisioningArtifactInputSchema =
  typeof ListServiceActionsForProvisioningArtifactInputSchema.infer

export const StackInstanceStatusSchema = type("'CURRENT' | 'OUTDATED' | 'INOPERABLE'")

export type StackInstanceStatusSchema = typeof StackInstanceStatusSchema.infer

export const StackInstanceSchema = type({
  'Account?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The name of the Amazon Web Services account that the stack instance is associated with.',
    ),
  ),
  'Region?': type(RegionSchema).and(
    type('unknown').describe(
      'The name of the Amazon Web Services Region that the stack instance is associated with.',
    ),
  ),
  'StackInstanceStatus?': type(StackInstanceStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the stack instance, in terms of its synchronization with its associated stack set. </p> <ul> <li> <p> <code>INOPERABLE</code>: A <code>DeleteStackInstances</code> operation has failed and left the stack in an unstable state. Stacks in this state are excluded from further <code>UpdateStackSet</code> operations. You might need to perform a <code>DeleteStackInstances</code> operation, with <code>RetainStacks</code> set to true, to delete the stack instance, and then delete the stack manually. </p> </li> <li> <p> <code>OUTDATED</code>: The stack isn't currently up to date with the stack set because either the associated stack failed during a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation, or the stack was part of a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation that failed or was stopped before the stack was created or updated.</p> </li> <li> <p> <code>CURRENT</code>: The stack is currently up to date with the stack set.</p> </li> </ul>",
    ),
  ),
}).describe(
  "An CloudFormation stack, in a specific account and Region, that's part of a stack set operation. A stack instance is a reference to an attempted or actual stack in a given account within a given Region. A stack instance can exist without a stack—for example, if the stack couldn't be created for some reason. A stack instance is associated with only one stack set. Each stack instance contains the ID of its associated stack set, as well as the ID of the actual stack and the stack status. ",
)

export type StackInstanceSchema = typeof StackInstanceSchema.infer

export const StackInstancesSchema = type(StackInstanceSchema).array()

export type StackInstancesSchema = typeof StackInstancesSchema.infer

export const ListStackInstancesForProvisionedProductOutputSchema = type({
  'StackInstances?': type(StackInstancesSchema).and(
    type('unknown').describe('List of stack instances.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type ListStackInstancesForProvisionedProductOutputSchema =
  typeof ListStackInstancesForProvisionedProductOutputSchema.infer

export const ListStackInstancesForProvisionedProductInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  ProvisionedProductId: type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioned product.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
})

export type ListStackInstancesForProvisionedProductInputSchema =
  typeof ListStackInstancesForProvisionedProductInputSchema.infer

export const ListTagOptionsOutputSchema = type({
  'TagOptionDetails?': type(TagOptionDetailsSchema).and(
    type('unknown').describe('Information about the TagOptions.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
})

export type ListTagOptionsOutputSchema = typeof ListTagOptionsOutputSchema.infer

export const ListTagOptionsFiltersSchema = type({
  'Key?': type(TagOptionKeySchema).and(type('unknown').describe('The TagOption key.')),
  'Value?': type(TagOptionValueSchema).and(type('unknown').describe('The TagOption value.')),
  'Active?': type(TagOptionActiveSchema).and(type('unknown').describe('The active state.')),
}).describe('Filters to use when listing TagOptions.')

export type ListTagOptionsFiltersSchema = typeof ListTagOptionsFiltersSchema.infer

export const ListTagOptionsInputSchema = type({
  'Filters?': type(ListTagOptionsFiltersSchema).and(
    type('unknown').describe(
      'The search filters. If no search filters are specified, the output includes all TagOptions.',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
})

export type ListTagOptionsInputSchema = typeof ListTagOptionsInputSchema.infer

export const NotifyProvisionProductEngineWorkflowResultOutputSchema = type({})

export type NotifyProvisionProductEngineWorkflowResultOutputSchema =
  typeof NotifyProvisionProductEngineWorkflowResultOutputSchema.infer

export const EngineWorkflowTokenSchema = type('string')
  .and(/[0-9A-Za-z+\/=]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))

export type EngineWorkflowTokenSchema = typeof EngineWorkflowTokenSchema.infer

export const EngineWorkflowStatusSchema = type("'SUCCEEDED' | 'FAILED'")

export type EngineWorkflowStatusSchema = typeof EngineWorkflowStatusSchema.infer

export const EngineWorkflowFailureReasonSchema = type('string')
  .and(/[\u0009\u000a\u000d\u0020-\uD7FF\uE000-\uFFFD]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type EngineWorkflowFailureReasonSchema = typeof EngineWorkflowFailureReasonSchema.infer

export const UniqueTagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type UniqueTagKeySchema = typeof UniqueTagKeySchema.infer

export const UniqueTagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type UniqueTagValueSchema = typeof UniqueTagValueSchema.infer

export const UniqueTagResourceIdentifierSchema = type({
  'Key?': type(UniqueTagKeySchema).and(
    type('unknown').describe(" A unique key that's attached to a resource. "),
  ),
  'Value?': type(UniqueTagValueSchema).and(
    type('unknown').describe(" A unique value that's attached to a resource. "),
  ),
}).describe(' The unique key-value pair for a tag that identifies provisioned product resources. ')

export type UniqueTagResourceIdentifierSchema = typeof UniqueTagResourceIdentifierSchema.infer

export const EngineWorkflowResourceIdentifierSchema = type({
  'UniqueTag?': type(UniqueTagResourceIdentifierSchema).and(
    type('unknown').describe(
      ' The unique key-value pair for a tag that identifies provisioned product resources. ',
    ),
  ),
}).describe(' The ID for the provisioned product resources that are part of a resource group. ')

export type EngineWorkflowResourceIdentifierSchema =
  typeof EngineWorkflowResourceIdentifierSchema.infer

export const NotifyProvisionProductEngineWorkflowResultInputSchema = type({
  WorkflowToken: type(EngineWorkflowTokenSchema).and(
    type('unknown').describe(
      ' The encrypted contents of the provisioning engine execution payload that Service Catalog sends after the Terraform product provisioning workflow starts. ',
    ),
  ),
  RecordId: type(IdSchema).and(type('unknown').describe(' The identifier of the record. ')),
  Status: type(EngineWorkflowStatusSchema).and(
    type('unknown').describe(' The status of the provisioning engine execution. '),
  ),
  'FailureReason?': type(EngineWorkflowFailureReasonSchema).and(
    type('unknown').describe(' The reason why the provisioning engine execution failed. '),
  ),
  'ResourceIdentifier?': type(EngineWorkflowResourceIdentifierSchema).and(
    type('unknown').describe(
      ' The ID for the provisioned product resources that are part of a resource group. ',
    ),
  ),
  'Outputs?': type(RecordOutputsSchema).and(
    type('unknown').describe(' The output of the provisioning engine execution. '),
  ),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      ' The idempotency token that identifies the provisioning engine execution. ',
    ),
  ),
})

export type NotifyProvisionProductEngineWorkflowResultInputSchema =
  typeof NotifyProvisionProductEngineWorkflowResultInputSchema.infer

export const NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema = type({})

export type NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema =
  typeof NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema.infer

export const NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema = type({
  WorkflowToken: type(EngineWorkflowTokenSchema).and(
    type('unknown').describe(
      ' The encrypted contents of the terminate engine execution payload that Service Catalog sends after the Terraform product terminate workflow starts. ',
    ),
  ),
  RecordId: type(IdSchema).and(type('unknown').describe(' The identifier of the record. ')),
  Status: type(EngineWorkflowStatusSchema).and(
    type('unknown').describe(' The status of the terminate engine execution. '),
  ),
  'FailureReason?': type(EngineWorkflowFailureReasonSchema).and(
    type('unknown').describe(' The reason why the terminate engine execution failed. '),
  ),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      ' The idempotency token that identifies the terminate engine execution. ',
    ),
  ),
})

export type NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema =
  typeof NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema.infer

export const NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema = type({})

export type NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema =
  typeof NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema.infer

export const NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema = type({
  WorkflowToken: type(EngineWorkflowTokenSchema).and(
    type('unknown').describe(
      ' The encrypted contents of the update engine execution payload that Service Catalog sends after the Terraform product update workflow starts. ',
    ),
  ),
  RecordId: type(IdSchema).and(type('unknown').describe(' The identifier of the record. ')),
  Status: type(EngineWorkflowStatusSchema).and(
    type('unknown').describe(' The status of the update engine execution. '),
  ),
  'FailureReason?': type(EngineWorkflowFailureReasonSchema).and(
    type('unknown').describe(' The reason why the update engine execution failed. '),
  ),
  'Outputs?': type(RecordOutputsSchema).and(
    type('unknown').describe(' The output of the update engine execution. '),
  ),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      ' The idempotency token that identifies the update engine execution. ',
    ),
  ),
})

export type NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema =
  typeof NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema.infer

export const ProvisionProductOutputSchema = type({
  'RecordDetail?': type(RecordDetailSchema).and(
    type('unknown').describe('Information about the result of provisioning the product.'),
  ),
})

export type ProvisionProductOutputSchema = typeof ProvisionProductOutputSchema.infer

export const ProvisioningParameterSchema = type({
  'Key?': type(ParameterKeySchema).and(type('unknown').describe('The parameter key.')),
  'Value?': type(ParameterValueSchema).and(type('unknown').describe('The parameter value.')),
}).describe('Information about a parameter used to provision a product.')

export type ProvisioningParameterSchema = typeof ProvisioningParameterSchema.infer

export const ProvisioningParametersSchema = type(ProvisioningParameterSchema).array()

export type ProvisioningParametersSchema = typeof ProvisioningParametersSchema.infer

export const StackSetFailureToleranceCountSchema = type('number.integer >= 0')

export type StackSetFailureToleranceCountSchema = typeof StackSetFailureToleranceCountSchema.infer

export const StackSetFailureTolerancePercentageSchema = type(
  'number.integer >= 0 & number.integer <= 100',
)

export type StackSetFailureTolerancePercentageSchema =
  typeof StackSetFailureTolerancePercentageSchema.infer

export const StackSetMaxConcurrencyCountSchema = type('number.integer >= 1')

export type StackSetMaxConcurrencyCountSchema = typeof StackSetMaxConcurrencyCountSchema.infer

export const StackSetMaxConcurrencyPercentageSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type StackSetMaxConcurrencyPercentageSchema =
  typeof StackSetMaxConcurrencyPercentageSchema.infer

export const ProvisioningPreferencesSchema = type({
  'StackSetAccounts?': type(StackSetAccountsSchema).and(
    type('unknown').describe(
      '<p>One or more Amazon Web Services accounts where the provisioned product will be available.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The specified accounts should be within the list of accounts from the <code>STACKSET</code> constraint. To get the list of accounts in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all acounts from the <code>STACKSET</code> constraint.</p>',
    ),
  ),
  'StackSetRegions?': type(StackSetRegionsSchema).and(
    type('unknown').describe(
      '<p>One or more Amazon Web Services Regions where the provisioned product will be available.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The specified Regions should be within the list of Regions from the <code>STACKSET</code> constraint. To get the list of Regions in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all Regions from the <code>STACKSET</code> constraint.</p>',
    ),
  ),
  'StackSetFailureToleranceCount?': type(StackSetFailureToleranceCountSchema).and(
    type('unknown').describe(
      "<p>The number of accounts, per Region, for which this operation can fail before Service Catalog stops the operation in that Region. If the operation is stopped in a Region, Service Catalog doesn't attempt the operation in any subsequent Regions.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetFailureToleranceCount</code> or <code>StackSetFailureTolerancePercentage</code>, but not both.</p> <p>The default value is <code>0</code> if no value is specified.</p>",
    ),
  ),
  'StackSetFailureTolerancePercentage?': type(StackSetFailureTolerancePercentageSchema).and(
    type('unknown').describe(
      "<p>The percentage of accounts, per Region, for which this stack operation can fail before Service Catalog stops the operation in that Region. If the operation is stopped in a Region, Service Catalog doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, Service Catalog rounds down to the next whole number.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetFailureToleranceCount</code> or <code>StackSetFailureTolerancePercentage</code>, but not both.</p>",
    ),
  ),
  'StackSetMaxConcurrencyCount?': type(StackSetMaxConcurrencyCountSchema).and(
    type('unknown').describe(
      '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>StackSetFailureToleranceCount</code>. <code>StackSetMaxConcurrentCount</code> is at most one more than the <code>StackSetFailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the maximum for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetMaxConcurrentCount</code> or <code>StackSetMaxConcurrentPercentage</code>, but not both.</p>',
    ),
  ),
  'StackSetMaxConcurrencyPercentage?': type(StackSetMaxConcurrencyPercentageSchema).and(
    type('unknown').describe(
      '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, Service Catalog rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, Service Catalog sets the number as <code>1</code> instead.</p> <p>Note that this setting lets you specify the maximum for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetMaxConcurrentCount</code> or <code>StackSetMaxConcurrentPercentage</code>, but not both.</p>',
    ),
  ),
}).describe(
  '<p>The user-defined preferences that will be applied when updating a provisioned product. Not all preferences are applicable to all provisioned product type</p> <p>One or more Amazon Web Services accounts that will have access to the provisioned product.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The Amazon Web Services accounts specified should be within the list of accounts in the <code>STACKSET</code> constraint. To get the list of accounts in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all accounts from the <code>STACKSET</code> constraint.</p>',
)

export type ProvisioningPreferencesSchema = typeof ProvisioningPreferencesSchema.infer

export const ProvisionProductInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'ProductId?': type(IdSchema).and(
    type('unknown').describe(
      'The product identifier. You must provide the name or ID, but not both.',
    ),
  ),
  'ProductName?': type(ProductViewNameSchema).and(
    type('unknown').describe(
      'The name of the product. You must provide the name or ID, but not both.',
    ),
  ),
  'ProvisioningArtifactId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the provisioning artifact. You must provide the name or ID, but not both.',
    ),
  ),
  'ProvisioningArtifactName?': type(ProvisioningArtifactNameSchema).and(
    type('unknown').describe(
      'The name of the provisioning artifact. You must provide the name or ID, but not both.',
    ),
  ),
  'PathId?': type(IdSchema).and(
    type('unknown').describe(
      'The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>. You must provide the name or ID, but not both.',
    ),
  ),
  'PathName?': type(PortfolioDisplayNameSchema).and(
    type('unknown').describe(
      'The name of the path. You must provide the name or ID, but not both.',
    ),
  ),
  ProvisionedProductName: type(ProvisionedProductNameSchema).and(
    type('unknown').describe(
      'A user-friendly name for the provisioned product. This value must be unique for the Amazon Web Services account and cannot be updated after the product is provisioned.',
    ),
  ),
  'ProvisioningParameters?': type(ProvisioningParametersSchema).and(
    type('unknown').describe(
      'Parameters specified by the administrator that are required for provisioning the product.',
    ),
  ),
  'ProvisioningPreferences?': type(ProvisioningPreferencesSchema).and(
    type('unknown').describe(
      'An object that contains information about the provisioning preferences for a stack set.',
    ),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('One or more tags.')),
  'NotificationArns?': type(NotificationArnsSchema).and(
    type('unknown').describe(
      'Passed to CloudFormation. The SNS topic ARNs to which to publish stack-related events.',
    ),
  ),
  ProvisionToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'An idempotency token that uniquely identifies the provisioning request.',
    ),
  ),
})

export type ProvisionProductInputSchema = typeof ProvisionProductInputSchema.infer

export const RejectPortfolioShareOutputSchema = type({})

export type RejectPortfolioShareOutputSchema = typeof RejectPortfolioShareOutputSchema.infer

export const RejectPortfolioShareInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  PortfolioId: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
  'PortfolioShareType?': type(PortfolioShareTypeSchema).and(
    type('unknown').describe(
      '<p>The type of shared portfolios to reject. The default is to reject imported portfolios.</p> <ul> <li> <p> <code>AWS_ORGANIZATIONS</code> - Reject portfolios shared by the management account of your organization.</p> </li> <li> <p> <code>IMPORTED</code> - Reject imported portfolios.</p> </li> <li> <p> <code>AWS_SERVICECATALOG</code> - Not supported. (Throws ResourceNotFoundException.)</p> </li> </ul> <p>For example, <code>aws servicecatalog reject-portfolio-share --portfolio-id "port-2qwzkwxt3y5fk" --portfolio-share-type AWS_ORGANIZATIONS</code> </p>',
    ),
  ),
})

export type RejectPortfolioShareInputSchema = typeof RejectPortfolioShareInputSchema.infer

export const ProvisionedProductDetailsSchema = type(ProvisionedProductDetailSchema).array()

export type ProvisionedProductDetailsSchema = typeof ProvisionedProductDetailsSchema.infer

export const ScanProvisionedProductsOutputSchema = type({
  'ProvisionedProducts?': type(ProvisionedProductDetailsSchema).and(
    type('unknown').describe('Information about the provisioned products.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type ScanProvisionedProductsOutputSchema = typeof ScanProvisionedProductsOutputSchema.infer

export const ScanProvisionedProductsInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'AccessLevelFilter?': type(AccessLevelFilterSchema).and(
    type('unknown').describe(
      'The access level to use to obtain results. The default is <code>User</code>.',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
})

export type ScanProvisionedProductsInputSchema = typeof ScanProvisionedProductsInputSchema.infer

export const ProductViewSummariesSchema = type(ProductViewSummarySchema).array()

export type ProductViewSummariesSchema = typeof ProductViewSummariesSchema.infer

export const AttributeValueSchema = type('string')

export type AttributeValueSchema = typeof AttributeValueSchema.infer

export const ApproximateCountSchema = type('number.integer')

export type ApproximateCountSchema = typeof ApproximateCountSchema.infer

export const ProductViewAggregationValueSchema = type({
  'Value?': type(AttributeValueSchema).and(
    type('unknown').describe('The value of the product view aggregation.'),
  ),
  'ApproximateCount?': type(ApproximateCountSchema).and(
    type('unknown').describe('An approximate count of the products that match the value.'),
  ),
}).describe(
  'A single product view aggregation value/count pair, containing metadata about each product to which the calling user has access.',
)

export type ProductViewAggregationValueSchema = typeof ProductViewAggregationValueSchema.infer

export const ProductViewAggregationValuesSchema = type(ProductViewAggregationValueSchema).array()

export type ProductViewAggregationValuesSchema = typeof ProductViewAggregationValuesSchema.infer

export const ProductViewAggregationsSchema = type({
  '[string]': ProductViewAggregationValuesSchema,
})

export type ProductViewAggregationsSchema = typeof ProductViewAggregationsSchema.infer

export const SearchProductsOutputSchema = type({
  'ProductViewSummaries?': type(ProductViewSummariesSchema).and(
    type('unknown').describe('Information about the product views.'),
  ),
  'ProductViewAggregations?': type(ProductViewAggregationsSchema).and(
    type('unknown').describe('The product view aggregations.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type SearchProductsOutputSchema = typeof SearchProductsOutputSchema.infer

export const ProductViewFilterValueSchema = type('string')

export type ProductViewFilterValueSchema = typeof ProductViewFilterValueSchema.infer

export const ProductViewFilterValuesSchema = type(ProductViewFilterValueSchema).array()

export type ProductViewFilterValuesSchema = typeof ProductViewFilterValuesSchema.infer

export const ProductViewFiltersSchema = type({ '[string]': ProductViewFilterValuesSchema })

export type ProductViewFiltersSchema = typeof ProductViewFiltersSchema.infer

export const ProductViewSortBySchema = type("'Title' | 'VersionCount' | 'CreationDate'")

export type ProductViewSortBySchema = typeof ProductViewSortBySchema.infer

export const SortOrderSchema = type("'ASCENDING' | 'DESCENDING'")

export type SortOrderSchema = typeof SortOrderSchema.infer

export const SearchProductsInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'Filters?': type(ProductViewFiltersSchema).and(
    type('unknown').describe(
      'The search filters. If no search filters are specified, the output includes all products to which the caller has access.',
    ),
  ),
  'PageSize?': type(PageSizeMax100Schema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
  'SortBy?': type(ProductViewSortBySchema).and(
    type('unknown').describe(
      'The sort field. If no value is specified, the results are not sorted.',
    ),
  ),
  'SortOrder?': type(SortOrderSchema).and(
    type('unknown').describe(
      'The sort order. If no value is specified, the results are not sorted.',
    ),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
})

export type SearchProductsInputSchema = typeof SearchProductsInputSchema.infer

export const ProductViewDetailsSchema = type(ProductViewDetailSchema).array()

export type ProductViewDetailsSchema = typeof ProductViewDetailsSchema.infer

export const SearchProductsAsAdminOutputSchema = type({
  'ProductViewDetails?': type(ProductViewDetailsSchema).and(
    type('unknown').describe('Information about the product views.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type SearchProductsAsAdminOutputSchema = typeof SearchProductsAsAdminOutputSchema.infer

export const ProductSourceSchema = type("'ACCOUNT'")

export type ProductSourceSchema = typeof ProductSourceSchema.infer

export const SearchProductsAsAdminInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'PortfolioId?': type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
  'Filters?': type(ProductViewFiltersSchema).and(
    type('unknown').describe(
      'The search filters. If no search filters are specified, the output includes all products to which the administrator has access.',
    ),
  ),
  'SortBy?': type(ProductViewSortBySchema).and(
    type('unknown').describe(
      'The sort field. If no value is specified, the results are not sorted.',
    ),
  ),
  'SortOrder?': type(SortOrderSchema).and(
    type('unknown').describe(
      'The sort order. If no value is specified, the results are not sorted.',
    ),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
  'PageSize?': type(PageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
  'ProductSource?': type(ProductSourceSchema).and(
    type('unknown').describe('Access level of the source of the product.'),
  ),
})

export type SearchProductsAsAdminInputSchema = typeof SearchProductsAsAdminInputSchema.infer

export const UserArnSchema = type('string')

export type UserArnSchema = typeof UserArnSchema.infer

export const UserArnSessionSchema = type('string')

export type UserArnSessionSchema = typeof UserArnSessionSchema.infer

export const ProvisionedProductAttributeSchema = type({
  'Name?': type(ProvisionedProductNameOrArnSchema).and(
    type('unknown').describe('The user-friendly name of the provisioned product.'),
  ),
  'Arn?': type(ProvisionedProductNameOrArnSchema).and(
    type('unknown').describe('The ARN of the provisioned product.'),
  ),
  'Type?': type(ProvisionedProductTypeSchema).and(
    type('unknown').describe(
      'The type of provisioned product. The supported values are <code>CFN_STACK</code> and <code>CFN_STACKSET</code>.',
    ),
  ),
  'Id?': type(IdSchema).and(type('unknown').describe('The identifier of the provisioned product.')),
  'Status?': type(ProvisionedProductStatusSchema).and(
    type('unknown').describe(
      '<p>The current status of the provisioned product.</p> <ul> <li> <p> <code>AVAILABLE</code> - Stable state, ready to perform any operation. The most recent operation succeeded and completed.</p> </li> <li> <p> <code>UNDER_CHANGE</code> - Transitive state. Operations performed might not have valid results. Wait for an <code>AVAILABLE</code> status before performing operations.</p> </li> <li> <p> <code>TAINTED</code> - Stable state, ready to perform any operation. The stack has completed the requested operation but is not exactly what was requested. For example, a request to update to a new version failed and the stack rolled back to the current version.</p> </li> <li> <p> <code>ERROR</code> - An unexpected error occurred. The provisioned product exists but the stack is not running. For example, CloudFormation received a parameter value that was not valid and could not launch the stack.</p> </li> <li> <p> <code>PLAN_IN_PROGRESS</code> - Transitive state. The plan operations were performed to provision a new product, but resources have not yet been created. After reviewing the list of resources to be created, execute the plan. Wait for an <code>AVAILABLE</code> status before performing operations.</p> </li> </ul>',
    ),
  ),
  'StatusMessage?': type(ProvisionedProductStatusMessageSchema).and(
    type('unknown').describe('The current status message of the provisioned product.'),
  ),
  'CreatedTime?': type(CreatedTimeSchema).and(
    type('unknown').describe('The UTC time stamp of the creation time.'),
  ),
  'IdempotencyToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
    ),
  ),
  'LastRecordId?': type(IdSchema).and(
    type('unknown').describe(
      'The record identifier of the last request performed on this provisioned product.',
    ),
  ),
  'LastProvisioningRecordId?': type(IdSchema).and(
    type('unknown').describe(
      '<p>The record identifier of the last request performed on this provisioned product of the following types:</p> <ul> <li> <p> ProvisionedProduct </p> </li> <li> <p> UpdateProvisionedProduct </p> </li> <li> <p> ExecuteProvisionedProductPlan </p> </li> <li> <p> TerminateProvisionedProduct </p> </li> </ul>',
    ),
  ),
  'LastSuccessfulProvisioningRecordId?': type(IdSchema).and(
    type('unknown').describe(
      '<p>The record identifier of the last successful request performed on this provisioned product of the following types:</p> <ul> <li> <p> ProvisionedProduct </p> </li> <li> <p> UpdateProvisionedProduct </p> </li> <li> <p> ExecuteProvisionedProductPlan </p> </li> <li> <p> TerminateProvisionedProduct </p> </li> </ul>',
    ),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('One or more tags.')),
  'PhysicalId?': type(PhysicalIdSchema).and(
    type('unknown').describe(
      'The assigned identifier for the resource, such as an EC2 instance ID or an S3 bucket name.',
    ),
  ),
  'ProductId?': type(IdSchema).and(type('unknown').describe('The product identifier.')),
  'ProductName?': type(ProductViewNameSchema).and(
    type('unknown').describe('The name of the product.'),
  ),
  'ProvisioningArtifactId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioning artifact.'),
  ),
  'ProvisioningArtifactName?': type(ProvisioningArtifactNameSchema).and(
    type('unknown').describe('The name of the provisioning artifact.'),
  ),
  'UserArn?': type(UserArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user.'),
  ),
  'UserArnSession?': type(UserArnSessionSchema).and(
    type('unknown').describe(
      'The ARN of the user in the session. This ARN might contain a session ID.',
    ),
  ),
}).describe('Information about a provisioned product.')

export type ProvisionedProductAttributeSchema = typeof ProvisionedProductAttributeSchema.infer

export const ProvisionedProductAttributesSchema = type(ProvisionedProductAttributeSchema).array()

export type ProvisionedProductAttributesSchema = typeof ProvisionedProductAttributesSchema.infer

export const TotalResultsCountSchema = type('number.integer')

export type TotalResultsCountSchema = typeof TotalResultsCountSchema.infer

export const SearchProvisionedProductsOutputSchema = type({
  'ProvisionedProducts?': type(ProvisionedProductAttributesSchema).and(
    type('unknown').describe('Information about the provisioned products.'),
  ),
  'TotalResultsCount?': type(TotalResultsCountSchema).and(
    type('unknown').describe('The number of provisioned products found.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
})

export type SearchProvisionedProductsOutputSchema =
  typeof SearchProvisionedProductsOutputSchema.infer

export const ProvisionedProductViewFilterValueSchema = type('string')

export type ProvisionedProductViewFilterValueSchema =
  typeof ProvisionedProductViewFilterValueSchema.infer

export const ProvisionedProductViewFilterValuesSchema = type(
  ProvisionedProductViewFilterValueSchema,
).array()

export type ProvisionedProductViewFilterValuesSchema =
  typeof ProvisionedProductViewFilterValuesSchema.infer

export const ProvisionedProductFiltersSchema = type({
  '[string]': ProvisionedProductViewFilterValuesSchema,
})

export type ProvisionedProductFiltersSchema = typeof ProvisionedProductFiltersSchema.infer

export const SortFieldSchema = type('string')

export type SortFieldSchema = typeof SortFieldSchema.infer

export const SearchProvisionedProductsPageSizeSchema = type(
  'number.integer >= 0 & number.integer <= 100',
)

export type SearchProvisionedProductsPageSizeSchema =
  typeof SearchProvisionedProductsPageSizeSchema.infer

export const SearchProvisionedProductsInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'AccessLevelFilter?': type(AccessLevelFilterSchema).and(
    type('unknown').describe(
      'The access level to use to obtain results. The default is <code>User</code>.',
    ),
  ),
  'Filters?': type(ProvisionedProductFiltersSchema).and(
    type('unknown').describe(
      '<p>The search filters.</p> <p>When the key is <code>SearchQuery</code>, the searchable fields are <code>arn</code>, <code>createdTime</code>, <code>id</code>, <code>lastRecordId</code>, <code>idempotencyToken</code>, <code>name</code>, <code>physicalId</code>, <code>productId</code>, <code>provisioningArtifact</code>, <code>type</code>, <code>status</code>, <code>tags</code>, <code>userArn</code>, <code>userArnSession</code>, <code>lastProvisioningRecordId</code>, <code>lastSuccessfulProvisioningRecordId</code>, <code>productName</code>, and <code>provisioningArtifactName</code>.</p> <p>Example: <code>"SearchQuery":["status:AVAILABLE"]</code> </p>',
    ),
  ),
  'SortBy?': type(SortFieldSchema).and(
    type('unknown').describe(
      'The sort field. If no value is specified, the results are not sorted. The valid values are <code>arn</code>, <code>id</code>, <code>name</code>, and <code>lastRecordId</code>.',
    ),
  ),
  'SortOrder?': type(SortOrderSchema).and(
    type('unknown').describe(
      'The sort order. If no value is specified, the results are not sorted.',
    ),
  ),
  'PageSize?': type(SearchProvisionedProductsPageSizeSchema).and(
    type('unknown').describe('The maximum number of items to return with this call.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
})

export type SearchProvisionedProductsInputSchema = typeof SearchProvisionedProductsInputSchema.infer

export const TerminateProvisionedProductOutputSchema = type({
  'RecordDetail?': type(RecordDetailSchema).and(
    type('unknown').describe('Information about the result of this request.'),
  ),
})

export type TerminateProvisionedProductOutputSchema =
  typeof TerminateProvisionedProductOutputSchema.infer

export const RetainPhysicalResourcesSchema = type('boolean')

export type RetainPhysicalResourcesSchema = typeof RetainPhysicalResourcesSchema.infer

export const TerminateProvisionedProductInputSchema = type({
  'ProvisionedProductName?': type(ProvisionedProductNameOrArnSchema).and(
    type('unknown').describe(
      'The name of the provisioned product. You cannot specify both <code>ProvisionedProductName</code> and <code>ProvisionedProductId</code>.',
    ),
  ),
  'ProvisionedProductId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the provisioned product. You cannot specify both <code>ProvisionedProductName</code> and <code>ProvisionedProductId</code>.',
    ),
  ),
  TerminateToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'An idempotency token that uniquely identifies the termination request. This token is only valid during the termination process. After the provisioned product is terminated, subsequent requests to terminate the same provisioned product always return <b>ResourceNotFound</b>.',
    ),
  ),
  'IgnoreErrors?': type(IgnoreErrorsSchema).and(
    type('unknown').describe(
      'If set to true, Service Catalog stops managing the specified provisioned product even if it cannot delete the underlying resources.',
    ),
  ),
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'RetainPhysicalResources?': type(RetainPhysicalResourcesSchema).and(
    type('unknown').describe(
      'When this boolean parameter is set to true, the <code>TerminateProvisionedProduct</code> API deletes the Service Catalog provisioned product. However, it does not remove the CloudFormation stack, stack set, or the underlying resources of the deleted provisioned product. The default value is false.',
    ),
  ),
})

export type TerminateProvisionedProductInputSchema =
  typeof TerminateProvisionedProductInputSchema.infer

export const UpdateConstraintOutputSchema = type({
  'ConstraintDetail?': type(ConstraintDetailSchema).and(
    type('unknown').describe('Information about the constraint.'),
  ),
  'ConstraintParameters?': type(ConstraintParametersSchema).and(
    type('unknown').describe('The constraint parameters.'),
  ),
  'Status?': type(StatusSchema).and(type('unknown').describe('The status of the current request.')),
})

export type UpdateConstraintOutputSchema = typeof UpdateConstraintOutputSchema.infer

export const UpdateConstraintInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  Id: type(IdSchema).and(type('unknown').describe('The identifier of the constraint.')),
  'Description?': type(ConstraintDescriptionSchema).and(
    type('unknown').describe('The updated description of the constraint.'),
  ),
  'Parameters?': type(ConstraintParametersSchema).and(
    type('unknown').describe(
      '<p>The constraint parameters, in JSON format. The syntax depends on the constraint type as follows:</p> <dl> <dt>LAUNCH</dt> <dd> <p>You are required to specify either the <code>RoleArn</code> or the <code>LocalRoleName</code> but can\'t use both.</p> <p>Specify the <code>RoleArn</code> property as follows:</p> <p> <code>{"RoleArn" : "arn:aws:iam::123456789012:role/LaunchRole"}</code> </p> <p>Specify the <code>LocalRoleName</code> property as follows:</p> <p> <code>{"LocalRoleName": "SCBasicLaunchRole"}</code> </p> <p>If you specify the <code>LocalRoleName</code> property, when an account uses the launch constraint, the IAM role with that name in the account will be used. This allows launch-role constraints to be account-agnostic so the administrator can create fewer resources per shared account.</p> <note> <p>The given role name must exist in the account used to create the launch constraint and the account of the user who launches a product with this launch constraint.</p> </note> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>LAUNCH</code> constraint on a product and portfolio.</p> </dd> <dt>NOTIFICATION</dt> <dd> <p>Specify the <code>NotificationArns</code> property as follows:</p> <p> <code>{"NotificationArns" : ["arn:aws:sns:us-east-1:123456789012:Topic"]}</code> </p> </dd> <dt>RESOURCE_UPDATE</dt> <dd> <p>Specify the <code>TagUpdatesOnProvisionedProduct</code> property as follows:</p> <p> <code>{"Version":"2.0","Properties":{"TagUpdateOnProvisionedProduct":"String"}}</code> </p> <p>The <code>TagUpdatesOnProvisionedProduct</code> property accepts a string value of <code>ALLOWED</code> or <code>NOT_ALLOWED</code>.</p> </dd> <dt>STACKSET</dt> <dd> <p>Specify the <code>Parameters</code> property as follows:</p> <p> <code>{"Version": "String", "Properties": {"AccountList": [ "String" ], "RegionList": [ "String" ], "AdminRole": "String", "ExecutionRole": "String"}}</code> </p> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>STACKSET</code> constraint on a product and portfolio.</p> <p>Products with a <code>STACKSET</code> constraint will launch an CloudFormation stack set.</p> </dd> <dt>TEMPLATE</dt> <dd> <p>Specify the <code>Rules</code> property. For more information, see <a href="http://docs.aws.amazon.com/servicecatalog/latest/adminguide/reference-template_constraint_rules.html">Template Constraint Rules</a>.</p> </dd> </dl>',
    ),
  ),
})

export type UpdateConstraintInputSchema = typeof UpdateConstraintInputSchema.infer

export const UpdatePortfolioOutputSchema = type({
  'PortfolioDetail?': type(PortfolioDetailSchema).and(
    type('unknown').describe('Information about the portfolio.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('Information about the tags associated with the portfolio.'),
  ),
})

export type UpdatePortfolioOutputSchema = typeof UpdatePortfolioOutputSchema.infer

export const TagKeysSchema = type(TagKeySchema).array()

export type TagKeysSchema = typeof TagKeysSchema.infer

export const UpdatePortfolioInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  Id: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
  'DisplayName?': type(PortfolioDisplayNameSchema).and(
    type('unknown').describe('The name to use for display purposes.'),
  ),
  'Description?': type(PortfolioDescriptionSchema).and(
    type('unknown').describe('The updated description of the portfolio.'),
  ),
  'ProviderName?': type(ProviderNameSchema).and(
    type('unknown').describe('The updated name of the portfolio provider.'),
  ),
  'AddTags?': type(AddTagsSchema).and(type('unknown').describe('The tags to add.')),
  'RemoveTags?': type(TagKeysSchema).and(type('unknown').describe('The tags to remove.')),
})

export type UpdatePortfolioInputSchema = typeof UpdatePortfolioInputSchema.infer

export const UpdatePortfolioShareOutputSchema = type({
  'PortfolioShareToken?': type(IdSchema).and(
    type('unknown').describe(
      'The token that tracks the status of the <code>UpdatePortfolioShare</code> operation for external account to account or organizational type sharing.',
    ),
  ),
  'Status?': type(ShareStatusSchema).and(
    type('unknown').describe(
      'The status of <code>UpdatePortfolioShare</code> operation. You can also obtain the operation status using <code>DescribePortfolioShareStatus</code> API. ',
    ),
  ),
})

export type UpdatePortfolioShareOutputSchema = typeof UpdatePortfolioShareOutputSchema.infer

export const NullableBooleanSchema = type('boolean')

export type NullableBooleanSchema = typeof NullableBooleanSchema.infer

export const UpdatePortfolioShareInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  PortfolioId: type(IdSchema).and(
    type('unknown').describe(
      'The unique identifier of the portfolio for which the share will be updated.',
    ),
  ),
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account Id of the recipient account. This field is required when updating an external account to account type share.',
    ),
  ),
  'OrganizationNode?': OrganizationNodeSchema,
  'ShareTagOptions?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Enables or disables <code>TagOptions</code> sharing for the portfolio share. If this field is not provided, the current state of TagOptions sharing on the portfolio share will not be modified.',
    ),
  ),
  'SharePrincipals?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'A flag to enables or disables <code>Principals</code> sharing in the portfolio. If this field is not provided, the current state of the <code>Principals</code> sharing on the portfolio share will not be modified. ',
    ),
  ),
})

export type UpdatePortfolioShareInputSchema = typeof UpdatePortfolioShareInputSchema.infer

export const UpdateProductOutputSchema = type({
  'ProductViewDetail?': type(ProductViewDetailSchema).and(
    type('unknown').describe('Information about the product view.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('Information about the tags associated with the product.'),
  ),
})

export type UpdateProductOutputSchema = typeof UpdateProductOutputSchema.infer

export const UpdateProductInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  Id: type(IdSchema).and(type('unknown').describe('The product identifier.')),
  'Name?': type(ProductViewNameSchema).and(type('unknown').describe('The updated product name.')),
  'Owner?': type(ProductViewOwnerSchema).and(
    type('unknown').describe('The updated owner of the product.'),
  ),
  'Description?': type(ProductViewShortDescriptionSchema).and(
    type('unknown').describe('The updated description of the product.'),
  ),
  'Distributor?': type(ProductViewOwnerSchema).and(
    type('unknown').describe('The updated distributor of the product.'),
  ),
  'SupportDescription?': type(SupportDescriptionSchema).and(
    type('unknown').describe('The updated support description for the product.'),
  ),
  'SupportEmail?': type(SupportEmailSchema).and(
    type('unknown').describe('The updated support email for the product.'),
  ),
  'SupportUrl?': type(SupportUrlSchema).and(
    type('unknown').describe('The updated support URL for the product.'),
  ),
  'AddTags?': type(AddTagsSchema).and(type('unknown').describe('The tags to add to the product.')),
  'RemoveTags?': type(TagKeysSchema).and(
    type('unknown').describe('The tags to remove from the product.'),
  ),
  'SourceConnection?': type(SourceConnectionSchema).and(
    type('unknown').describe(
      "<p>Specifies connection details for the updated product and syncs the product to the connection source artifact. This automatically manages the product's artifacts based on changes to the source. The <code>SourceConnection</code> parameter consists of the following sub-fields.</p> <ul> <li> <p> <code>Type</code> </p> </li> <li> <p> <code>ConnectionParamters</code> </p> </li> </ul>",
    ),
  ),
})

export type UpdateProductInputSchema = typeof UpdateProductInputSchema.infer

export const UpdateProvisionedProductOutputSchema = type({
  'RecordDetail?': type(RecordDetailSchema).and(
    type('unknown').describe('Information about the result of the request.'),
  ),
})

export type UpdateProvisionedProductOutputSchema = typeof UpdateProvisionedProductOutputSchema.infer

export const StackSetOperationTypeSchema = type("'CREATE' | 'UPDATE' | 'DELETE'")

export type StackSetOperationTypeSchema = typeof StackSetOperationTypeSchema.infer

export const UpdateProvisioningPreferencesSchema = type({
  'StackSetAccounts?': type(StackSetAccountsSchema).and(
    type('unknown').describe(
      '<p>One or more Amazon Web Services accounts that will have access to the provisioned product.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The Amazon Web Services accounts specified should be within the list of accounts in the <code>STACKSET</code> constraint. To get the list of accounts in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all accounts from the <code>STACKSET</code> constraint.</p>',
    ),
  ),
  'StackSetRegions?': type(StackSetRegionsSchema).and(
    type('unknown').describe(
      '<p>One or more Amazon Web Services Regions where the provisioned product will be available.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The specified Regions should be within the list of Regions from the <code>STACKSET</code> constraint. To get the list of Regions in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all Regions from the <code>STACKSET</code> constraint.</p>',
    ),
  ),
  'StackSetFailureToleranceCount?': type(StackSetFailureToleranceCountSchema).and(
    type('unknown').describe(
      "<p>The number of accounts, per Region, for which this operation can fail before Service Catalog stops the operation in that Region. If the operation is stopped in a Region, Service Catalog doesn't attempt the operation in any subsequent Regions.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetFailureToleranceCount</code> or <code>StackSetFailureTolerancePercentage</code>, but not both.</p> <p>The default value is <code>0</code> if no value is specified.</p>",
    ),
  ),
  'StackSetFailureTolerancePercentage?': type(StackSetFailureTolerancePercentageSchema).and(
    type('unknown').describe(
      "<p>The percentage of accounts, per Region, for which this stack operation can fail before Service Catalog stops the operation in that Region. If the operation is stopped in a Region, Service Catalog doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, Service Catalog rounds down to the next whole number.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetFailureToleranceCount</code> or <code>StackSetFailureTolerancePercentage</code>, but not both.</p>",
    ),
  ),
  'StackSetMaxConcurrencyCount?': type(StackSetMaxConcurrencyCountSchema).and(
    type('unknown').describe(
      '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>StackSetFailureToleranceCount</code>. <code>StackSetMaxConcurrentCount</code> is at most one more than the <code>StackSetFailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the maximum for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetMaxConcurrentCount</code> or <code>StackSetMaxConcurrentPercentage</code>, but not both.</p>',
    ),
  ),
  'StackSetMaxConcurrencyPercentage?': type(StackSetMaxConcurrencyPercentageSchema).and(
    type('unknown').describe(
      '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, Service Catalog rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, Service Catalog sets the number as <code>1</code> instead.</p> <p>Note that this setting lets you specify the maximum for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetMaxConcurrentCount</code> or <code>StackSetMaxConcurrentPercentage</code>, but not both.</p>',
    ),
  ),
  'StackSetOperationType?': type(StackSetOperationTypeSchema).and(
    type('unknown').describe(
      '<p>Determines what action Service Catalog performs to a stack set or a stack instance represented by the provisioned product. The default value is <code>UPDATE</code> if nothing is specified.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <dl> <dt>CREATE</dt> <dd> <p>Creates a new stack instance in the stack set represented by the provisioned product. In this case, only new stack instances are created based on accounts and Regions; if new ProductId or ProvisioningArtifactID are passed, they will be ignored.</p> </dd> <dt>UPDATE</dt> <dd> <p>Updates the stack set represented by the provisioned product and also its stack instances.</p> </dd> <dt>DELETE</dt> <dd> <p>Deletes a stack instance in the stack set represented by the provisioned product.</p> </dd> </dl>',
    ),
  ),
}).describe(
  'The user-defined preferences that will be applied when updating a provisioned product. Not all preferences are applicable to all provisioned product types.',
)

export type UpdateProvisioningPreferencesSchema = typeof UpdateProvisioningPreferencesSchema.infer

export const UpdateProvisionedProductInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'ProvisionedProductName?': type(ProvisionedProductNameOrArnSchema).and(
    type('unknown').describe(
      'The name of the provisioned product. You cannot specify both <code>ProvisionedProductName</code> and <code>ProvisionedProductId</code>.',
    ),
  ),
  'ProvisionedProductId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the provisioned product. You must provide the name or ID, but not both.',
    ),
  ),
  'ProductId?': type(IdSchema).and(
    type('unknown').describe(
      'The identifier of the product. You must provide the name or ID, but not both.',
    ),
  ),
  'ProductName?': type(ProductViewNameSchema).and(
    type('unknown').describe(
      'The name of the product. You must provide the name or ID, but not both.',
    ),
  ),
  'ProvisioningArtifactId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioning artifact.'),
  ),
  'ProvisioningArtifactName?': type(ProvisioningArtifactNameSchema).and(
    type('unknown').describe(
      'The name of the provisioning artifact. You must provide the name or ID, but not both.',
    ),
  ),
  'PathId?': type(IdSchema).and(
    type('unknown').describe(
      'The path identifier. This value is optional if the product has a default path, and required if the product has more than one path. You must provide the name or ID, but not both.',
    ),
  ),
  'PathName?': type(PortfolioDisplayNameSchema).and(
    type('unknown').describe(
      'The name of the path. You must provide the name or ID, but not both.',
    ),
  ),
  'ProvisioningParameters?': type(UpdateProvisioningParametersSchema).and(
    type('unknown').describe('The new parameters.'),
  ),
  'ProvisioningPreferences?': type(UpdateProvisioningPreferencesSchema).and(
    type('unknown').describe(
      'An object that contains information about the provisioning preferences for a stack set.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'One or more tags. Requires the product to have <code>RESOURCE_UPDATE</code> constraint with <code>TagUpdatesOnProvisionedProduct</code> set to <code>ALLOWED</code> to allow tag updates.',
    ),
  ),
  UpdateToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'The idempotency token that uniquely identifies the provisioning update request.',
    ),
  ),
})

export type UpdateProvisionedProductInputSchema = typeof UpdateProvisionedProductInputSchema.infer

export const PropertyValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PropertyValueSchema = typeof PropertyValueSchema.infer

export const ProvisionedProductPropertiesSchema = type({ '[string]': PropertyValueSchema })

export type ProvisionedProductPropertiesSchema = typeof ProvisionedProductPropertiesSchema.infer

export const UpdateProvisionedProductPropertiesOutputSchema = type({
  'ProvisionedProductId?': type(IdSchema).and(
    type('unknown').describe('The provisioned product identifier.'),
  ),
  'ProvisionedProductProperties?': type(ProvisionedProductPropertiesSchema).and(
    type('unknown').describe('A map that contains the properties updated.'),
  ),
  'RecordId?': type(IdSchema).and(type('unknown').describe('The identifier of the record.')),
  'Status?': type(RecordStatusSchema).and(type('unknown').describe('The status of the request.')),
})

export type UpdateProvisionedProductPropertiesOutputSchema =
  typeof UpdateProvisionedProductPropertiesOutputSchema.infer

export const UpdateProvisionedProductPropertiesInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  ProvisionedProductId: type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioned product.'),
  ),
  ProvisionedProductProperties: type(ProvisionedProductPropertiesSchema).and(
    type('unknown').describe(
      "<p>A map that contains the provisioned product properties to be updated.</p> <p>The <code>LAUNCH_ROLE</code> key accepts role ARNs. This key allows an administrator to call <code>UpdateProvisionedProductProperties</code> to update the launch role that is associated with a provisioned product. This role is used when an end user calls a provisioning operation such as <code>UpdateProvisionedProduct</code>, <code>TerminateProvisionedProduct</code>, or <code>ExecuteProvisionedProductServiceAction</code>. Only a role ARN is valid. A user ARN is invalid. </p> <p>The <code>OWNER</code> key accepts user ARNs, IAM role ARNs, and STS assumed-role ARNs. The owner is the user that has permission to see, update, terminate, and execute service actions in the provisioned product.</p> <p>The administrator can change the owner of a provisioned product to another IAM or STS entity within the same account. Both end user owners and administrators can see ownership history of the provisioned product using the <code>ListRecordHistory</code> API. The new owner can describe all past records for the provisioned product using the <code>DescribeRecord</code> API. The previous owner can no longer use <code>DescribeRecord</code>, but can still see the product's history from when he was an owner using <code>ListRecordHistory</code>.</p> <p>If a provisioned product ownership is assigned to an end user, they can see and perform any action through the API or Service Catalog console such as update, terminate, and execute service actions. If an end user provisions a product and the owner is updated to someone else, they will no longer be able to see or perform any actions through API or the Service Catalog console on that provisioned product.</p>",
    ),
  ),
  IdempotencyToken: type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'The idempotency token that uniquely identifies the provisioning product update request.',
    ),
  ),
})

export type UpdateProvisionedProductPropertiesInputSchema =
  typeof UpdateProvisionedProductPropertiesInputSchema.infer

export const UpdateProvisioningArtifactOutputSchema = type({
  'ProvisioningArtifactDetail?': type(ProvisioningArtifactDetailSchema).and(
    type('unknown').describe('Information about the provisioning artifact.'),
  ),
  'Info?': type(ProvisioningArtifactInfoSchema).and(
    type('unknown').describe(
      'The URL of the CloudFormation template in Amazon S3 or GitHub in JSON format.',
    ),
  ),
  'Status?': type(StatusSchema).and(type('unknown').describe('The status of the current request.')),
})

export type UpdateProvisioningArtifactOutputSchema =
  typeof UpdateProvisioningArtifactOutputSchema.infer

export const UpdateProvisioningArtifactInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  ProductId: type(IdSchema).and(type('unknown').describe('The product identifier.')),
  ProvisioningArtifactId: type(IdSchema).and(
    type('unknown').describe('The identifier of the provisioning artifact.'),
  ),
  'Name?': type(ProvisioningArtifactNameSchema).and(
    type('unknown').describe('The updated name of the provisioning artifact.'),
  ),
  'Description?': type(ProvisioningArtifactDescriptionSchema).and(
    type('unknown').describe('The updated description of the provisioning artifact.'),
  ),
  'Active?': type(ProvisioningArtifactActiveSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the product version is active.</p> <p>Inactive provisioning artifacts are invisible to end users. End users cannot launch or update a provisioned product from an inactive provisioning artifact.</p>',
    ),
  ),
  'Guidance?': type(ProvisioningArtifactGuidanceSchema).and(
    type('unknown').describe(
      '<p>Information set by the administrator to provide guidance to end users about which provisioning artifacts to use.</p> <p>The <code>DEFAULT</code> value indicates that the product version is active.</p> <p>The administrator can set the guidance to <code>DEPRECATED</code> to inform users that the product version is deprecated. Users are able to make updates to a provisioned product of a deprecated version but cannot launch new provisioned products using a deprecated version.</p>',
    ),
  ),
})

export type UpdateProvisioningArtifactInputSchema =
  typeof UpdateProvisioningArtifactInputSchema.infer

export const UpdateServiceActionOutputSchema = type({
  'ServiceActionDetail?': type(ServiceActionDetailSchema).and(
    type('unknown').describe('Detailed information about the self-service action.'),
  ),
})

export type UpdateServiceActionOutputSchema = typeof UpdateServiceActionOutputSchema.infer

export const UpdateServiceActionInputSchema = type({
  Id: type(IdSchema).and(type('unknown').describe('The self-service action identifier.')),
  'Name?': type(ServiceActionNameSchema).and(
    type('unknown').describe('The self-service action name.'),
  ),
  'Definition?': type(ServiceActionDefinitionMapSchema).and(
    type('unknown').describe('A map that defines the self-service action.'),
  ),
  'Description?': type(ServiceActionDescriptionSchema).and(
    type('unknown').describe('The self-service action description.'),
  ),
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
})

export type UpdateServiceActionInputSchema = typeof UpdateServiceActionInputSchema.infer

export const UpdateTagOptionOutputSchema = type({
  'TagOptionDetail?': type(TagOptionDetailSchema).and(
    type('unknown').describe('Information about the TagOption.'),
  ),
})

export type UpdateTagOptionOutputSchema = typeof UpdateTagOptionOutputSchema.infer

export const UpdateTagOptionInputSchema = type({
  Id: type(TagOptionIdSchema).and(type('unknown').describe('The TagOption identifier.')),
  'Value?': type(TagOptionValueSchema).and(type('unknown').describe('The updated value.')),
  'Active?': type(TagOptionActiveSchema).and(type('unknown').describe('The updated active state.')),
})

export type UpdateTagOptionInputSchema = typeof UpdateTagOptionInputSchema.infer

export const ProductViewAggregationTypeSchema = type('string')

export type ProductViewAggregationTypeSchema = typeof ProductViewAggregationTypeSchema.infer

export const ProductViewFilterBySchema = type(
  "'FullTextSearch' | 'Owner' | 'ProductType' | 'SourceProductId'",
)

export type ProductViewFilterBySchema = typeof ProductViewFilterBySchema.infer

export const PropertyKeySchema = type("'OWNER' | 'LAUNCH_ROLE'")

export type PropertyKeySchema = typeof PropertyKeySchema.infer

export const ProvisionedProductViewFilterBySchema = type("'SearchQuery'")

export type ProvisionedProductViewFilterBySchema = typeof ProvisionedProductViewFilterBySchema.infer

export const ProvisioningArtifactInfoKeySchema = type('string')

export type ProvisioningArtifactInfoKeySchema = typeof ProvisioningArtifactInfoKeySchema.infer

export const ProvisioningArtifactPropertyNameSchema = type("'Id'")

export type ProvisioningArtifactPropertyNameSchema =
  typeof ProvisioningArtifactPropertyNameSchema.infer

export const ServiceActionDefinitionKeySchema = type(
  "'Name' | 'Version' | 'AssumeRole' | 'Parameters'",
)

export type ServiceActionDefinitionKeySchema = typeof ServiceActionDefinitionKeySchema.infer
