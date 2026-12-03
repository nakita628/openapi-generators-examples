import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AcceptPortfolioShareOutputSchema = type({}).configure({
  ref: 'AcceptPortfolioShareOutput',
})

export type AcceptPortfolioShareOutput = typeof AcceptPortfolioShareOutputSchema.infer

export const AcceptLanguageSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'AcceptLanguage' })

export type AcceptLanguage = typeof AcceptLanguageSchema.infer

export const IdSchema = type('string')
  .and(/^[a-zA-Z0-9_\-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'Id' })

export type Id = typeof IdSchema.infer

export const PortfolioShareTypeSchema = type(
  "'IMPORTED' | 'AWS_SERVICECATALOG' | 'AWS_ORGANIZATIONS'",
).configure({ ref: 'PortfolioShareType' })

export type PortfolioShareType = typeof PortfolioShareTypeSchema.infer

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
}).configure({ ref: 'AcceptPortfolioShareInput' })

export type AcceptPortfolioShareInput = typeof AcceptPortfolioShareInputSchema.infer

export const InvalidParametersExceptionSchema = type('unknown').configure({
  ref: 'InvalidParametersException',
})

export type InvalidParametersException = typeof InvalidParametersExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown').configure({
  ref: 'LimitExceededException',
})

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const AssociateBudgetWithResourceOutputSchema = type({}).configure({
  ref: 'AssociateBudgetWithResourceOutput',
})

export type AssociateBudgetWithResourceOutput = typeof AssociateBudgetWithResourceOutputSchema.infer

export const BudgetNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'BudgetName' })

export type BudgetName = typeof BudgetNameSchema.infer

export const AssociateBudgetWithResourceInputSchema = type({
  BudgetName: type(BudgetNameSchema).and(
    type('unknown').describe('The name of the budget you want to associate.'),
  ),
  ResourceId: type(IdSchema).and(
    type('unknown').describe(' The resource identifier. Either a portfolio-id or a product-id.'),
  ),
}).configure({ ref: 'AssociateBudgetWithResourceInput' })

export type AssociateBudgetWithResourceInput = typeof AssociateBudgetWithResourceInputSchema.infer

export const DuplicateResourceExceptionSchema = type('unknown').configure({
  ref: 'DuplicateResourceException',
})

export type DuplicateResourceException = typeof DuplicateResourceExceptionSchema.infer

export const AssociatePrincipalWithPortfolioOutputSchema = type({}).configure({
  ref: 'AssociatePrincipalWithPortfolioOutput',
})

export type AssociatePrincipalWithPortfolioOutput =
  typeof AssociatePrincipalWithPortfolioOutputSchema.infer

export const PrincipalARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'PrincipalARN' })

export type PrincipalARN = typeof PrincipalARNSchema.infer

export const PrincipalTypeSchema = type("'IAM' | 'IAM_PATTERN'").configure({ ref: 'PrincipalType' })

export type PrincipalType = typeof PrincipalTypeSchema.infer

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
}).configure({ ref: 'AssociatePrincipalWithPortfolioInput' })

export type AssociatePrincipalWithPortfolioInput =
  typeof AssociatePrincipalWithPortfolioInputSchema.infer

export const AssociateProductWithPortfolioOutputSchema = type({}).configure({
  ref: 'AssociateProductWithPortfolioOutput',
})

export type AssociateProductWithPortfolioOutput =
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
}).configure({ ref: 'AssociateProductWithPortfolioInput' })

export type AssociateProductWithPortfolioInput =
  typeof AssociateProductWithPortfolioInputSchema.infer

export const AssociateServiceActionWithProvisioningArtifactOutputSchema = type({}).configure({
  ref: 'AssociateServiceActionWithProvisioningArtifactOutput',
})

export type AssociateServiceActionWithProvisioningArtifactOutput =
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
}).configure({ ref: 'AssociateServiceActionWithProvisioningArtifactInput' })

export type AssociateServiceActionWithProvisioningArtifactInput =
  typeof AssociateServiceActionWithProvisioningArtifactInputSchema.infer

export const AssociateTagOptionWithResourceOutputSchema = type({}).configure({
  ref: 'AssociateTagOptionWithResourceOutput',
})

export type AssociateTagOptionWithResourceOutput =
  typeof AssociateTagOptionWithResourceOutputSchema.infer

export const ResourceIdSchema = type('string').configure({ ref: 'ResourceId' })

export type ResourceId = typeof ResourceIdSchema.infer

export const TagOptionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'TagOptionId' })

export type TagOptionId = typeof TagOptionIdSchema.infer

export const AssociateTagOptionWithResourceInputSchema = type({
  ResourceId: type(ResourceIdSchema).and(type('unknown').describe('The resource identifier.')),
  TagOptionId: type(TagOptionIdSchema).and(type('unknown').describe('The TagOption identifier.')),
}).configure({ ref: 'AssociateTagOptionWithResourceInput' })

export type AssociateTagOptionWithResourceInput =
  typeof AssociateTagOptionWithResourceInputSchema.infer

export const TagOptionNotMigratedExceptionSchema = type('unknown').configure({
  ref: 'TagOptionNotMigratedException',
})

export type TagOptionNotMigratedException = typeof TagOptionNotMigratedExceptionSchema.infer

export const InvalidStateExceptionSchema = type('unknown').configure({
  ref: 'InvalidStateException',
})

export type InvalidStateException = typeof InvalidStateExceptionSchema.infer

export const ServiceActionAssociationErrorCodeSchema = type(
  "'DUPLICATE_RESOURCE' | 'INTERNAL_FAILURE' | 'LIMIT_EXCEEDED' | 'RESOURCE_NOT_FOUND' | 'THROTTLING' | 'INVALID_PARAMETER'",
).configure({ ref: 'ServiceActionAssociationErrorCode' })

export type ServiceActionAssociationErrorCode = typeof ServiceActionAssociationErrorCodeSchema.infer

export const ServiceActionAssociationErrorMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'ServiceActionAssociationErrorMessage' })

export type ServiceActionAssociationErrorMessage =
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
})
  .describe(
    'An object containing information about the error, along with identifying information about the self-service action and its associations.',
  )
  .configure({ ref: 'FailedServiceActionAssociation' })

export type FailedServiceActionAssociation = typeof FailedServiceActionAssociationSchema.infer

export const FailedServiceActionAssociationsSchema = type(
  type(FailedServiceActionAssociationSchema).array(),
)
  .and(type('unknown[] <= 50'))
  .configure({ ref: 'FailedServiceActionAssociations' })

export type FailedServiceActionAssociations = typeof FailedServiceActionAssociationsSchema.infer

export const BatchAssociateServiceActionWithProvisioningArtifactOutputSchema = type({
  'FailedServiceActionAssociations?': type(FailedServiceActionAssociationsSchema).and(
    type('unknown').describe(
      'An object that contains a list of errors, along with information to help you identify the self-service action.',
    ),
  ),
}).configure({ ref: 'BatchAssociateServiceActionWithProvisioningArtifactOutput' })

export type BatchAssociateServiceActionWithProvisioningArtifactOutput =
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
})
  .describe(
    'A self-service action association consisting of the Action ID, the Product ID, and the Provisioning Artifact ID.',
  )
  .configure({ ref: 'ServiceActionAssociation' })

export type ServiceActionAssociation = typeof ServiceActionAssociationSchema.infer

export const ServiceActionAssociationsSchema = type(type(ServiceActionAssociationSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'ServiceActionAssociations' })

export type ServiceActionAssociations = typeof ServiceActionAssociationsSchema.infer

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
}).configure({ ref: 'BatchAssociateServiceActionWithProvisioningArtifactInput' })

export type BatchAssociateServiceActionWithProvisioningArtifactInput =
  typeof BatchAssociateServiceActionWithProvisioningArtifactInputSchema.infer

export const BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema = type({
  'FailedServiceActionAssociations?': type(FailedServiceActionAssociationsSchema).and(
    type('unknown').describe(
      'An object that contains a list of errors, along with information to help you identify the self-service action.',
    ),
  ),
}).configure({ ref: 'BatchDisassociateServiceActionFromProvisioningArtifactOutput' })

export type BatchDisassociateServiceActionFromProvisioningArtifactOutput =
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
}).configure({ ref: 'BatchDisassociateServiceActionFromProvisioningArtifactInput' })

export type BatchDisassociateServiceActionFromProvisioningArtifactInput =
  typeof BatchDisassociateServiceActionFromProvisioningArtifactInputSchema.infer

export const CopyProductOutputSchema = type({
  'CopyProductToken?': type(IdSchema).and(
    type('unknown').describe('The token to use to track the progress of the operation.'),
  ),
}).configure({ ref: 'CopyProductOutput' })

export type CopyProductOutput = typeof CopyProductOutputSchema.infer

export const ProductArnSchema = type('string')
  .and(/arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
  .configure({ ref: 'ProductArn' })

export type ProductArn = typeof ProductArnSchema.infer

export const ProductViewNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 8191 || ctx.mustBe('at most 8191 characters'))
  .configure({ ref: 'ProductViewName' })

export type ProductViewName = typeof ProductViewNameSchema.infer

export const ProvisioningArtifactPropertyValueSchema = type('string').configure({
  ref: 'ProvisioningArtifactPropertyValue',
})

export type ProvisioningArtifactPropertyValue = typeof ProvisioningArtifactPropertyValueSchema.infer

export const SourceProvisioningArtifactPropertiesMapSchema = type({
  '[string]': ProvisioningArtifactPropertyValueSchema,
}).configure({ ref: 'SourceProvisioningArtifactPropertiesMap' })

export type SourceProvisioningArtifactPropertiesMap =
  typeof SourceProvisioningArtifactPropertiesMapSchema.infer

export const SourceProvisioningArtifactPropertiesSchema = type(
  SourceProvisioningArtifactPropertiesMapSchema,
)
  .array()
  .configure({ ref: 'SourceProvisioningArtifactProperties' })

export type SourceProvisioningArtifactProperties =
  typeof SourceProvisioningArtifactPropertiesSchema.infer

export const CopyOptionSchema = type("'CopyTags'").configure({ ref: 'CopyOption' })

export type CopyOption = typeof CopyOptionSchema.infer

export const CopyOptionsSchema = type(CopyOptionSchema).array().configure({ ref: 'CopyOptions' })

export type CopyOptions = typeof CopyOptionsSchema.infer

export const IdempotencyTokenSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'IdempotencyToken' })

export type IdempotencyToken = typeof IdempotencyTokenSchema.infer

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
}).configure({ ref: 'CopyProductInput' })

export type CopyProductInput = typeof CopyProductInputSchema.infer

export const ConstraintTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'ConstraintType' })

export type ConstraintType = typeof ConstraintTypeSchema.infer

export const ConstraintDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
  .configure({ ref: 'ConstraintDescription' })

export type ConstraintDescription = typeof ConstraintDescriptionSchema.infer

export const AccountIdSchema = type('string')
  .and(/^[0-9]{12}$/)
  .configure({ ref: 'AccountId' })

export type AccountId = typeof AccountIdSchema.infer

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
})
  .describe('Information about a constraint.')
  .configure({ ref: 'ConstraintDetail' })

export type ConstraintDetail = typeof ConstraintDetailSchema.infer

export const ConstraintParametersSchema = type('string').configure({ ref: 'ConstraintParameters' })

export type ConstraintParameters = typeof ConstraintParametersSchema.infer

export const StatusSchema = type("'AVAILABLE' | 'CREATING' | 'FAILED'").configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const CreateConstraintOutputSchema = type({
  'ConstraintDetail?': type(ConstraintDetailSchema).and(
    type('unknown').describe('Information about the constraint.'),
  ),
  'ConstraintParameters?': type(ConstraintParametersSchema).and(
    type('unknown').describe('The constraint parameters.'),
  ),
  'Status?': type(StatusSchema).and(type('unknown').describe('The status of the current request.')),
}).configure({ ref: 'CreateConstraintOutput' })

export type CreateConstraintOutput = typeof CreateConstraintOutputSchema.infer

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
}).configure({ ref: 'CreateConstraintInput' })

export type CreateConstraintInput = typeof CreateConstraintInputSchema.infer

export const ResourceARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
  .configure({ ref: 'ResourceARN' })

export type ResourceARN = typeof ResourceARNSchema.infer

export const PortfolioDisplayNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'PortfolioDisplayName' })

export type PortfolioDisplayName = typeof PortfolioDisplayNameSchema.infer

export const PortfolioDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
  .configure({ ref: 'PortfolioDescription' })

export type PortfolioDescription = typeof PortfolioDescriptionSchema.infer

export const CreationTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'CreationTime' })

export type CreationTime = typeof CreationTimeSchema.infer

export const ProviderNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'ProviderName' })

export type ProviderName = typeof ProviderNameSchema.infer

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
})
  .describe('Information about a portfolio.')
  .configure({ ref: 'PortfolioDetail' })

export type PortfolioDetail = typeof PortfolioDetailSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The tag key.')),
  Value: type(TagValueSchema).and(type('unknown').describe('The value for this key.')),
})
  .describe(
    'Information about a tag. A tag is a key-value pair. Tags are propagated to the resources created when provisioning a product.',
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagsSchema = type(type(TagSchema).array())
  .and(type('unknown[] <= 50'))
  .configure({ ref: 'Tags' })

export type Tags = typeof TagsSchema.infer

export const CreatePortfolioOutputSchema = type({
  'PortfolioDetail?': type(PortfolioDetailSchema).and(
    type('unknown').describe('Information about the portfolio.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('Information about the tags associated with the portfolio.'),
  ),
}).configure({ ref: 'CreatePortfolioOutput' })

export type CreatePortfolioOutput = typeof CreatePortfolioOutputSchema.infer

export const AddTagsSchema = type(type(TagSchema).array())
  .and(type('unknown[] <= 20'))
  .configure({ ref: 'AddTags' })

export type AddTags = typeof AddTagsSchema.infer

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
}).configure({ ref: 'CreatePortfolioInput' })

export type CreatePortfolioInput = typeof CreatePortfolioInputSchema.infer

export const CreatePortfolioShareOutputSchema = type({
  'PortfolioShareToken?': type(IdSchema).and(
    type('unknown').describe(
      'The portfolio shares a unique identifier that only returns if the portfolio is shared to an organization node.',
    ),
  ),
}).configure({ ref: 'CreatePortfolioShareOutput' })

export type CreatePortfolioShareOutput = typeof CreatePortfolioShareOutputSchema.infer

export const OrganizationNodeTypeSchema = type(
  "'ORGANIZATION' | 'ORGANIZATIONAL_UNIT' | 'ACCOUNT'",
).configure({ ref: 'OrganizationNodeType' })

export type OrganizationNodeType = typeof OrganizationNodeTypeSchema.infer

export const OrganizationNodeValueSchema = type('string')
  .and(
    /(^[0-9]{12}$)|(^arn:aws:organizations::\d{12}:organization\/o-[a-z0-9]{10,32})|(^o-[a-z0-9]{10,32}$)|(^arn:aws:organizations::\d{12}:ou\/o-[a-z0-9]{10,32}\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}$)|(^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$)/,
  )
  .configure({ ref: 'OrganizationNodeValue' })

export type OrganizationNodeValue = typeof OrganizationNodeValueSchema.infer

export const OrganizationNodeSchema = type({
  'Type?': type(OrganizationNodeTypeSchema).and(
    type('unknown').describe('The organization node type.'),
  ),
  'Value?': type(OrganizationNodeValueSchema).and(
    type('unknown').describe('The identifier of the organization node.'),
  ),
})
  .describe('Information about the organization node.')
  .configure({ ref: 'OrganizationNode' })

export type OrganizationNode = typeof OrganizationNodeSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'Boolean' })

export type Boolean = typeof BooleanSchema.infer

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
}).configure({ ref: 'CreatePortfolioShareInput' })

export type CreatePortfolioShareInput = typeof CreatePortfolioShareInputSchema.infer

export const OperationNotSupportedExceptionSchema = type('unknown').configure({
  ref: 'OperationNotSupportedException',
})

export type OperationNotSupportedException = typeof OperationNotSupportedExceptionSchema.infer

export const ProductViewOwnerSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 8191 || ctx.mustBe('at most 8191 characters'))
  .configure({ ref: 'ProductViewOwner' })

export type ProductViewOwner = typeof ProductViewOwnerSchema.infer

export const ProductViewShortDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 8191 || ctx.mustBe('at most 8191 characters'))
  .configure({ ref: 'ProductViewShortDescription' })

export type ProductViewShortDescription = typeof ProductViewShortDescriptionSchema.infer

export const ProductTypeSchema = type(
  "'CLOUD_FORMATION_TEMPLATE' | 'MARKETPLACE' | 'TERRAFORM_OPEN_SOURCE'",
).configure({ ref: 'ProductType' })

export type ProductType = typeof ProductTypeSchema.infer

export const ProductViewDistributorSchema = type('string').configure({
  ref: 'ProductViewDistributor',
})

export type ProductViewDistributor = typeof ProductViewDistributorSchema.infer

export const HasDefaultPathSchema = type('boolean').configure({ ref: 'HasDefaultPath' })

export type HasDefaultPath = typeof HasDefaultPathSchema.infer

export const SupportEmailSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
  .configure({ ref: 'SupportEmail' })

export type SupportEmail = typeof SupportEmailSchema.infer

export const SupportDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 8191 || ctx.mustBe('at most 8191 characters'))
  .configure({ ref: 'SupportDescription' })

export type SupportDescription = typeof SupportDescriptionSchema.infer

export const SupportUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
  .configure({ ref: 'SupportUrl' })

export type SupportUrl = typeof SupportUrlSchema.infer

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
})
  .describe('Summary information about a product view.')
  .configure({ ref: 'ProductViewSummary' })

export type ProductViewSummary = typeof ProductViewSummarySchema.infer

export const CreatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'CreatedTime' })

export type CreatedTime = typeof CreatedTimeSchema.infer

export const SourceTypeSchema = type("'CODESTAR'").configure({ ref: 'SourceType' })

export type SourceType = typeof SourceTypeSchema.infer

export const CodeStarConnectionArnSchema = type('string')
  .and(
    /arn:[a-z0-9][-.a-z0-9]{0,62}:codestar-connections:([a-z0-9][-.a-z0-9]{0,62})?:([a-z0-9][-.a-z0-9]{0,62})?:[^\/].{0,1023}$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
  .configure({ ref: 'CodeStarConnectionArn' })

export type CodeStarConnectionArn = typeof CodeStarConnectionArnSchema.infer

export const RepositorySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'Repository' })

export type Repository = typeof RepositorySchema.infer

export const RepositoryBranchSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
  .configure({ ref: 'RepositoryBranch' })

export type RepositoryBranch = typeof RepositoryBranchSchema.infer

export const RepositoryArtifactPathSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'RepositoryArtifactPath' })

export type RepositoryArtifactPath = typeof RepositoryArtifactPathSchema.infer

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
})
  .describe('The subtype containing details about the Codestar connection <code>Type</code>. ')
  .configure({ ref: 'CodeStarParameters' })

export type CodeStarParameters = typeof CodeStarParametersSchema.infer

export const SourceConnectionParametersSchema = type({
  'CodeStar?': type(CodeStarParametersSchema).and(
    type('unknown').describe('Provides <code>ConnectionType</code> details.'),
  ),
})
  .describe('Provides connection details.')
  .configure({ ref: 'SourceConnectionParameters' })

export type SourceConnectionParameters = typeof SourceConnectionParametersSchema.infer

export const LastSyncTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'LastSyncTime' })

export type LastSyncTime = typeof LastSyncTimeSchema.infer

export const LastSyncStatusSchema = type("'SUCCEEDED' | 'FAILED'").configure({
  ref: 'LastSyncStatus',
})

export type LastSyncStatus = typeof LastSyncStatusSchema.infer

export const LastSyncStatusMessageSchema = type('string').configure({
  ref: 'LastSyncStatusMessage',
})

export type LastSyncStatusMessage = typeof LastSyncStatusMessageSchema.infer

export const LastSuccessfulSyncTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'LastSuccessfulSyncTime' })

export type LastSuccessfulSyncTime = typeof LastSuccessfulSyncTimeSchema.infer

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
})
  .describe(
    "<p>Provides details about the product's connection sync and contains the following sub-fields. </p> <ul> <li> <p> <code>LastSyncTime</code> </p> </li> <li> <p> <code>LastSyncStatus</code> </p> </li> <li> <p> <code>LastSyncStatusMessage</code> </p> </li> <li> <p> <code>LastSuccessfulSyncTime</code> </p> </li> <li> <p> <code>LastSuccessfulSyncProvisioningArtifactID</code> </p> </li> </ul>",
  )
  .configure({ ref: 'LastSync' })

export type LastSync = typeof LastSyncSchema.infer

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
})
  .describe('Provides details about the configured <code>SourceConnection</code>. ')
  .configure({ ref: 'SourceConnectionDetail' })

export type SourceConnectionDetail = typeof SourceConnectionDetailSchema.infer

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
})
  .describe('Information about a product view.')
  .configure({ ref: 'ProductViewDetail' })

export type ProductViewDetail = typeof ProductViewDetailSchema.infer

export const ProvisioningArtifactNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))
  .configure({ ref: 'ProvisioningArtifactName' })

export type ProvisioningArtifactName = typeof ProvisioningArtifactNameSchema.infer

export const ProvisioningArtifactTypeSchema = type(
  "'CLOUD_FORMATION_TEMPLATE' | 'MARKETPLACE_AMI' | 'MARKETPLACE_CAR' | 'TERRAFORM_OPEN_SOURCE'",
).configure({ ref: 'ProvisioningArtifactType' })

export type ProvisioningArtifactType = typeof ProvisioningArtifactTypeSchema.infer

export const ProvisioningArtifactActiveSchema = type('boolean').configure({
  ref: 'ProvisioningArtifactActive',
})

export type ProvisioningArtifactActive = typeof ProvisioningArtifactActiveSchema.infer

export const ProvisioningArtifactGuidanceSchema = type("'DEFAULT' | 'DEPRECATED'").configure({
  ref: 'ProvisioningArtifactGuidance',
})

export type ProvisioningArtifactGuidance = typeof ProvisioningArtifactGuidanceSchema.infer

export const SourceRevisionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'SourceRevision' })

export type SourceRevision = typeof SourceRevisionSchema.infer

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
})
  .describe('Information about a provisioning artifact (also known as a version) for a product.')
  .configure({ ref: 'ProvisioningArtifactDetail' })

export type ProvisioningArtifactDetail = typeof ProvisioningArtifactDetailSchema.infer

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
}).configure({ ref: 'CreateProductOutput' })

export type CreateProductOutput = typeof CreateProductOutputSchema.infer

export const ProvisioningArtifactDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))
  .configure({ ref: 'ProvisioningArtifactDescription' })

export type ProvisioningArtifactDescription = typeof ProvisioningArtifactDescriptionSchema.infer

export const ProvisioningArtifactInfoValueSchema = type('string').configure({
  ref: 'ProvisioningArtifactInfoValue',
})

export type ProvisioningArtifactInfoValue = typeof ProvisioningArtifactInfoValueSchema.infer

export const ProvisioningArtifactInfoSchema = type({
  '[string]': ProvisioningArtifactInfoValueSchema,
}).configure({ ref: 'ProvisioningArtifactInfo' })

export type ProvisioningArtifactInfo = typeof ProvisioningArtifactInfoSchema.infer

export const DisableTemplateValidationSchema = type('boolean').configure({
  ref: 'DisableTemplateValidation',
})

export type DisableTemplateValidation = typeof DisableTemplateValidationSchema.infer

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
})
  .describe('Information about a provisioning artifact (also known as a version) for a product.')
  .configure({ ref: 'ProvisioningArtifactProperties' })

export type ProvisioningArtifactProperties = typeof ProvisioningArtifactPropertiesSchema.infer

export const SourceConnectionSchema = type({
  'Type?': type(SourceTypeSchema).and(
    type('unknown').describe('The only supported <code>SourceConnection</code> type is Codestar. '),
  ),
  ConnectionParameters: type(SourceConnectionParametersSchema).and(
    type('unknown').describe('The connection details based on the connection <code>Type</code>. '),
  ),
})
  .describe(
    'A top level <code>ProductViewDetail</code> response containing details about the product’s connection. Service Catalog returns this field for the <code>CreateProduct</code>, <code>UpdateProduct</code>, <code>DescribeProductAsAdmin</code>, and <code>SearchProductAsAdmin</code> APIs. This response contains the same fields as the <code>ConnectionParameters</code> request, with the addition of the <code>LastSync</code> response.',
  )
  .configure({ ref: 'SourceConnection' })

export type SourceConnection = typeof SourceConnectionSchema.infer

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
}).configure({ ref: 'CreateProductInput' })

export type CreateProductInput = typeof CreateProductInputSchema.infer

export const ProvisionedProductPlanNameSchema = type('string').configure({
  ref: 'ProvisionedProductPlanName',
})

export type ProvisionedProductPlanName = typeof ProvisionedProductPlanNameSchema.infer

export const ProvisionedProductNameSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9._-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ProvisionedProductName' })

export type ProvisionedProductName = typeof ProvisionedProductNameSchema.infer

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
}).configure({ ref: 'CreateProvisionedProductPlanOutput' })

export type CreateProvisionedProductPlanOutput =
  typeof CreateProvisionedProductPlanOutputSchema.infer

export const ProvisionedProductPlanTypeSchema = type("'CLOUDFORMATION'").configure({
  ref: 'ProvisionedProductPlanType',
})

export type ProvisionedProductPlanType = typeof ProvisionedProductPlanTypeSchema.infer

export const NotificationArnSchema = type('string')
  .and(/arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
  .configure({ ref: 'NotificationArn' })

export type NotificationArn = typeof NotificationArnSchema.infer

export const NotificationArnsSchema = type(type(NotificationArnSchema).array())
  .and(type('unknown[] <= 5'))
  .configure({ ref: 'NotificationArns' })

export type NotificationArns = typeof NotificationArnsSchema.infer

export const ParameterKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'ParameterKey' })

export type ParameterKey = typeof ParameterKeySchema.infer

export const ParameterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'ParameterValue' })

export type ParameterValue = typeof ParameterValueSchema.infer

export const UsePreviousValueSchema = type('boolean').configure({ ref: 'UsePreviousValue' })

export type UsePreviousValue = typeof UsePreviousValueSchema.infer

export const UpdateProvisioningParameterSchema = type({
  'Key?': type(ParameterKeySchema).and(type('unknown').describe('The parameter key.')),
  'Value?': type(ParameterValueSchema).and(type('unknown').describe('The parameter value.')),
  'UsePreviousValue?': type(UsePreviousValueSchema).and(
    type('unknown').describe(
      'If set to true, <code>Value</code> is ignored and the previous parameter value is kept.',
    ),
  ),
})
  .describe('The parameter key-value pair used to update a provisioned product.')
  .configure({ ref: 'UpdateProvisioningParameter' })

export type UpdateProvisioningParameter = typeof UpdateProvisioningParameterSchema.infer

export const UpdateProvisioningParametersSchema = type(UpdateProvisioningParameterSchema)
  .array()
  .configure({ ref: 'UpdateProvisioningParameters' })

export type UpdateProvisioningParameters = typeof UpdateProvisioningParametersSchema.infer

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
}).configure({ ref: 'CreateProvisionedProductPlanInput' })

export type CreateProvisionedProductPlanInput = typeof CreateProvisionedProductPlanInputSchema.infer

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
}).configure({ ref: 'CreateProvisioningArtifactOutput' })

export type CreateProvisioningArtifactOutput = typeof CreateProvisioningArtifactOutputSchema.infer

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
}).configure({ ref: 'CreateProvisioningArtifactInput' })

export type CreateProvisioningArtifactInput = typeof CreateProvisioningArtifactInputSchema.infer

export const ServiceActionNameSchema = type('string')
  .and(/^[a-zA-Z0-9_\-.]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ServiceActionName' })

export type ServiceActionName = typeof ServiceActionNameSchema.infer

export const ServiceActionDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'ServiceActionDescription' })

export type ServiceActionDescription = typeof ServiceActionDescriptionSchema.infer

export const ServiceActionDefinitionTypeSchema = type("'SSM_AUTOMATION'").configure({
  ref: 'ServiceActionDefinitionType',
})

export type ServiceActionDefinitionType = typeof ServiceActionDefinitionTypeSchema.infer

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
})
  .describe('Detailed information about the self-service action.')
  .configure({ ref: 'ServiceActionSummary' })

export type ServiceActionSummary = typeof ServiceActionSummarySchema.infer

export const ServiceActionDefinitionValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'ServiceActionDefinitionValue' })

export type ServiceActionDefinitionValue = typeof ServiceActionDefinitionValueSchema.infer

export const ServiceActionDefinitionMapSchema = type({
  '[string]': ServiceActionDefinitionValueSchema,
}).configure({ ref: 'ServiceActionDefinitionMap' })

export type ServiceActionDefinitionMap = typeof ServiceActionDefinitionMapSchema.infer

export const ServiceActionDetailSchema = type({
  'ServiceActionSummary?': type(ServiceActionSummarySchema).and(
    type('unknown').describe('Summary information about the self-service action.'),
  ),
  'Definition?': type(ServiceActionDefinitionMapSchema).and(
    type('unknown').describe('A map that defines the self-service action.'),
  ),
})
  .describe('An object containing detailed information about the self-service action.')
  .configure({ ref: 'ServiceActionDetail' })

export type ServiceActionDetail = typeof ServiceActionDetailSchema.infer

export const CreateServiceActionOutputSchema = type({
  'ServiceActionDetail?': type(ServiceActionDetailSchema).and(
    type('unknown').describe('An object containing information about the self-service action.'),
  ),
}).configure({ ref: 'CreateServiceActionOutput' })

export type CreateServiceActionOutput = typeof CreateServiceActionOutputSchema.infer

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
}).configure({ ref: 'CreateServiceActionInput' })

export type CreateServiceActionInput = typeof CreateServiceActionInputSchema.infer

export const TagOptionKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagOptionKey' })

export type TagOptionKey = typeof TagOptionKeySchema.infer

export const TagOptionValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagOptionValue' })

export type TagOptionValue = typeof TagOptionValueSchema.infer

export const TagOptionActiveSchema = type('boolean').configure({ ref: 'TagOptionActive' })

export type TagOptionActive = typeof TagOptionActiveSchema.infer

export const OwnerSchema = type('string').configure({ ref: 'Owner' })

export type Owner = typeof OwnerSchema.infer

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
})
  .describe('Information about a TagOption.')
  .configure({ ref: 'TagOptionDetail' })

export type TagOptionDetail = typeof TagOptionDetailSchema.infer

export const CreateTagOptionOutputSchema = type({
  'TagOptionDetail?': type(TagOptionDetailSchema).and(
    type('unknown').describe('Information about the TagOption.'),
  ),
}).configure({ ref: 'CreateTagOptionOutput' })

export type CreateTagOptionOutput = typeof CreateTagOptionOutputSchema.infer

export const CreateTagOptionInputSchema = type({
  Key: type(TagOptionKeySchema).and(type('unknown').describe('The TagOption key.')),
  Value: type(TagOptionValueSchema).and(type('unknown').describe('The TagOption value.')),
}).configure({ ref: 'CreateTagOptionInput' })

export type CreateTagOptionInput = typeof CreateTagOptionInputSchema.infer

export const DeleteConstraintOutputSchema = type({}).configure({ ref: 'DeleteConstraintOutput' })

export type DeleteConstraintOutput = typeof DeleteConstraintOutputSchema.infer

export const DeleteConstraintInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  Id: type(IdSchema).and(type('unknown').describe('The identifier of the constraint.')),
}).configure({ ref: 'DeleteConstraintInput' })

export type DeleteConstraintInput = typeof DeleteConstraintInputSchema.infer

export const DeletePortfolioOutputSchema = type({}).configure({ ref: 'DeletePortfolioOutput' })

export type DeletePortfolioOutput = typeof DeletePortfolioOutputSchema.infer

export const DeletePortfolioInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  Id: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
}).configure({ ref: 'DeletePortfolioInput' })

export type DeletePortfolioInput = typeof DeletePortfolioInputSchema.infer

export const ResourceInUseExceptionSchema = type('unknown').configure({
  ref: 'ResourceInUseException',
})

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const DeletePortfolioShareOutputSchema = type({
  'PortfolioShareToken?': type(IdSchema).and(
    type('unknown').describe(
      'The portfolio share unique identifier. This will only be returned if delete is made to an organization node.',
    ),
  ),
}).configure({ ref: 'DeletePortfolioShareOutput' })

export type DeletePortfolioShareOutput = typeof DeletePortfolioShareOutputSchema.infer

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
}).configure({ ref: 'DeletePortfolioShareInput' })

export type DeletePortfolioShareInput = typeof DeletePortfolioShareInputSchema.infer

export const DeleteProductOutputSchema = type({}).configure({ ref: 'DeleteProductOutput' })

export type DeleteProductOutput = typeof DeleteProductOutputSchema.infer

export const DeleteProductInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  Id: type(IdSchema).and(type('unknown').describe('The product identifier.')),
}).configure({ ref: 'DeleteProductInput' })

export type DeleteProductInput = typeof DeleteProductInputSchema.infer

export const DeleteProvisionedProductPlanOutputSchema = type({}).configure({
  ref: 'DeleteProvisionedProductPlanOutput',
})

export type DeleteProvisionedProductPlanOutput =
  typeof DeleteProvisionedProductPlanOutputSchema.infer

export const IgnoreErrorsSchema = type('boolean').configure({ ref: 'IgnoreErrors' })

export type IgnoreErrors = typeof IgnoreErrorsSchema.infer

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
}).configure({ ref: 'DeleteProvisionedProductPlanInput' })

export type DeleteProvisionedProductPlanInput = typeof DeleteProvisionedProductPlanInputSchema.infer

export const DeleteProvisioningArtifactOutputSchema = type({}).configure({
  ref: 'DeleteProvisioningArtifactOutput',
})

export type DeleteProvisioningArtifactOutput = typeof DeleteProvisioningArtifactOutputSchema.infer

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
}).configure({ ref: 'DeleteProvisioningArtifactInput' })

export type DeleteProvisioningArtifactInput = typeof DeleteProvisioningArtifactInputSchema.infer

export const DeleteServiceActionOutputSchema = type({}).configure({
  ref: 'DeleteServiceActionOutput',
})

export type DeleteServiceActionOutput = typeof DeleteServiceActionOutputSchema.infer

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
}).configure({ ref: 'DeleteServiceActionInput' })

export type DeleteServiceActionInput = typeof DeleteServiceActionInputSchema.infer

export const DeleteTagOptionOutputSchema = type({}).configure({ ref: 'DeleteTagOptionOutput' })

export type DeleteTagOptionOutput = typeof DeleteTagOptionOutputSchema.infer

export const DeleteTagOptionInputSchema = type({
  Id: type(TagOptionIdSchema).and(type('unknown').describe('The TagOption identifier.')),
}).configure({ ref: 'DeleteTagOptionInput' })

export type DeleteTagOptionInput = typeof DeleteTagOptionInputSchema.infer

export const DescribeConstraintOutputSchema = type({
  'ConstraintDetail?': type(ConstraintDetailSchema).and(
    type('unknown').describe('Information about the constraint.'),
  ),
  'ConstraintParameters?': type(ConstraintParametersSchema).and(
    type('unknown').describe('The constraint parameters.'),
  ),
  'Status?': type(StatusSchema).and(type('unknown').describe('The status of the current request.')),
}).configure({ ref: 'DescribeConstraintOutput' })

export type DescribeConstraintOutput = typeof DescribeConstraintOutputSchema.infer

export const DescribeConstraintInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  Id: type(IdSchema).and(type('unknown').describe('The identifier of the constraint.')),
}).configure({ ref: 'DescribeConstraintInput' })

export type DescribeConstraintInput = typeof DescribeConstraintInputSchema.infer

export const CopyProductStatusSchema = type("'SUCCEEDED' | 'IN_PROGRESS' | 'FAILED'").configure({
  ref: 'CopyProductStatus',
})

export type CopyProductStatus = typeof CopyProductStatusSchema.infer

export const StatusDetailSchema = type('string').configure({ ref: 'StatusDetail' })

export type StatusDetail = typeof StatusDetailSchema.infer

export const DescribeCopyProductStatusOutputSchema = type({
  'CopyProductStatus?': type(CopyProductStatusSchema).and(
    type('unknown').describe('The status of the copy product operation.'),
  ),
  'TargetProductId?': type(IdSchema).and(
    type('unknown').describe('The identifier of the copied product.'),
  ),
  'StatusDetail?': type(StatusDetailSchema).and(type('unknown').describe('The status message.')),
}).configure({ ref: 'DescribeCopyProductStatusOutput' })

export type DescribeCopyProductStatusOutput = typeof DescribeCopyProductStatusOutputSchema.infer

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
}).configure({ ref: 'DescribeCopyProductStatusInput' })

export type DescribeCopyProductStatusInput = typeof DescribeCopyProductStatusInputSchema.infer

export const TagOptionDetailsSchema = type(TagOptionDetailSchema)
  .array()
  .configure({ ref: 'TagOptionDetails' })

export type TagOptionDetails = typeof TagOptionDetailsSchema.infer

export const BudgetDetailSchema = type({
  'BudgetName?': type(BudgetNameSchema).and(
    type('unknown').describe('Name of the associated budget.'),
  ),
})
  .describe('Information about a budget.')
  .configure({ ref: 'BudgetDetail' })

export type BudgetDetail = typeof BudgetDetailSchema.infer

export const BudgetsSchema = type(BudgetDetailSchema).array().configure({ ref: 'Budgets' })

export type Budgets = typeof BudgetsSchema.infer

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
}).configure({ ref: 'DescribePortfolioOutput' })

export type DescribePortfolioOutput = typeof DescribePortfolioOutputSchema.infer

export const DescribePortfolioInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  Id: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
}).configure({ ref: 'DescribePortfolioInput' })

export type DescribePortfolioInput = typeof DescribePortfolioInputSchema.infer

export const ShareStatusSchema = type(
  "'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' | 'COMPLETED_WITH_ERRORS' | 'ERROR'",
).configure({ ref: 'ShareStatus' })

export type ShareStatus = typeof ShareStatusSchema.infer

export const SuccessfulSharesSchema = type(AccountIdSchema)
  .array()
  .configure({ ref: 'SuccessfulShares' })

export type SuccessfulShares = typeof SuccessfulSharesSchema.infer

export const NamespacesSchema = type(AccountIdSchema).array().configure({ ref: 'Namespaces' })

export type Namespaces = typeof NamespacesSchema.infer

export const MessageSchema = type('string').configure({ ref: 'Message' })

export type Message = typeof MessageSchema.infer

export const ErrorSchema = type('string').configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const ShareErrorSchema = type({
  'Accounts?': type(NamespacesSchema).and(
    type('unknown').describe('List of accounts impacted by the error.'),
  ),
  'Message?': type(MessageSchema).and(type('unknown').describe('Information about the error.')),
  'Error?': type(ErrorSchema).and(
    type('unknown').describe('Error type that happened when processing the operation.'),
  ),
})
  .describe('Errors that occurred during the portfolio share operation.')
  .configure({ ref: 'ShareError' })

export type ShareError = typeof ShareErrorSchema.infer

export const ShareErrorsSchema = type(ShareErrorSchema).array().configure({ ref: 'ShareErrors' })

export type ShareErrors = typeof ShareErrorsSchema.infer

export const ShareDetailsSchema = type({
  'SuccessfulShares?': type(SuccessfulSharesSchema).and(
    type('unknown').describe('List of accounts for whom the operation succeeded.'),
  ),
  'ShareErrors?': type(ShareErrorsSchema).and(type('unknown').describe('List of errors.')),
})
  .describe('Information about the portfolio share operation.')
  .configure({ ref: 'ShareDetails' })

export type ShareDetails = typeof ShareDetailsSchema.infer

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
}).configure({ ref: 'DescribePortfolioShareStatusOutput' })

export type DescribePortfolioShareStatusOutput =
  typeof DescribePortfolioShareStatusOutputSchema.infer

export const DescribePortfolioShareStatusInputSchema = type({
  PortfolioShareToken: type(IdSchema).and(
    type('unknown').describe(
      'The token for the portfolio share operation. This token is returned either by CreatePortfolioShare or by DeletePortfolioShare.',
    ),
  ),
}).configure({ ref: 'DescribePortfolioShareStatusInput' })

export type DescribePortfolioShareStatusInput = typeof DescribePortfolioShareStatusInputSchema.infer

export const PageTokenSchema = type('string')
  .and(/[\u0009\u000a\u000d\u0020-\uD7FF\uE000-\uFFFD]*/)
  .narrow((data, ctx) => [...data].length <= 2024 || ctx.mustBe('at most 2024 characters'))
  .configure({ ref: 'PageToken' })

export type PageToken = typeof PageTokenSchema.infer

export const DescribePortfolioShareTypeSchema = type(
  "'ACCOUNT' | 'ORGANIZATION' | 'ORGANIZATIONAL_UNIT' | 'ORGANIZATION_MEMBER_ACCOUNT'",
).configure({ ref: 'DescribePortfolioShareType' })

export type DescribePortfolioShareType = typeof DescribePortfolioShareTypeSchema.infer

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
})
  .describe('Information about the portfolio share.')
  .configure({ ref: 'PortfolioShareDetail' })

export type PortfolioShareDetail = typeof PortfolioShareDetailSchema.infer

export const PortfolioShareDetailsSchema = type(PortfolioShareDetailSchema)
  .array()
  .configure({ ref: 'PortfolioShareDetails' })

export type PortfolioShareDetails = typeof PortfolioShareDetailsSchema.infer

export const DescribePortfolioSharesOutputSchema = type({
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
  'PortfolioShareDetails?': type(PortfolioShareDetailsSchema).and(
    type('unknown').describe('Summaries about each of the portfolio shares.'),
  ),
}).configure({ ref: 'DescribePortfolioSharesOutput' })

export type DescribePortfolioSharesOutput = typeof DescribePortfolioSharesOutputSchema.infer

export const PageSizeMax100Schema = type('number.integer >= 0 & number.integer <= 100').configure({
  ref: 'PageSizeMax100',
})

export type PageSizeMax100 = typeof PageSizeMax100Schema.infer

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
}).configure({ ref: 'DescribePortfolioSharesInput' })

export type DescribePortfolioSharesInput = typeof DescribePortfolioSharesInputSchema.infer

export const ProvisioningArtifactCreatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'ProvisioningArtifactCreatedTime' })

export type ProvisioningArtifactCreatedTime = typeof ProvisioningArtifactCreatedTimeSchema.infer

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
})
  .describe(
    'Information about a provisioning artifact. A provisioning artifact is also known as a product version.',
  )
  .configure({ ref: 'ProvisioningArtifact' })

export type ProvisioningArtifact = typeof ProvisioningArtifactSchema.infer

export const ProvisioningArtifactsSchema = type(ProvisioningArtifactSchema)
  .array()
  .configure({ ref: 'ProvisioningArtifacts' })

export type ProvisioningArtifacts = typeof ProvisioningArtifactsSchema.infer

export const PortfolioNameSchema = type('string').configure({ ref: 'PortfolioName' })

export type PortfolioName = typeof PortfolioNameSchema.infer

export const LaunchPathSchema = type({
  'Id?': type(IdSchema).and(type('unknown').describe('The identifier of the launch path.')),
  'Name?': type(PortfolioNameSchema).and(type('unknown').describe('The name of the launch path.')),
})
  .describe('A launch path object.')
  .configure({ ref: 'LaunchPath' })

export type LaunchPath = typeof LaunchPathSchema.infer

export const LaunchPathsSchema = type(LaunchPathSchema).array().configure({ ref: 'LaunchPaths' })

export type LaunchPaths = typeof LaunchPathsSchema.infer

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
}).configure({ ref: 'DescribeProductOutput' })

export type DescribeProductOutput = typeof DescribeProductOutputSchema.infer

export const DescribeProductInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  'Id?': type(IdSchema).and(type('unknown').describe('The product identifier.')),
  'Name?': type(ProductViewNameSchema).and(type('unknown').describe('The product name.')),
}).configure({ ref: 'DescribeProductInput' })

export type DescribeProductInput = typeof DescribeProductInputSchema.infer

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
})
  .describe(
    'Summary information about a provisioning artifact (also known as a version) for a product.',
  )
  .configure({ ref: 'ProvisioningArtifactSummary' })

export type ProvisioningArtifactSummary = typeof ProvisioningArtifactSummarySchema.infer

export const ProvisioningArtifactSummariesSchema = type(ProvisioningArtifactSummarySchema)
  .array()
  .configure({ ref: 'ProvisioningArtifactSummaries' })

export type ProvisioningArtifactSummaries = typeof ProvisioningArtifactSummariesSchema.infer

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
}).configure({ ref: 'DescribeProductAsAdminOutput' })

export type DescribeProductAsAdminOutput = typeof DescribeProductAsAdminOutputSchema.infer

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
}).configure({ ref: 'DescribeProductAsAdminInput' })

export type DescribeProductAsAdminInput = typeof DescribeProductAsAdminInputSchema.infer

export const DescribeProductViewOutputSchema = type({
  'ProductViewSummary?': type(ProductViewSummarySchema).and(
    type('unknown').describe('Summary information about the product.'),
  ),
  'ProvisioningArtifacts?': type(ProvisioningArtifactsSchema).and(
    type('unknown').describe('Information about the provisioning artifacts for the product.'),
  ),
}).configure({ ref: 'DescribeProductViewOutput' })

export type DescribeProductViewOutput = typeof DescribeProductViewOutputSchema.infer

export const DescribeProductViewInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  Id: type(IdSchema).and(type('unknown').describe('The product view identifier.')),
}).configure({ ref: 'DescribeProductViewInput' })

export type DescribeProductViewInput = typeof DescribeProductViewInputSchema.infer

export const ProvisionedProductNameOrArnSchema = type('string')
  .and(
    /[a-zA-Z0-9][a-zA-Z0-9._-]{0,127}|arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
  .configure({ ref: 'ProvisionedProductNameOrArn' })

export type ProvisionedProductNameOrArn = typeof ProvisionedProductNameOrArnSchema.infer

export const ProvisionedProductTypeSchema = type('string').configure({
  ref: 'ProvisionedProductType',
})

export type ProvisionedProductType = typeof ProvisionedProductTypeSchema.infer

export const ProvisionedProductIdSchema = type('string').configure({ ref: 'ProvisionedProductId' })

export type ProvisionedProductId = typeof ProvisionedProductIdSchema.infer

export const ProvisionedProductStatusSchema = type(
  "'AVAILABLE' | 'UNDER_CHANGE' | 'TAINTED' | 'ERROR' | 'PLAN_IN_PROGRESS'",
).configure({ ref: 'ProvisionedProductStatus' })

export type ProvisionedProductStatus = typeof ProvisionedProductStatusSchema.infer

export const ProvisionedProductStatusMessageSchema = type('string').configure({
  ref: 'ProvisionedProductStatusMessage',
})

export type ProvisionedProductStatusMessage = typeof ProvisionedProductStatusMessageSchema.infer

export const LastRequestIdSchema = type('string').configure({ ref: 'LastRequestId' })

export type LastRequestId = typeof LastRequestIdSchema.infer

export const RoleArnSchema = type('string')
  .and(/arn:[a-z0-9-\.]{1,63}:iam::[a-z0-9-\.]{0,63}:role\/.{0,1023}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
  .configure({ ref: 'RoleArn' })

export type RoleArn = typeof RoleArnSchema.infer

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
})
  .describe('Information about a provisioned product.')
  .configure({ ref: 'ProvisionedProductDetail' })

export type ProvisionedProductDetail = typeof ProvisionedProductDetailSchema.infer

export const CloudWatchDashboardNameSchema = type('string').configure({
  ref: 'CloudWatchDashboardName',
})

export type CloudWatchDashboardName = typeof CloudWatchDashboardNameSchema.infer

export const CloudWatchDashboardSchema = type({
  'Name?': type(CloudWatchDashboardNameSchema).and(
    type('unknown').describe('The name of the CloudWatch dashboard.'),
  ),
})
  .describe('Information about a CloudWatch dashboard.')
  .configure({ ref: 'CloudWatchDashboard' })

export type CloudWatchDashboard = typeof CloudWatchDashboardSchema.infer

export const CloudWatchDashboardsSchema = type(CloudWatchDashboardSchema)
  .array()
  .configure({ ref: 'CloudWatchDashboards' })

export type CloudWatchDashboards = typeof CloudWatchDashboardsSchema.infer

export const DescribeProvisionedProductOutputSchema = type({
  'ProvisionedProductDetail?': type(ProvisionedProductDetailSchema).and(
    type('unknown').describe('Information about the provisioned product.'),
  ),
  'CloudWatchDashboards?': type(CloudWatchDashboardsSchema).and(
    type('unknown').describe(
      'Any CloudWatch dashboards that were created when provisioning the product.',
    ),
  ),
}).configure({ ref: 'DescribeProvisionedProductOutput' })

export type DescribeProvisionedProductOutput = typeof DescribeProvisionedProductOutputSchema.infer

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
})
  .describe(
    'DescribeProvisionedProductAPI input structure. AcceptLanguage - [Optional] The language code for localization. Id - [Optional] The provisioned product identifier. Name - [Optional] Another provisioned product identifier. Customers must provide either Id or Name.',
  )
  .configure({ ref: 'DescribeProvisionedProductInput' })

export type DescribeProvisionedProductInput = typeof DescribeProvisionedProductInputSchema.infer

export const ProvisionedProductPlanStatusSchema = type(
  "'CREATE_IN_PROGRESS' | 'CREATE_SUCCESS' | 'CREATE_FAILED' | 'EXECUTE_IN_PROGRESS' | 'EXECUTE_SUCCESS' | 'EXECUTE_FAILED'",
).configure({ ref: 'ProvisionedProductPlanStatus' })

export type ProvisionedProductPlanStatus = typeof ProvisionedProductPlanStatusSchema.infer

export const UpdatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'UpdatedTime' })

export type UpdatedTime = typeof UpdatedTimeSchema.infer

export const StatusMessageSchema = type('string')
  .and(/[\u0009\u000a\u000d\u0020-\uD7FF\uE000-\uFFFD]*/)
  .configure({ ref: 'StatusMessage' })

export type StatusMessage = typeof StatusMessageSchema.infer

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
})
  .describe('Information about a plan.')
  .configure({ ref: 'ProvisionedProductPlanDetails' })

export type ProvisionedProductPlanDetails = typeof ProvisionedProductPlanDetailsSchema.infer

export const ChangeActionSchema = type("'ADD' | 'MODIFY' | 'REMOVE'").configure({
  ref: 'ChangeAction',
})

export type ChangeAction = typeof ChangeActionSchema.infer

export const LogicalResourceIdSchema = type('string').configure({ ref: 'LogicalResourceId' })

export type LogicalResourceId = typeof LogicalResourceIdSchema.infer

export const PhysicalResourceIdSchema = type('string').configure({ ref: 'PhysicalResourceId' })

export type PhysicalResourceId = typeof PhysicalResourceIdSchema.infer

export const PlanResourceTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'PlanResourceType' })

export type PlanResourceType = typeof PlanResourceTypeSchema.infer

export const ReplacementSchema = type("'TRUE' | 'FALSE' | 'CONDITIONAL'").configure({
  ref: 'Replacement',
})

export type Replacement = typeof ReplacementSchema.infer

export const ResourceAttributeSchema = type(
  "'PROPERTIES' | 'METADATA' | 'CREATIONPOLICY' | 'UPDATEPOLICY' | 'DELETIONPOLICY' | 'TAGS'",
).configure({ ref: 'ResourceAttribute' })

export type ResourceAttribute = typeof ResourceAttributeSchema.infer

export const ScopeSchema = type(ResourceAttributeSchema).array().configure({ ref: 'Scope' })

export type Scope = typeof ScopeSchema.infer

export const PropertyNameSchema = type('string').configure({ ref: 'PropertyName' })

export type PropertyName = typeof PropertyNameSchema.infer

export const RequiresRecreationSchema = type("'NEVER' | 'CONDITIONALLY' | 'ALWAYS'").configure({
  ref: 'RequiresRecreation',
})

export type RequiresRecreation = typeof RequiresRecreationSchema.infer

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
})
  .describe('Information about a change to a resource attribute.')
  .configure({ ref: 'ResourceTargetDefinition' })

export type ResourceTargetDefinition = typeof ResourceTargetDefinitionSchema.infer

export const EvaluationTypeSchema = type("'STATIC' | 'DYNAMIC'").configure({
  ref: 'EvaluationType',
})

export type EvaluationType = typeof EvaluationTypeSchema.infer

export const CausingEntitySchema = type('string').configure({ ref: 'CausingEntity' })

export type CausingEntity = typeof CausingEntitySchema.infer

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
})
  .describe('Information about a change to a resource attribute.')
  .configure({ ref: 'ResourceChangeDetail' })

export type ResourceChangeDetail = typeof ResourceChangeDetailSchema.infer

export const ResourceChangeDetailsSchema = type(ResourceChangeDetailSchema)
  .array()
  .configure({ ref: 'ResourceChangeDetails' })

export type ResourceChangeDetails = typeof ResourceChangeDetailsSchema.infer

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
})
  .describe('Information about a resource change that will occur when a plan is executed.')
  .configure({ ref: 'ResourceChange' })

export type ResourceChange = typeof ResourceChangeSchema.infer

export const ResourceChangesSchema = type(ResourceChangeSchema)
  .array()
  .configure({ ref: 'ResourceChanges' })

export type ResourceChanges = typeof ResourceChangesSchema.infer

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
}).configure({ ref: 'DescribeProvisionedProductPlanOutput' })

export type DescribeProvisionedProductPlanOutput =
  typeof DescribeProvisionedProductPlanOutputSchema.infer

export const PageSizeSchema = type('number.integer >= 0 & number.integer <= 20').configure({
  ref: 'PageSize',
})

export type PageSize = typeof PageSizeSchema.infer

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
}).configure({ ref: 'DescribeProvisionedProductPlanInput' })

export type DescribeProvisionedProductPlanInput =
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
}).configure({ ref: 'DescribeProvisioningArtifactOutput' })

export type DescribeProvisioningArtifactOutput =
  typeof DescribeProvisioningArtifactOutputSchema.infer

export const VerboseSchema = type('boolean').configure({ ref: 'Verbose' })

export type Verbose = typeof VerboseSchema.infer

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
}).configure({ ref: 'DescribeProvisioningArtifactInput' })

export type DescribeProvisioningArtifactInput = typeof DescribeProvisioningArtifactInputSchema.infer

export const DefaultValueSchema = type('string').configure({ ref: 'DefaultValue' })

export type DefaultValue = typeof DefaultValueSchema.infer

export const ParameterTypeSchema = type('string').configure({ ref: 'ParameterType' })

export type ParameterType = typeof ParameterTypeSchema.infer

export const NoEchoSchema = type('boolean').configure({ ref: 'NoEcho' })

export type NoEcho = typeof NoEchoSchema.infer

export const DescriptionSchema = type('string').configure({ ref: 'Description' })

export type Description = typeof DescriptionSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const AllowedValuesSchema = type(StringSchema).array().configure({ ref: 'AllowedValues' })

export type AllowedValues = typeof AllowedValuesSchema.infer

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
})
  .describe('The constraints that the administrator has put on the parameter.')
  .configure({ ref: 'ParameterConstraints' })

export type ParameterConstraints = typeof ParameterConstraintsSchema.infer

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
})
  .describe('Information about a parameter used to provision a product.')
  .configure({ ref: 'ProvisioningArtifactParameter' })

export type ProvisioningArtifactParameter = typeof ProvisioningArtifactParameterSchema.infer

export const ProvisioningArtifactParametersSchema = type(ProvisioningArtifactParameterSchema)
  .array()
  .configure({ ref: 'ProvisioningArtifactParameters' })

export type ProvisioningArtifactParameters = typeof ProvisioningArtifactParametersSchema.infer

export const ConstraintSummarySchema = type({
  'Type?': type(ConstraintTypeSchema).and(
    type('unknown').describe(
      '<p>The type of constraint.</p> <ul> <li> <p> <code>LAUNCH</code> </p> </li> <li> <p> <code>NOTIFICATION</code> </p> </li> <li> <p>STACKSET</p> </li> <li> <p> <code>TEMPLATE</code> </p> </li> </ul>',
    ),
  ),
  'Description?': type(ConstraintDescriptionSchema).and(
    type('unknown').describe('The description of the constraint.'),
  ),
})
  .describe('Summary information about a constraint.')
  .configure({ ref: 'ConstraintSummary' })

export type ConstraintSummary = typeof ConstraintSummarySchema.infer

export const ConstraintSummariesSchema = type(ConstraintSummarySchema)
  .array()
  .configure({ ref: 'ConstraintSummaries' })

export type ConstraintSummaries = typeof ConstraintSummariesSchema.infer

export const InstructionTypeSchema = type('string').configure({ ref: 'InstructionType' })

export type InstructionType = typeof InstructionTypeSchema.infer

export const InstructionValueSchema = type('string').configure({ ref: 'InstructionValue' })

export type InstructionValue = typeof InstructionValueSchema.infer

export const UsageInstructionSchema = type({
  'Type?': type(InstructionTypeSchema).and(
    type('unknown').describe('The usage instruction type for the value.'),
  ),
  'Value?': type(InstructionValueSchema).and(
    type('unknown').describe('The usage instruction value for this type.'),
  ),
})
  .describe('Additional information provided by the administrator.')
  .configure({ ref: 'UsageInstruction' })

export type UsageInstruction = typeof UsageInstructionSchema.infer

export const UsageInstructionsSchema = type(UsageInstructionSchema)
  .array()
  .configure({ ref: 'UsageInstructions' })

export type UsageInstructions = typeof UsageInstructionsSchema.infer

export const TagOptionValuesSchema = type(TagOptionValueSchema)
  .array()
  .configure({ ref: 'TagOptionValues' })

export type TagOptionValues = typeof TagOptionValuesSchema.infer

export const TagOptionSummarySchema = type({
  'Key?': type(TagOptionKeySchema).and(type('unknown').describe('The TagOption key.')),
  'Values?': type(TagOptionValuesSchema).and(type('unknown').describe('The TagOption value.')),
})
  .describe('Summary information about a TagOption.')
  .configure({ ref: 'TagOptionSummary' })

export type TagOptionSummary = typeof TagOptionSummarySchema.infer

export const TagOptionSummariesSchema = type(TagOptionSummarySchema)
  .array()
  .configure({ ref: 'TagOptionSummaries' })

export type TagOptionSummaries = typeof TagOptionSummariesSchema.infer

export const StackSetAccountsSchema = type(AccountIdSchema)
  .array()
  .configure({ ref: 'StackSetAccounts' })

export type StackSetAccounts = typeof StackSetAccountsSchema.infer

export const RegionSchema = type('string').configure({ ref: 'Region' })

export type Region = typeof RegionSchema.infer

export const StackSetRegionsSchema = type(RegionSchema)
  .array()
  .configure({ ref: 'StackSetRegions' })

export type StackSetRegions = typeof StackSetRegionsSchema.infer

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
})
  .describe(
    '<p>The user-defined preferences that will be applied during product provisioning, unless overridden by <code>ProvisioningPreferences</code> or <code>UpdateProvisioningPreferences</code>.</p> <p>For more information on maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a> in the <i>CloudFormation User Guide</i>.</p>',
  )
  .configure({ ref: 'ProvisioningArtifactPreferences' })

export type ProvisioningArtifactPreferences = typeof ProvisioningArtifactPreferencesSchema.infer

export const ProvisioningArtifactOutputKeySchema = type('string')
  .and(/[a-zA-Z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ProvisioningArtifactOutputKey' })

export type ProvisioningArtifactOutputKey = typeof ProvisioningArtifactOutputKeySchema.infer

export const OutputDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'OutputDescription' })

export type OutputDescription = typeof OutputDescriptionSchema.infer

export const ProvisioningArtifactOutputSchema = type({
  'Key?': type(ProvisioningArtifactOutputKeySchema).and(
    type('unknown').describe('The provisioning artifact output key.'),
  ),
  'Description?': type(OutputDescriptionSchema).and(
    type('unknown').describe('Description of the provisioning artifact output key.'),
  ),
})
  .describe('Provisioning artifact output.')
  .configure({ ref: 'ProvisioningArtifactOutput' })

export type ProvisioningArtifactOutput = typeof ProvisioningArtifactOutputSchema.infer

export const ProvisioningArtifactOutputsSchema = type(
  type(ProvisioningArtifactOutputSchema).array(),
)
  .and(type('unknown[] <= 60'))
  .configure({ ref: 'ProvisioningArtifactOutputs' })

export type ProvisioningArtifactOutputs = typeof ProvisioningArtifactOutputsSchema.infer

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
}).configure({ ref: 'DescribeProvisioningParametersOutput' })

export type DescribeProvisioningParametersOutput =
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
}).configure({ ref: 'DescribeProvisioningParametersInput' })

export type DescribeProvisioningParametersInput =
  typeof DescribeProvisioningParametersInputSchema.infer

export const RecordStatusSchema = type(
  "'CREATED' | 'IN_PROGRESS' | 'IN_PROGRESS_IN_ERROR' | 'SUCCEEDED' | 'FAILED'",
).configure({ ref: 'RecordStatus' })

export type RecordStatus = typeof RecordStatusSchema.infer

export const RecordTypeSchema = type('string').configure({ ref: 'RecordType' })

export type RecordType = typeof RecordTypeSchema.infer

export const ErrorCodeSchema = type('string').configure({ ref: 'ErrorCode' })

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorDescriptionSchema = type('string').configure({ ref: 'ErrorDescription' })

export type ErrorDescription = typeof ErrorDescriptionSchema.infer

export const RecordErrorSchema = type({
  'Code?': type(ErrorCodeSchema).and(type('unknown').describe('The numeric value of the error.')),
  'Description?': type(ErrorDescriptionSchema).and(
    type('unknown').describe('The description of the error.'),
  ),
})
  .describe('The error code and description resulting from an operation.')
  .configure({ ref: 'RecordError' })

export type RecordError = typeof RecordErrorSchema.infer

export const RecordErrorsSchema = type(RecordErrorSchema).array().configure({ ref: 'RecordErrors' })

export type RecordErrors = typeof RecordErrorsSchema.infer

export const RecordTagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'RecordTagKey' })

export type RecordTagKey = typeof RecordTagKeySchema.infer

export const RecordTagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'RecordTagValue' })

export type RecordTagValue = typeof RecordTagValueSchema.infer

export const RecordTagSchema = type({
  'Key?': type(RecordTagKeySchema).and(type('unknown').describe('The key for this tag.')),
  'Value?': type(RecordTagValueSchema).and(type('unknown').describe('The value for this tag.')),
})
  .describe('Information about a tag, which is a key-value pair.')
  .configure({ ref: 'RecordTag' })

export type RecordTag = typeof RecordTagSchema.infer

export const RecordTagsSchema = type(type(RecordTagSchema).array())
  .and(type('unknown[] <= 50'))
  .configure({ ref: 'RecordTags' })

export type RecordTags = typeof RecordTagsSchema.infer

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
})
  .describe('Information about a request operation.')
  .configure({ ref: 'RecordDetail' })

export type RecordDetail = typeof RecordDetailSchema.infer

export const OutputKeySchema = type('string').configure({ ref: 'OutputKey' })

export type OutputKey = typeof OutputKeySchema.infer

export const OutputValueSchema = type('string').configure({ ref: 'OutputValue' })

export type OutputValue = typeof OutputValueSchema.infer

export const RecordOutputSchema = type({
  'OutputKey?': type(OutputKeySchema).and(type('unknown').describe('The output key.')),
  'OutputValue?': type(OutputValueSchema).and(type('unknown').describe('The output value.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the output.'),
  ),
})
  .describe(
    'The output for the product created as the result of a request. For example, the output for a CloudFormation-backed product that creates an S3 bucket would include the S3 bucket URL.',
  )
  .configure({ ref: 'RecordOutput' })

export type RecordOutput = typeof RecordOutputSchema.infer

export const RecordOutputsSchema = type(RecordOutputSchema)
  .array()
  .configure({ ref: 'RecordOutputs' })

export type RecordOutputs = typeof RecordOutputsSchema.infer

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
}).configure({ ref: 'DescribeRecordOutput' })

export type DescribeRecordOutput = typeof DescribeRecordOutputSchema.infer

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
}).configure({ ref: 'DescribeRecordInput' })

export type DescribeRecordInput = typeof DescribeRecordInputSchema.infer

export const DescribeServiceActionOutputSchema = type({
  'ServiceActionDetail?': type(ServiceActionDetailSchema).and(
    type('unknown').describe('Detailed information about the self-service action.'),
  ),
}).configure({ ref: 'DescribeServiceActionOutput' })

export type DescribeServiceActionOutput = typeof DescribeServiceActionOutputSchema.infer

export const DescribeServiceActionInputSchema = type({
  Id: type(IdSchema).and(type('unknown').describe('The self-service action identifier.')),
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'DescribeServiceActionInput' })

export type DescribeServiceActionInput = typeof DescribeServiceActionInputSchema.infer

export const ExecutionParameterKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'ExecutionParameterKey' })

export type ExecutionParameterKey = typeof ExecutionParameterKeySchema.infer

export const ExecutionParameterTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'ExecutionParameterType' })

export type ExecutionParameterType = typeof ExecutionParameterTypeSchema.infer

export const ExecutionParameterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'ExecutionParameterValue' })

export type ExecutionParameterValue = typeof ExecutionParameterValueSchema.infer

export const ExecutionParameterValueListSchema = type(type(ExecutionParameterValueSchema).array())
  .and(type('0 <= unknown[] <= 25'))
  .configure({ ref: 'ExecutionParameterValueList' })

export type ExecutionParameterValueList = typeof ExecutionParameterValueListSchema.infer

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
})
  .describe(
    'Details of an execution parameter value that is passed to a self-service action when executed on a provisioned product.',
  )
  .configure({ ref: 'ExecutionParameter' })

export type ExecutionParameter = typeof ExecutionParameterSchema.infer

export const ExecutionParametersSchema = type(ExecutionParameterSchema)
  .array()
  .configure({ ref: 'ExecutionParameters' })

export type ExecutionParameters = typeof ExecutionParametersSchema.infer

export const DescribeServiceActionExecutionParametersOutputSchema = type({
  'ServiceActionParameters?': type(ExecutionParametersSchema).and(
    type('unknown').describe('The parameters of the self-service action.'),
  ),
}).configure({ ref: 'DescribeServiceActionExecutionParametersOutput' })

export type DescribeServiceActionExecutionParametersOutput =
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
}).configure({ ref: 'DescribeServiceActionExecutionParametersInput' })

export type DescribeServiceActionExecutionParametersInput =
  typeof DescribeServiceActionExecutionParametersInputSchema.infer

export const DescribeTagOptionOutputSchema = type({
  'TagOptionDetail?': type(TagOptionDetailSchema).and(
    type('unknown').describe('Information about the TagOption.'),
  ),
}).configure({ ref: 'DescribeTagOptionOutput' })

export type DescribeTagOptionOutput = typeof DescribeTagOptionOutputSchema.infer

export const DescribeTagOptionInputSchema = type({
  Id: type(TagOptionIdSchema).and(type('unknown').describe('The TagOption identifier.')),
}).configure({ ref: 'DescribeTagOptionInput' })

export type DescribeTagOptionInput = typeof DescribeTagOptionInputSchema.infer

export const DisableAWSOrganizationsAccessOutputSchema = type({}).configure({
  ref: 'DisableAWSOrganizationsAccessOutput',
})

export type DisableAWSOrganizationsAccessOutput =
  typeof DisableAWSOrganizationsAccessOutputSchema.infer

export const DisableAWSOrganizationsAccessInputSchema = type({}).configure({
  ref: 'DisableAWSOrganizationsAccessInput',
})

export type DisableAWSOrganizationsAccessInput =
  typeof DisableAWSOrganizationsAccessInputSchema.infer

export const DisassociateBudgetFromResourceOutputSchema = type({}).configure({
  ref: 'DisassociateBudgetFromResourceOutput',
})

export type DisassociateBudgetFromResourceOutput =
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
}).configure({ ref: 'DisassociateBudgetFromResourceInput' })

export type DisassociateBudgetFromResourceInput =
  typeof DisassociateBudgetFromResourceInputSchema.infer

export const DisassociatePrincipalFromPortfolioOutputSchema = type({}).configure({
  ref: 'DisassociatePrincipalFromPortfolioOutput',
})

export type DisassociatePrincipalFromPortfolioOutput =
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
}).configure({ ref: 'DisassociatePrincipalFromPortfolioInput' })

export type DisassociatePrincipalFromPortfolioInput =
  typeof DisassociatePrincipalFromPortfolioInputSchema.infer

export const DisassociateProductFromPortfolioOutputSchema = type({}).configure({
  ref: 'DisassociateProductFromPortfolioOutput',
})

export type DisassociateProductFromPortfolioOutput =
  typeof DisassociateProductFromPortfolioOutputSchema.infer

export const DisassociateProductFromPortfolioInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  ProductId: type(IdSchema).and(type('unknown').describe('The product identifier.')),
  PortfolioId: type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
}).configure({ ref: 'DisassociateProductFromPortfolioInput' })

export type DisassociateProductFromPortfolioInput =
  typeof DisassociateProductFromPortfolioInputSchema.infer

export const DisassociateServiceActionFromProvisioningArtifactOutputSchema = type({}).configure({
  ref: 'DisassociateServiceActionFromProvisioningArtifactOutput',
})

export type DisassociateServiceActionFromProvisioningArtifactOutput =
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
}).configure({ ref: 'DisassociateServiceActionFromProvisioningArtifactInput' })

export type DisassociateServiceActionFromProvisioningArtifactInput =
  typeof DisassociateServiceActionFromProvisioningArtifactInputSchema.infer

export const DisassociateTagOptionFromResourceOutputSchema = type({}).configure({
  ref: 'DisassociateTagOptionFromResourceOutput',
})

export type DisassociateTagOptionFromResourceOutput =
  typeof DisassociateTagOptionFromResourceOutputSchema.infer

export const DisassociateTagOptionFromResourceInputSchema = type({
  ResourceId: type(ResourceIdSchema).and(type('unknown').describe('The resource identifier.')),
  TagOptionId: type(TagOptionIdSchema).and(type('unknown').describe('The TagOption identifier.')),
}).configure({ ref: 'DisassociateTagOptionFromResourceInput' })

export type DisassociateTagOptionFromResourceInput =
  typeof DisassociateTagOptionFromResourceInputSchema.infer

export const EnableAWSOrganizationsAccessOutputSchema = type({}).configure({
  ref: 'EnableAWSOrganizationsAccessOutput',
})

export type EnableAWSOrganizationsAccessOutput =
  typeof EnableAWSOrganizationsAccessOutputSchema.infer

export const EnableAWSOrganizationsAccessInputSchema = type({}).configure({
  ref: 'EnableAWSOrganizationsAccessInput',
})

export type EnableAWSOrganizationsAccessInput = typeof EnableAWSOrganizationsAccessInputSchema.infer

export const ExecuteProvisionedProductPlanOutputSchema = type({
  'RecordDetail?': type(RecordDetailSchema).and(
    type('unknown').describe('Information about the result of provisioning the product.'),
  ),
}).configure({ ref: 'ExecuteProvisionedProductPlanOutput' })

export type ExecuteProvisionedProductPlanOutput =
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
}).configure({ ref: 'ExecuteProvisionedProductPlanInput' })

export type ExecuteProvisionedProductPlanInput =
  typeof ExecuteProvisionedProductPlanInputSchema.infer

export const ExecuteProvisionedProductServiceActionOutputSchema = type({
  'RecordDetail?': type(RecordDetailSchema).and(
    type('unknown').describe(
      'An object containing detailed information about the result of provisioning the product.',
    ),
  ),
}).configure({ ref: 'ExecuteProvisionedProductServiceActionOutput' })

export type ExecuteProvisionedProductServiceActionOutput =
  typeof ExecuteProvisionedProductServiceActionOutputSchema.infer

export const ExecutionParameterMapSchema = type({
  '[string]': ExecutionParameterValueListSchema,
}).configure({ ref: 'ExecutionParameterMap' })

export type ExecutionParameterMap = typeof ExecutionParameterMapSchema.infer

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
}).configure({ ref: 'ExecuteProvisionedProductServiceActionInput' })

export type ExecuteProvisionedProductServiceActionInput =
  typeof ExecuteProvisionedProductServiceActionInputSchema.infer

export const AccessStatusSchema = type("'ENABLED' | 'UNDER_CHANGE' | 'DISABLED'").configure({
  ref: 'AccessStatus',
})

export type AccessStatus = typeof AccessStatusSchema.infer

export const GetAWSOrganizationsAccessStatusOutputSchema = type({
  'AccessStatus?': type(AccessStatusSchema).and(
    type('unknown').describe('The status of the portfolio share feature.'),
  ),
}).configure({ ref: 'GetAWSOrganizationsAccessStatusOutput' })

export type GetAWSOrganizationsAccessStatusOutput =
  typeof GetAWSOrganizationsAccessStatusOutputSchema.infer

export const GetAWSOrganizationsAccessStatusInputSchema = type({}).configure({
  ref: 'GetAWSOrganizationsAccessStatusInput',
})

export type GetAWSOrganizationsAccessStatusInput =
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
}).configure({ ref: 'GetProvisionedProductOutputsOutput' })

export type GetProvisionedProductOutputsOutput =
  typeof GetProvisionedProductOutputsOutputSchema.infer

export const OutputKeysSchema = type(type(OutputKeySchema).array())
  .and(type('unknown[] <= 60'))
  .configure({ ref: 'OutputKeys' })

export type OutputKeys = typeof OutputKeysSchema.infer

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
}).configure({ ref: 'GetProvisionedProductOutputsInput' })

export type GetProvisionedProductOutputsInput = typeof GetProvisionedProductOutputsInputSchema.infer

export const ImportAsProvisionedProductOutputSchema = type({
  'RecordDetail?': RecordDetailSchema,
}).configure({ ref: 'ImportAsProvisionedProductOutput' })

export type ImportAsProvisionedProductOutput = typeof ImportAsProvisionedProductOutputSchema.infer

export const PhysicalIdSchema = type('string').configure({ ref: 'PhysicalId' })

export type PhysicalId = typeof PhysicalIdSchema.infer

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
}).configure({ ref: 'ImportAsProvisionedProductInput' })

export type ImportAsProvisionedProductInput = typeof ImportAsProvisionedProductInputSchema.infer

export const PortfolioDetailsSchema = type(PortfolioDetailSchema)
  .array()
  .configure({ ref: 'PortfolioDetails' })

export type PortfolioDetails = typeof PortfolioDetailsSchema.infer

export const ListAcceptedPortfolioSharesOutputSchema = type({
  'PortfolioDetails?': type(PortfolioDetailsSchema).and(
    type('unknown').describe('Information about the portfolios.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
}).configure({ ref: 'ListAcceptedPortfolioSharesOutput' })

export type ListAcceptedPortfolioSharesOutput = typeof ListAcceptedPortfolioSharesOutputSchema.infer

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
}).configure({ ref: 'ListAcceptedPortfolioSharesInput' })

export type ListAcceptedPortfolioSharesInput = typeof ListAcceptedPortfolioSharesInputSchema.infer

export const ListBudgetsForResourceOutputSchema = type({
  'Budgets?': type(BudgetsSchema).and(
    type('unknown').describe('Information about the associated budgets.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
}).configure({ ref: 'ListBudgetsForResourceOutput' })

export type ListBudgetsForResourceOutput = typeof ListBudgetsForResourceOutputSchema.infer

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
}).configure({ ref: 'ListBudgetsForResourceInput' })

export type ListBudgetsForResourceInput = typeof ListBudgetsForResourceInputSchema.infer

export const ConstraintDetailsSchema = type(ConstraintDetailSchema)
  .array()
  .configure({ ref: 'ConstraintDetails' })

export type ConstraintDetails = typeof ConstraintDetailsSchema.infer

export const ListConstraintsForPortfolioOutputSchema = type({
  'ConstraintDetails?': type(ConstraintDetailsSchema).and(
    type('unknown').describe('Information about the constraints.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
}).configure({ ref: 'ListConstraintsForPortfolioOutput' })

export type ListConstraintsForPortfolioOutput = typeof ListConstraintsForPortfolioOutputSchema.infer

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
}).configure({ ref: 'ListConstraintsForPortfolioInput' })

export type ListConstraintsForPortfolioInput = typeof ListConstraintsForPortfolioInputSchema.infer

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
})
  .describe('Summary information about a product path for a user.')
  .configure({ ref: 'LaunchPathSummary' })

export type LaunchPathSummary = typeof LaunchPathSummarySchema.infer

export const LaunchPathSummariesSchema = type(LaunchPathSummarySchema)
  .array()
  .configure({ ref: 'LaunchPathSummaries' })

export type LaunchPathSummaries = typeof LaunchPathSummariesSchema.infer

export const ListLaunchPathsOutputSchema = type({
  'LaunchPathSummaries?': type(LaunchPathSummariesSchema).and(
    type('unknown').describe('Information about the launch path.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
}).configure({ ref: 'ListLaunchPathsOutput' })

export type ListLaunchPathsOutput = typeof ListLaunchPathsOutputSchema.infer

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
}).configure({ ref: 'ListLaunchPathsInput' })

export type ListLaunchPathsInput = typeof ListLaunchPathsInputSchema.infer

export const OrganizationNodesSchema = type(OrganizationNodeSchema)
  .array()
  .configure({ ref: 'OrganizationNodes' })

export type OrganizationNodes = typeof OrganizationNodesSchema.infer

export const ListOrganizationPortfolioAccessOutputSchema = type({
  'OrganizationNodes?': type(OrganizationNodesSchema).and(
    type('unknown').describe('Displays information about the organization nodes.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
}).configure({ ref: 'ListOrganizationPortfolioAccessOutput' })

export type ListOrganizationPortfolioAccessOutput =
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
}).configure({ ref: 'ListOrganizationPortfolioAccessInput' })

export type ListOrganizationPortfolioAccessInput =
  typeof ListOrganizationPortfolioAccessInputSchema.infer

export const AccountIdsSchema = type(AccountIdSchema).array().configure({ ref: 'AccountIds' })

export type AccountIds = typeof AccountIdsSchema.infer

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
}).configure({ ref: 'ListPortfolioAccessOutput' })

export type ListPortfolioAccessOutput = typeof ListPortfolioAccessOutputSchema.infer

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
}).configure({ ref: 'ListPortfolioAccessInput' })

export type ListPortfolioAccessInput = typeof ListPortfolioAccessInputSchema.infer

export const ListPortfoliosOutputSchema = type({
  'PortfolioDetails?': type(PortfolioDetailsSchema).and(
    type('unknown').describe('Information about the portfolios.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
}).configure({ ref: 'ListPortfoliosOutput' })

export type ListPortfoliosOutput = typeof ListPortfoliosOutputSchema.infer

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
}).configure({ ref: 'ListPortfoliosInput' })

export type ListPortfoliosInput = typeof ListPortfoliosInputSchema.infer

export const ListPortfoliosForProductOutputSchema = type({
  'PortfolioDetails?': type(PortfolioDetailsSchema).and(
    type('unknown').describe('Information about the portfolios.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
}).configure({ ref: 'ListPortfoliosForProductOutput' })

export type ListPortfoliosForProductOutput = typeof ListPortfoliosForProductOutputSchema.infer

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
}).configure({ ref: 'ListPortfoliosForProductInput' })

export type ListPortfoliosForProductInput = typeof ListPortfoliosForProductInputSchema.infer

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
})
  .describe('Information about a principal.')
  .configure({ ref: 'Principal' })

export type Principal = typeof PrincipalSchema.infer

export const PrincipalsSchema = type(PrincipalSchema).array().configure({ ref: 'Principals' })

export type Principals = typeof PrincipalsSchema.infer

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
}).configure({ ref: 'ListPrincipalsForPortfolioOutput' })

export type ListPrincipalsForPortfolioOutput = typeof ListPrincipalsForPortfolioOutputSchema.infer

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
}).configure({ ref: 'ListPrincipalsForPortfolioInput' })

export type ListPrincipalsForPortfolioInput = typeof ListPrincipalsForPortfolioInputSchema.infer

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
})
  .describe('Summary information about a plan.')
  .configure({ ref: 'ProvisionedProductPlanSummary' })

export type ProvisionedProductPlanSummary = typeof ProvisionedProductPlanSummarySchema.infer

export const ProvisionedProductPlansSchema = type(ProvisionedProductPlanSummarySchema)
  .array()
  .configure({ ref: 'ProvisionedProductPlans' })

export type ProvisionedProductPlans = typeof ProvisionedProductPlansSchema.infer

export const ListProvisionedProductPlansOutputSchema = type({
  'ProvisionedProductPlans?': type(ProvisionedProductPlansSchema).and(
    type('unknown').describe('Information about the plans.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
}).configure({ ref: 'ListProvisionedProductPlansOutput' })

export type ListProvisionedProductPlansOutput = typeof ListProvisionedProductPlansOutputSchema.infer

export const AccessLevelFilterKeySchema = type("'Account' | 'Role' | 'User'").configure({
  ref: 'AccessLevelFilterKey',
})

export type AccessLevelFilterKey = typeof AccessLevelFilterKeySchema.infer

export const AccessLevelFilterValueSchema = type('string').configure({
  ref: 'AccessLevelFilterValue',
})

export type AccessLevelFilterValue = typeof AccessLevelFilterValueSchema.infer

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
})
  .describe('The access level to use to filter results.')
  .configure({ ref: 'AccessLevelFilter' })

export type AccessLevelFilter = typeof AccessLevelFilterSchema.infer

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
}).configure({ ref: 'ListProvisionedProductPlansInput' })

export type ListProvisionedProductPlansInput = typeof ListProvisionedProductPlansInputSchema.infer

export const ProvisioningArtifactDetailsSchema = type(ProvisioningArtifactDetailSchema)
  .array()
  .configure({ ref: 'ProvisioningArtifactDetails' })

export type ProvisioningArtifactDetails = typeof ProvisioningArtifactDetailsSchema.infer

export const ListProvisioningArtifactsOutputSchema = type({
  'ProvisioningArtifactDetails?': type(ProvisioningArtifactDetailsSchema).and(
    type('unknown').describe('Information about the provisioning artifacts.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
}).configure({ ref: 'ListProvisioningArtifactsOutput' })

export type ListProvisioningArtifactsOutput = typeof ListProvisioningArtifactsOutputSchema.infer

export const ListProvisioningArtifactsInputSchema = type({
  'AcceptLanguage?': type(AcceptLanguageSchema).and(
    type('unknown').describe(
      '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
    ),
  ),
  ProductId: type(IdSchema).and(type('unknown').describe('The product identifier.')),
}).configure({ ref: 'ListProvisioningArtifactsInput' })

export type ListProvisioningArtifactsInput = typeof ListProvisioningArtifactsInputSchema.infer

export const ProvisioningArtifactViewSchema = type({
  'ProductViewSummary?': type(ProductViewSummarySchema).and(
    type('unknown').describe('Summary information about a product view.'),
  ),
  'ProvisioningArtifact?': type(ProvisioningArtifactSchema).and(
    type('unknown').describe(
      'Information about a provisioning artifact. A provisioning artifact is also known as a product version.',
    ),
  ),
})
  .describe(
    'An object that contains summary information about a product view and a provisioning artifact.',
  )
  .configure({ ref: 'ProvisioningArtifactView' })

export type ProvisioningArtifactView = typeof ProvisioningArtifactViewSchema.infer

export const ProvisioningArtifactViewsSchema = type(ProvisioningArtifactViewSchema)
  .array()
  .configure({ ref: 'ProvisioningArtifactViews' })

export type ProvisioningArtifactViews = typeof ProvisioningArtifactViewsSchema.infer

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
}).configure({ ref: 'ListProvisioningArtifactsForServiceActionOutput' })

export type ListProvisioningArtifactsForServiceActionOutput =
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
}).configure({ ref: 'ListProvisioningArtifactsForServiceActionInput' })

export type ListProvisioningArtifactsForServiceActionInput =
  typeof ListProvisioningArtifactsForServiceActionInputSchema.infer

export const RecordDetailsSchema = type(RecordDetailSchema)
  .array()
  .configure({ ref: 'RecordDetails' })

export type RecordDetails = typeof RecordDetailsSchema.infer

export const ListRecordHistoryOutputSchema = type({
  'RecordDetails?': type(RecordDetailsSchema).and(
    type('unknown').describe('The records, in reverse chronological order.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
}).configure({ ref: 'ListRecordHistoryOutput' })

export type ListRecordHistoryOutput = typeof ListRecordHistoryOutputSchema.infer

export const SearchFilterKeySchema = type('string').configure({ ref: 'SearchFilterKey' })

export type SearchFilterKey = typeof SearchFilterKeySchema.infer

export const SearchFilterValueSchema = type('string').configure({ ref: 'SearchFilterValue' })

export type SearchFilterValue = typeof SearchFilterValueSchema.infer

export const ListRecordHistorySearchFilterSchema = type({
  'Key?': type(SearchFilterKeySchema).and(
    type('unknown').describe(
      '<p>The filter key.</p> <ul> <li> <p> <code>product</code> - Filter results based on the specified product identifier.</p> </li> <li> <p> <code>provisionedproduct</code> - Filter results based on the provisioned product identifier.</p> </li> </ul>',
    ),
  ),
  'Value?': type(SearchFilterValueSchema).and(type('unknown').describe('The filter value.')),
})
  .describe('The search filter to use when listing history records.')
  .configure({ ref: 'ListRecordHistorySearchFilter' })

export type ListRecordHistorySearchFilter = typeof ListRecordHistorySearchFilterSchema.infer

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
}).configure({ ref: 'ListRecordHistoryInput' })

export type ListRecordHistoryInput = typeof ListRecordHistoryInputSchema.infer

export const ResourceDetailIdSchema = type('string').configure({ ref: 'ResourceDetailId' })

export type ResourceDetailId = typeof ResourceDetailIdSchema.infer

export const ResourceDetailARNSchema = type('string').configure({ ref: 'ResourceDetailARN' })

export type ResourceDetailARN = typeof ResourceDetailARNSchema.infer

export const ResourceDetailNameSchema = type('string').configure({ ref: 'ResourceDetailName' })

export type ResourceDetailName = typeof ResourceDetailNameSchema.infer

export const ResourceDetailDescriptionSchema = type('string').configure({
  ref: 'ResourceDetailDescription',
})

export type ResourceDetailDescription = typeof ResourceDetailDescriptionSchema.infer

export const ResourceDetailCreatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'ResourceDetailCreatedTime' })

export type ResourceDetailCreatedTime = typeof ResourceDetailCreatedTimeSchema.infer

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
})
  .describe('Information about a resource.')
  .configure({ ref: 'ResourceDetail' })

export type ResourceDetail = typeof ResourceDetailSchema.infer

export const ResourceDetailsSchema = type(ResourceDetailSchema)
  .array()
  .configure({ ref: 'ResourceDetails' })

export type ResourceDetails = typeof ResourceDetailsSchema.infer

export const ListResourcesForTagOptionOutputSchema = type({
  'ResourceDetails?': type(ResourceDetailsSchema).and(
    type('unknown').describe('Information about the resources.'),
  ),
  'PageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token for the next set of results. To retrieve the first set of results, use null.',
    ),
  ),
}).configure({ ref: 'ListResourcesForTagOptionOutput' })

export type ListResourcesForTagOptionOutput = typeof ListResourcesForTagOptionOutputSchema.infer

export const ResourceTypeSchema = type('string').configure({ ref: 'ResourceType' })

export type ResourceType = typeof ResourceTypeSchema.infer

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
}).configure({ ref: 'ListResourcesForTagOptionInput' })

export type ListResourcesForTagOptionInput = typeof ListResourcesForTagOptionInputSchema.infer

export const ServiceActionSummariesSchema = type(ServiceActionSummarySchema)
  .array()
  .configure({ ref: 'ServiceActionSummaries' })

export type ServiceActionSummaries = typeof ServiceActionSummariesSchema.infer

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
}).configure({ ref: 'ListServiceActionsOutput' })

export type ListServiceActionsOutput = typeof ListServiceActionsOutputSchema.infer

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
}).configure({ ref: 'ListServiceActionsInput' })

export type ListServiceActionsInput = typeof ListServiceActionsInputSchema.infer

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
}).configure({ ref: 'ListServiceActionsForProvisioningArtifactOutput' })

export type ListServiceActionsForProvisioningArtifactOutput =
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
}).configure({ ref: 'ListServiceActionsForProvisioningArtifactInput' })

export type ListServiceActionsForProvisioningArtifactInput =
  typeof ListServiceActionsForProvisioningArtifactInputSchema.infer

export const StackInstanceStatusSchema = type("'CURRENT' | 'OUTDATED' | 'INOPERABLE'").configure({
  ref: 'StackInstanceStatus',
})

export type StackInstanceStatus = typeof StackInstanceStatusSchema.infer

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
})
  .describe(
    "An CloudFormation stack, in a specific account and Region, that's part of a stack set operation. A stack instance is a reference to an attempted or actual stack in a given account within a given Region. A stack instance can exist without a stack—for example, if the stack couldn't be created for some reason. A stack instance is associated with only one stack set. Each stack instance contains the ID of its associated stack set, as well as the ID of the actual stack and the stack status. ",
  )
  .configure({ ref: 'StackInstance' })

export type StackInstance = typeof StackInstanceSchema.infer

export const StackInstancesSchema = type(StackInstanceSchema)
  .array()
  .configure({ ref: 'StackInstances' })

export type StackInstances = typeof StackInstancesSchema.infer

export const ListStackInstancesForProvisionedProductOutputSchema = type({
  'StackInstances?': type(StackInstancesSchema).and(
    type('unknown').describe('List of stack instances.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
}).configure({ ref: 'ListStackInstancesForProvisionedProductOutput' })

export type ListStackInstancesForProvisionedProductOutput =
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
}).configure({ ref: 'ListStackInstancesForProvisionedProductInput' })

export type ListStackInstancesForProvisionedProductInput =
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
}).configure({ ref: 'ListTagOptionsOutput' })

export type ListTagOptionsOutput = typeof ListTagOptionsOutputSchema.infer

export const ListTagOptionsFiltersSchema = type({
  'Key?': type(TagOptionKeySchema).and(type('unknown').describe('The TagOption key.')),
  'Value?': type(TagOptionValueSchema).and(type('unknown').describe('The TagOption value.')),
  'Active?': type(TagOptionActiveSchema).and(type('unknown').describe('The active state.')),
})
  .describe('Filters to use when listing TagOptions.')
  .configure({ ref: 'ListTagOptionsFilters' })

export type ListTagOptionsFilters = typeof ListTagOptionsFiltersSchema.infer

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
}).configure({ ref: 'ListTagOptionsInput' })

export type ListTagOptionsInput = typeof ListTagOptionsInputSchema.infer

export const NotifyProvisionProductEngineWorkflowResultOutputSchema = type({}).configure({
  ref: 'NotifyProvisionProductEngineWorkflowResultOutput',
})

export type NotifyProvisionProductEngineWorkflowResultOutput =
  typeof NotifyProvisionProductEngineWorkflowResultOutputSchema.infer

export const EngineWorkflowTokenSchema = type('string')
  .and(/[0-9A-Za-z+\/=]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
  .configure({ ref: 'EngineWorkflowToken' })

export type EngineWorkflowToken = typeof EngineWorkflowTokenSchema.infer

export const EngineWorkflowStatusSchema = type("'SUCCEEDED' | 'FAILED'").configure({
  ref: 'EngineWorkflowStatus',
})

export type EngineWorkflowStatus = typeof EngineWorkflowStatusSchema.infer

export const EngineWorkflowFailureReasonSchema = type('string')
  .and(/[\u0009\u000a\u000d\u0020-\uD7FF\uE000-\uFFFD]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'EngineWorkflowFailureReason' })

export type EngineWorkflowFailureReason = typeof EngineWorkflowFailureReasonSchema.infer

export const UniqueTagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'UniqueTagKey' })

export type UniqueTagKey = typeof UniqueTagKeySchema.infer

export const UniqueTagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'UniqueTagValue' })

export type UniqueTagValue = typeof UniqueTagValueSchema.infer

export const UniqueTagResourceIdentifierSchema = type({
  'Key?': type(UniqueTagKeySchema).and(
    type('unknown').describe(" A unique key that's attached to a resource. "),
  ),
  'Value?': type(UniqueTagValueSchema).and(
    type('unknown').describe(" A unique value that's attached to a resource. "),
  ),
})
  .describe(' The unique key-value pair for a tag that identifies provisioned product resources. ')
  .configure({ ref: 'UniqueTagResourceIdentifier' })

export type UniqueTagResourceIdentifier = typeof UniqueTagResourceIdentifierSchema.infer

export const EngineWorkflowResourceIdentifierSchema = type({
  'UniqueTag?': type(UniqueTagResourceIdentifierSchema).and(
    type('unknown').describe(
      ' The unique key-value pair for a tag that identifies provisioned product resources. ',
    ),
  ),
})
  .describe(' The ID for the provisioned product resources that are part of a resource group. ')
  .configure({ ref: 'EngineWorkflowResourceIdentifier' })

export type EngineWorkflowResourceIdentifier = typeof EngineWorkflowResourceIdentifierSchema.infer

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
}).configure({ ref: 'NotifyProvisionProductEngineWorkflowResultInput' })

export type NotifyProvisionProductEngineWorkflowResultInput =
  typeof NotifyProvisionProductEngineWorkflowResultInputSchema.infer

export const NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema = type({}).configure(
  { ref: 'NotifyTerminateProvisionedProductEngineWorkflowResultOutput' },
)

export type NotifyTerminateProvisionedProductEngineWorkflowResultOutput =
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
}).configure({ ref: 'NotifyTerminateProvisionedProductEngineWorkflowResultInput' })

export type NotifyTerminateProvisionedProductEngineWorkflowResultInput =
  typeof NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema.infer

export const NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema = type({}).configure({
  ref: 'NotifyUpdateProvisionedProductEngineWorkflowResultOutput',
})

export type NotifyUpdateProvisionedProductEngineWorkflowResultOutput =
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
}).configure({ ref: 'NotifyUpdateProvisionedProductEngineWorkflowResultInput' })

export type NotifyUpdateProvisionedProductEngineWorkflowResultInput =
  typeof NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema.infer

export const ProvisionProductOutputSchema = type({
  'RecordDetail?': type(RecordDetailSchema).and(
    type('unknown').describe('Information about the result of provisioning the product.'),
  ),
}).configure({ ref: 'ProvisionProductOutput' })

export type ProvisionProductOutput = typeof ProvisionProductOutputSchema.infer

export const ProvisioningParameterSchema = type({
  'Key?': type(ParameterKeySchema).and(type('unknown').describe('The parameter key.')),
  'Value?': type(ParameterValueSchema).and(type('unknown').describe('The parameter value.')),
})
  .describe('Information about a parameter used to provision a product.')
  .configure({ ref: 'ProvisioningParameter' })

export type ProvisioningParameter = typeof ProvisioningParameterSchema.infer

export const ProvisioningParametersSchema = type(ProvisioningParameterSchema)
  .array()
  .configure({ ref: 'ProvisioningParameters' })

export type ProvisioningParameters = typeof ProvisioningParametersSchema.infer

export const StackSetFailureToleranceCountSchema = type('number.integer >= 0').configure({
  ref: 'StackSetFailureToleranceCount',
})

export type StackSetFailureToleranceCount = typeof StackSetFailureToleranceCountSchema.infer

export const StackSetFailureTolerancePercentageSchema = type(
  'number.integer >= 0 & number.integer <= 100',
).configure({ ref: 'StackSetFailureTolerancePercentage' })

export type StackSetFailureTolerancePercentage =
  typeof StackSetFailureTolerancePercentageSchema.infer

export const StackSetMaxConcurrencyCountSchema = type('number.integer >= 1').configure({
  ref: 'StackSetMaxConcurrencyCount',
})

export type StackSetMaxConcurrencyCount = typeof StackSetMaxConcurrencyCountSchema.infer

export const StackSetMaxConcurrencyPercentageSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'StackSetMaxConcurrencyPercentage' })

export type StackSetMaxConcurrencyPercentage = typeof StackSetMaxConcurrencyPercentageSchema.infer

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
})
  .describe(
    '<p>The user-defined preferences that will be applied when updating a provisioned product. Not all preferences are applicable to all provisioned product type</p> <p>One or more Amazon Web Services accounts that will have access to the provisioned product.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The Amazon Web Services accounts specified should be within the list of accounts in the <code>STACKSET</code> constraint. To get the list of accounts in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all accounts from the <code>STACKSET</code> constraint.</p>',
  )
  .configure({ ref: 'ProvisioningPreferences' })

export type ProvisioningPreferences = typeof ProvisioningPreferencesSchema.infer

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
}).configure({ ref: 'ProvisionProductInput' })

export type ProvisionProductInput = typeof ProvisionProductInputSchema.infer

export const RejectPortfolioShareOutputSchema = type({}).configure({
  ref: 'RejectPortfolioShareOutput',
})

export type RejectPortfolioShareOutput = typeof RejectPortfolioShareOutputSchema.infer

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
}).configure({ ref: 'RejectPortfolioShareInput' })

export type RejectPortfolioShareInput = typeof RejectPortfolioShareInputSchema.infer

export const ProvisionedProductDetailsSchema = type(ProvisionedProductDetailSchema)
  .array()
  .configure({ ref: 'ProvisionedProductDetails' })

export type ProvisionedProductDetails = typeof ProvisionedProductDetailsSchema.infer

export const ScanProvisionedProductsOutputSchema = type({
  'ProvisionedProducts?': type(ProvisionedProductDetailsSchema).and(
    type('unknown').describe('Information about the provisioned products.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
}).configure({ ref: 'ScanProvisionedProductsOutput' })

export type ScanProvisionedProductsOutput = typeof ScanProvisionedProductsOutputSchema.infer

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
}).configure({ ref: 'ScanProvisionedProductsInput' })

export type ScanProvisionedProductsInput = typeof ScanProvisionedProductsInputSchema.infer

export const ProductViewSummariesSchema = type(ProductViewSummarySchema)
  .array()
  .configure({ ref: 'ProductViewSummaries' })

export type ProductViewSummaries = typeof ProductViewSummariesSchema.infer

export const AttributeValueSchema = type('string').configure({ ref: 'AttributeValue' })

export type AttributeValue = typeof AttributeValueSchema.infer

export const ApproximateCountSchema = type('number.integer').configure({ ref: 'ApproximateCount' })

export type ApproximateCount = typeof ApproximateCountSchema.infer

export const ProductViewAggregationValueSchema = type({
  'Value?': type(AttributeValueSchema).and(
    type('unknown').describe('The value of the product view aggregation.'),
  ),
  'ApproximateCount?': type(ApproximateCountSchema).and(
    type('unknown').describe('An approximate count of the products that match the value.'),
  ),
})
  .describe(
    'A single product view aggregation value/count pair, containing metadata about each product to which the calling user has access.',
  )
  .configure({ ref: 'ProductViewAggregationValue' })

export type ProductViewAggregationValue = typeof ProductViewAggregationValueSchema.infer

export const ProductViewAggregationValuesSchema = type(ProductViewAggregationValueSchema)
  .array()
  .configure({ ref: 'ProductViewAggregationValues' })

export type ProductViewAggregationValues = typeof ProductViewAggregationValuesSchema.infer

export const ProductViewAggregationsSchema = type({
  '[string]': ProductViewAggregationValuesSchema,
}).configure({ ref: 'ProductViewAggregations' })

export type ProductViewAggregations = typeof ProductViewAggregationsSchema.infer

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
}).configure({ ref: 'SearchProductsOutput' })

export type SearchProductsOutput = typeof SearchProductsOutputSchema.infer

export const ProductViewFilterValueSchema = type('string').configure({
  ref: 'ProductViewFilterValue',
})

export type ProductViewFilterValue = typeof ProductViewFilterValueSchema.infer

export const ProductViewFilterValuesSchema = type(ProductViewFilterValueSchema)
  .array()
  .configure({ ref: 'ProductViewFilterValues' })

export type ProductViewFilterValues = typeof ProductViewFilterValuesSchema.infer

export const ProductViewFiltersSchema = type({
  '[string]': ProductViewFilterValuesSchema,
}).configure({ ref: 'ProductViewFilters' })

export type ProductViewFilters = typeof ProductViewFiltersSchema.infer

export const ProductViewSortBySchema = type("'Title' | 'VersionCount' | 'CreationDate'").configure({
  ref: 'ProductViewSortBy',
})

export type ProductViewSortBy = typeof ProductViewSortBySchema.infer

export const SortOrderSchema = type("'ASCENDING' | 'DESCENDING'").configure({ ref: 'SortOrder' })

export type SortOrder = typeof SortOrderSchema.infer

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
}).configure({ ref: 'SearchProductsInput' })

export type SearchProductsInput = typeof SearchProductsInputSchema.infer

export const ProductViewDetailsSchema = type(ProductViewDetailSchema)
  .array()
  .configure({ ref: 'ProductViewDetails' })

export type ProductViewDetails = typeof ProductViewDetailsSchema.infer

export const SearchProductsAsAdminOutputSchema = type({
  'ProductViewDetails?': type(ProductViewDetailsSchema).and(
    type('unknown').describe('Information about the product views.'),
  ),
  'NextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
    ),
  ),
}).configure({ ref: 'SearchProductsAsAdminOutput' })

export type SearchProductsAsAdminOutput = typeof SearchProductsAsAdminOutputSchema.infer

export const ProductSourceSchema = type("'ACCOUNT'").configure({ ref: 'ProductSource' })

export type ProductSource = typeof ProductSourceSchema.infer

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
}).configure({ ref: 'SearchProductsAsAdminInput' })

export type SearchProductsAsAdminInput = typeof SearchProductsAsAdminInputSchema.infer

export const UserArnSchema = type('string').configure({ ref: 'UserArn' })

export type UserArn = typeof UserArnSchema.infer

export const UserArnSessionSchema = type('string').configure({ ref: 'UserArnSession' })

export type UserArnSession = typeof UserArnSessionSchema.infer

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
})
  .describe('Information about a provisioned product.')
  .configure({ ref: 'ProvisionedProductAttribute' })

export type ProvisionedProductAttribute = typeof ProvisionedProductAttributeSchema.infer

export const ProvisionedProductAttributesSchema = type(ProvisionedProductAttributeSchema)
  .array()
  .configure({ ref: 'ProvisionedProductAttributes' })

export type ProvisionedProductAttributes = typeof ProvisionedProductAttributesSchema.infer

export const TotalResultsCountSchema = type('number.integer').configure({
  ref: 'TotalResultsCount',
})

export type TotalResultsCount = typeof TotalResultsCountSchema.infer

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
}).configure({ ref: 'SearchProvisionedProductsOutput' })

export type SearchProvisionedProductsOutput = typeof SearchProvisionedProductsOutputSchema.infer

export const ProvisionedProductViewFilterValueSchema = type('string').configure({
  ref: 'ProvisionedProductViewFilterValue',
})

export type ProvisionedProductViewFilterValue = typeof ProvisionedProductViewFilterValueSchema.infer

export const ProvisionedProductViewFilterValuesSchema = type(
  ProvisionedProductViewFilterValueSchema,
)
  .array()
  .configure({ ref: 'ProvisionedProductViewFilterValues' })

export type ProvisionedProductViewFilterValues =
  typeof ProvisionedProductViewFilterValuesSchema.infer

export const ProvisionedProductFiltersSchema = type({
  '[string]': ProvisionedProductViewFilterValuesSchema,
}).configure({ ref: 'ProvisionedProductFilters' })

export type ProvisionedProductFilters = typeof ProvisionedProductFiltersSchema.infer

export const SortFieldSchema = type('string').configure({ ref: 'SortField' })

export type SortField = typeof SortFieldSchema.infer

export const SearchProvisionedProductsPageSizeSchema = type(
  'number.integer >= 0 & number.integer <= 100',
).configure({ ref: 'SearchProvisionedProductsPageSize' })

export type SearchProvisionedProductsPageSize = typeof SearchProvisionedProductsPageSizeSchema.infer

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
}).configure({ ref: 'SearchProvisionedProductsInput' })

export type SearchProvisionedProductsInput = typeof SearchProvisionedProductsInputSchema.infer

export const TerminateProvisionedProductOutputSchema = type({
  'RecordDetail?': type(RecordDetailSchema).and(
    type('unknown').describe('Information about the result of this request.'),
  ),
}).configure({ ref: 'TerminateProvisionedProductOutput' })

export type TerminateProvisionedProductOutput = typeof TerminateProvisionedProductOutputSchema.infer

export const RetainPhysicalResourcesSchema = type('boolean').configure({
  ref: 'RetainPhysicalResources',
})

export type RetainPhysicalResources = typeof RetainPhysicalResourcesSchema.infer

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
}).configure({ ref: 'TerminateProvisionedProductInput' })

export type TerminateProvisionedProductInput = typeof TerminateProvisionedProductInputSchema.infer

export const UpdateConstraintOutputSchema = type({
  'ConstraintDetail?': type(ConstraintDetailSchema).and(
    type('unknown').describe('Information about the constraint.'),
  ),
  'ConstraintParameters?': type(ConstraintParametersSchema).and(
    type('unknown').describe('The constraint parameters.'),
  ),
  'Status?': type(StatusSchema).and(type('unknown').describe('The status of the current request.')),
}).configure({ ref: 'UpdateConstraintOutput' })

export type UpdateConstraintOutput = typeof UpdateConstraintOutputSchema.infer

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
}).configure({ ref: 'UpdateConstraintInput' })

export type UpdateConstraintInput = typeof UpdateConstraintInputSchema.infer

export const UpdatePortfolioOutputSchema = type({
  'PortfolioDetail?': type(PortfolioDetailSchema).and(
    type('unknown').describe('Information about the portfolio.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('Information about the tags associated with the portfolio.'),
  ),
}).configure({ ref: 'UpdatePortfolioOutput' })

export type UpdatePortfolioOutput = typeof UpdatePortfolioOutputSchema.infer

export const TagKeysSchema = type(TagKeySchema).array().configure({ ref: 'TagKeys' })

export type TagKeys = typeof TagKeysSchema.infer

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
}).configure({ ref: 'UpdatePortfolioInput' })

export type UpdatePortfolioInput = typeof UpdatePortfolioInputSchema.infer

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
}).configure({ ref: 'UpdatePortfolioShareOutput' })

export type UpdatePortfolioShareOutput = typeof UpdatePortfolioShareOutputSchema.infer

export const NullableBooleanSchema = type('boolean').configure({ ref: 'NullableBoolean' })

export type NullableBoolean = typeof NullableBooleanSchema.infer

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
}).configure({ ref: 'UpdatePortfolioShareInput' })

export type UpdatePortfolioShareInput = typeof UpdatePortfolioShareInputSchema.infer

export const UpdateProductOutputSchema = type({
  'ProductViewDetail?': type(ProductViewDetailSchema).and(
    type('unknown').describe('Information about the product view.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('Information about the tags associated with the product.'),
  ),
}).configure({ ref: 'UpdateProductOutput' })

export type UpdateProductOutput = typeof UpdateProductOutputSchema.infer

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
}).configure({ ref: 'UpdateProductInput' })

export type UpdateProductInput = typeof UpdateProductInputSchema.infer

export const UpdateProvisionedProductOutputSchema = type({
  'RecordDetail?': type(RecordDetailSchema).and(
    type('unknown').describe('Information about the result of the request.'),
  ),
}).configure({ ref: 'UpdateProvisionedProductOutput' })

export type UpdateProvisionedProductOutput = typeof UpdateProvisionedProductOutputSchema.infer

export const StackSetOperationTypeSchema = type("'CREATE' | 'UPDATE' | 'DELETE'").configure({
  ref: 'StackSetOperationType',
})

export type StackSetOperationType = typeof StackSetOperationTypeSchema.infer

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
})
  .describe(
    'The user-defined preferences that will be applied when updating a provisioned product. Not all preferences are applicable to all provisioned product types.',
  )
  .configure({ ref: 'UpdateProvisioningPreferences' })

export type UpdateProvisioningPreferences = typeof UpdateProvisioningPreferencesSchema.infer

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
}).configure({ ref: 'UpdateProvisionedProductInput' })

export type UpdateProvisionedProductInput = typeof UpdateProvisionedProductInputSchema.infer

export const PropertyValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'PropertyValue' })

export type PropertyValue = typeof PropertyValueSchema.infer

export const ProvisionedProductPropertiesSchema = type({
  '[string]': PropertyValueSchema,
}).configure({ ref: 'ProvisionedProductProperties' })

export type ProvisionedProductProperties = typeof ProvisionedProductPropertiesSchema.infer

export const UpdateProvisionedProductPropertiesOutputSchema = type({
  'ProvisionedProductId?': type(IdSchema).and(
    type('unknown').describe('The provisioned product identifier.'),
  ),
  'ProvisionedProductProperties?': type(ProvisionedProductPropertiesSchema).and(
    type('unknown').describe('A map that contains the properties updated.'),
  ),
  'RecordId?': type(IdSchema).and(type('unknown').describe('The identifier of the record.')),
  'Status?': type(RecordStatusSchema).and(type('unknown').describe('The status of the request.')),
}).configure({ ref: 'UpdateProvisionedProductPropertiesOutput' })

export type UpdateProvisionedProductPropertiesOutput =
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
}).configure({ ref: 'UpdateProvisionedProductPropertiesInput' })

export type UpdateProvisionedProductPropertiesInput =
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
}).configure({ ref: 'UpdateProvisioningArtifactOutput' })

export type UpdateProvisioningArtifactOutput = typeof UpdateProvisioningArtifactOutputSchema.infer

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
}).configure({ ref: 'UpdateProvisioningArtifactInput' })

export type UpdateProvisioningArtifactInput = typeof UpdateProvisioningArtifactInputSchema.infer

export const UpdateServiceActionOutputSchema = type({
  'ServiceActionDetail?': type(ServiceActionDetailSchema).and(
    type('unknown').describe('Detailed information about the self-service action.'),
  ),
}).configure({ ref: 'UpdateServiceActionOutput' })

export type UpdateServiceActionOutput = typeof UpdateServiceActionOutputSchema.infer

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
}).configure({ ref: 'UpdateServiceActionInput' })

export type UpdateServiceActionInput = typeof UpdateServiceActionInputSchema.infer

export const UpdateTagOptionOutputSchema = type({
  'TagOptionDetail?': type(TagOptionDetailSchema).and(
    type('unknown').describe('Information about the TagOption.'),
  ),
}).configure({ ref: 'UpdateTagOptionOutput' })

export type UpdateTagOptionOutput = typeof UpdateTagOptionOutputSchema.infer

export const UpdateTagOptionInputSchema = type({
  Id: type(TagOptionIdSchema).and(type('unknown').describe('The TagOption identifier.')),
  'Value?': type(TagOptionValueSchema).and(type('unknown').describe('The updated value.')),
  'Active?': type(TagOptionActiveSchema).and(type('unknown').describe('The updated active state.')),
}).configure({ ref: 'UpdateTagOptionInput' })

export type UpdateTagOptionInput = typeof UpdateTagOptionInputSchema.infer

export const ProductViewAggregationTypeSchema = type('string').configure({
  ref: 'ProductViewAggregationType',
})

export type ProductViewAggregationType = typeof ProductViewAggregationTypeSchema.infer

export const ProductViewFilterBySchema = type(
  "'FullTextSearch' | 'Owner' | 'ProductType' | 'SourceProductId'",
).configure({ ref: 'ProductViewFilterBy' })

export type ProductViewFilterBy = typeof ProductViewFilterBySchema.infer

export const PropertyKeySchema = type("'OWNER' | 'LAUNCH_ROLE'").configure({ ref: 'PropertyKey' })

export type PropertyKey = typeof PropertyKeySchema.infer

export const ProvisionedProductViewFilterBySchema = type("'SearchQuery'").configure({
  ref: 'ProvisionedProductViewFilterBy',
})

export type ProvisionedProductViewFilterBy = typeof ProvisionedProductViewFilterBySchema.infer

export const ProvisioningArtifactInfoKeySchema = type('string').configure({
  ref: 'ProvisioningArtifactInfoKey',
})

export type ProvisioningArtifactInfoKey = typeof ProvisioningArtifactInfoKeySchema.infer

export const ProvisioningArtifactPropertyNameSchema = type("'Id'").configure({
  ref: 'ProvisioningArtifactPropertyName',
})

export type ProvisioningArtifactPropertyName = typeof ProvisioningArtifactPropertyNameSchema.infer

export const ServiceActionDefinitionKeySchema = type(
  "'Name' | 'Version' | 'AssumeRole' | 'Parameters'",
).configure({ ref: 'ServiceActionDefinitionKey' })

export type ServiceActionDefinitionKey = typeof ServiceActionDefinitionKeySchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
