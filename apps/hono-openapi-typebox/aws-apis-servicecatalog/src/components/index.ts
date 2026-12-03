import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AcceptPortfolioShareOutputSchema = Type.Object(
  {},
  { ref: 'AcceptPortfolioShareOutput' },
)

export type AcceptPortfolioShareOutput = Static<typeof AcceptPortfolioShareOutputSchema>

export const AcceptLanguageSchema = Type.String({ ref: 'AcceptLanguage', maxLength: 100 })

export type AcceptLanguage = Static<typeof AcceptLanguageSchema>

export const IdSchema = Type.String({
  ref: 'Id',
  pattern: '^[a-zA-Z0-9_\\-]*',
  minLength: 1,
  maxLength: 100,
})

export type Id = Static<typeof IdSchema>

export const PortfolioShareTypeSchema = Type.Union(
  [Type.Literal('IMPORTED'), Type.Literal('AWS_SERVICECATALOG'), Type.Literal('AWS_ORGANIZATIONS')],
  { ref: 'PortfolioShareType' },
)

export type PortfolioShareType = Static<typeof PortfolioShareTypeSchema>

export const AcceptPortfolioShareInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PortfolioId: Type.Intersect([IdSchema, Type.Any({ description: 'The portfolio identifier.' })]),
    PortfolioShareType: Type.Optional(
      Type.Intersect([
        PortfolioShareTypeSchema,
        Type.Any({
          description:
            '<p>The type of shared portfolios to accept. The default is to accept imported portfolios.</p> <ul> <li> <p> <code>AWS_ORGANIZATIONS</code> - Accept portfolios shared by the management account of your organization.</p> </li> <li> <p> <code>IMPORTED</code> - Accept imported portfolios.</p> </li> <li> <p> <code>AWS_SERVICECATALOG</code> - Not supported. (Throws ResourceNotFoundException.)</p> </li> </ul> <p>For example, <code>aws servicecatalog accept-portfolio-share --portfolio-id "port-2qwzkwxt3y5fk" --portfolio-share-type AWS_ORGANIZATIONS</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'AcceptPortfolioShareInput' },
)

export type AcceptPortfolioShareInput = Static<typeof AcceptPortfolioShareInputSchema>

export const InvalidParametersExceptionSchema = Type.Any({ ref: 'InvalidParametersException' })

export type InvalidParametersException = Static<typeof InvalidParametersExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const AssociateBudgetWithResourceOutputSchema = Type.Object(
  {},
  { ref: 'AssociateBudgetWithResourceOutput' },
)

export type AssociateBudgetWithResourceOutput = Static<
  typeof AssociateBudgetWithResourceOutputSchema
>

export const BudgetNameSchema = Type.String({ ref: 'BudgetName', minLength: 1, maxLength: 100 })

export type BudgetName = Static<typeof BudgetNameSchema>

export const AssociateBudgetWithResourceInputSchema = Type.Object(
  {
    BudgetName: Type.Intersect([
      BudgetNameSchema,
      Type.Any({ description: 'The name of the budget you want to associate.' }),
    ]),
    ResourceId: Type.Intersect([
      IdSchema,
      Type.Any({ description: ' The resource identifier. Either a portfolio-id or a product-id.' }),
    ]),
  },
  { ref: 'AssociateBudgetWithResourceInput' },
)

export type AssociateBudgetWithResourceInput = Static<typeof AssociateBudgetWithResourceInputSchema>

export const DuplicateResourceExceptionSchema = Type.Any({ ref: 'DuplicateResourceException' })

export type DuplicateResourceException = Static<typeof DuplicateResourceExceptionSchema>

export const AssociatePrincipalWithPortfolioOutputSchema = Type.Object(
  {},
  { ref: 'AssociatePrincipalWithPortfolioOutput' },
)

export type AssociatePrincipalWithPortfolioOutput = Static<
  typeof AssociatePrincipalWithPortfolioOutputSchema
>

export const PrincipalARNSchema = Type.String({
  ref: 'PrincipalARN',
  minLength: 1,
  maxLength: 1000,
})

export type PrincipalARN = Static<typeof PrincipalARNSchema>

export const PrincipalTypeSchema = Type.Union([Type.Literal('IAM'), Type.Literal('IAM_PATTERN')], {
  ref: 'PrincipalType',
})

export type PrincipalType = Static<typeof PrincipalTypeSchema>

export const AssociatePrincipalWithPortfolioInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PortfolioId: Type.Intersect([IdSchema, Type.Any({ description: 'The portfolio identifier.' })]),
    PrincipalARN: Type.Intersect([
      PrincipalARNSchema,
      Type.Any({
        description:
          '<p>The ARN of the principal (user, role, or group). This field allows an ARN with no <code>accountID</code> if <code>PrincipalType</code> is <code>IAM_PATTERN</code>. </p> <p>You can associate multiple <code>IAM</code> patterns even if the account has no principal with that name. This is useful in Principal Name Sharing if you want to share a principal without creating it in the account that owns the portfolio. </p>',
      }),
    ]),
    PrincipalType: Type.Intersect([
      PrincipalTypeSchema,
      Type.Any({
        description:
          'The principal type. The supported value is <code>IAM</code> if you use a fully defined ARN, or <code>IAM_PATTERN</code> if you use an ARN with no <code>accountID</code>. ',
      }),
    ]),
  },
  { ref: 'AssociatePrincipalWithPortfolioInput' },
)

export type AssociatePrincipalWithPortfolioInput = Static<
  typeof AssociatePrincipalWithPortfolioInputSchema
>

export const AssociateProductWithPortfolioOutputSchema = Type.Object(
  {},
  { ref: 'AssociateProductWithPortfolioOutput' },
)

export type AssociateProductWithPortfolioOutput = Static<
  typeof AssociateProductWithPortfolioOutputSchema
>

export const AssociateProductWithPortfolioInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    ProductId: Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    PortfolioId: Type.Intersect([IdSchema, Type.Any({ description: 'The portfolio identifier.' })]),
    SourcePortfolioId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the source portfolio.' }),
      ]),
    ),
  },
  { ref: 'AssociateProductWithPortfolioInput' },
)

export type AssociateProductWithPortfolioInput = Static<
  typeof AssociateProductWithPortfolioInputSchema
>

export const AssociateServiceActionWithProvisioningArtifactOutputSchema = Type.Object(
  {},
  { ref: 'AssociateServiceActionWithProvisioningArtifactOutput' },
)

export type AssociateServiceActionWithProvisioningArtifactOutput = Static<
  typeof AssociateServiceActionWithProvisioningArtifactOutputSchema
>

export const AssociateServiceActionWithProvisioningArtifactInputSchema = Type.Object(
  {
    ProductId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
      }),
    ]),
    ProvisioningArtifactId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
      }),
    ]),
    ServiceActionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
      }),
    ]),
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'AssociateServiceActionWithProvisioningArtifactInput' },
)

export type AssociateServiceActionWithProvisioningArtifactInput = Static<
  typeof AssociateServiceActionWithProvisioningArtifactInputSchema
>

export const AssociateTagOptionWithResourceOutputSchema = Type.Object(
  {},
  { ref: 'AssociateTagOptionWithResourceOutput' },
)

export type AssociateTagOptionWithResourceOutput = Static<
  typeof AssociateTagOptionWithResourceOutputSchema
>

export const ResourceIdSchema = Type.String({ ref: 'ResourceId' })

export type ResourceId = Static<typeof ResourceIdSchema>

export const TagOptionIdSchema = Type.String({ ref: 'TagOptionId', minLength: 1, maxLength: 100 })

export type TagOptionId = Static<typeof TagOptionIdSchema>

export const AssociateTagOptionWithResourceInputSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The resource identifier.' }),
    ]),
    TagOptionId: Type.Intersect([
      TagOptionIdSchema,
      Type.Any({ description: 'The TagOption identifier.' }),
    ]),
  },
  { ref: 'AssociateTagOptionWithResourceInput' },
)

export type AssociateTagOptionWithResourceInput = Static<
  typeof AssociateTagOptionWithResourceInputSchema
>

export const TagOptionNotMigratedExceptionSchema = Type.Any({
  ref: 'TagOptionNotMigratedException',
})

export type TagOptionNotMigratedException = Static<typeof TagOptionNotMigratedExceptionSchema>

export const InvalidStateExceptionSchema = Type.Any({ ref: 'InvalidStateException' })

export type InvalidStateException = Static<typeof InvalidStateExceptionSchema>

export const ServiceActionAssociationErrorCodeSchema = Type.Union(
  [
    Type.Literal('DUPLICATE_RESOURCE'),
    Type.Literal('INTERNAL_FAILURE'),
    Type.Literal('LIMIT_EXCEEDED'),
    Type.Literal('RESOURCE_NOT_FOUND'),
    Type.Literal('THROTTLING'),
    Type.Literal('INVALID_PARAMETER'),
  ],
  { ref: 'ServiceActionAssociationErrorCode' },
)

export type ServiceActionAssociationErrorCode = Static<
  typeof ServiceActionAssociationErrorCodeSchema
>

export const ServiceActionAssociationErrorMessageSchema = Type.String({
  ref: 'ServiceActionAssociationErrorMessage',
  minLength: 1,
  maxLength: 1024,
})

export type ServiceActionAssociationErrorMessage = Static<
  typeof ServiceActionAssociationErrorMessageSchema
>

export const FailedServiceActionAssociationSchema = Type.Object(
  {
    ServiceActionId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
        }),
      ]),
    ),
    ProductId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
        }),
      ]),
    ),
    ProvisioningArtifactId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
        }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ServiceActionAssociationErrorCodeSchema,
        Type.Any({ description: 'The error code. Valid values are listed below.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ServiceActionAssociationErrorMessageSchema,
        Type.Any({ description: 'A text description of the error.' }),
      ]),
    ),
  },
  {
    ref: 'FailedServiceActionAssociation',
    description:
      'An object containing information about the error, along with identifying information about the self-service action and its associations.',
  },
)

export type FailedServiceActionAssociation = Static<typeof FailedServiceActionAssociationSchema>

export const FailedServiceActionAssociationsSchema = Type.Array(
  FailedServiceActionAssociationSchema,
  { ref: 'FailedServiceActionAssociations', maxItems: 50 },
)

export type FailedServiceActionAssociations = Static<typeof FailedServiceActionAssociationsSchema>

export const BatchAssociateServiceActionWithProvisioningArtifactOutputSchema = Type.Object(
  {
    FailedServiceActionAssociations: Type.Optional(
      Type.Intersect([
        FailedServiceActionAssociationsSchema,
        Type.Any({
          description:
            'An object that contains a list of errors, along with information to help you identify the self-service action.',
        }),
      ]),
    ),
  },
  { ref: 'BatchAssociateServiceActionWithProvisioningArtifactOutput' },
)

export type BatchAssociateServiceActionWithProvisioningArtifactOutput = Static<
  typeof BatchAssociateServiceActionWithProvisioningArtifactOutputSchema
>

export const ServiceActionAssociationSchema = Type.Object(
  {
    ServiceActionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
      }),
    ]),
    ProductId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
      }),
    ]),
    ProvisioningArtifactId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
      }),
    ]),
  },
  {
    ref: 'ServiceActionAssociation',
    description:
      'A self-service action association consisting of the Action ID, the Product ID, and the Provisioning Artifact ID.',
  },
)

export type ServiceActionAssociation = Static<typeof ServiceActionAssociationSchema>

export const ServiceActionAssociationsSchema = Type.Array(ServiceActionAssociationSchema, {
  ref: 'ServiceActionAssociations',
  minItems: 1,
  maxItems: 50,
})

export type ServiceActionAssociations = Static<typeof ServiceActionAssociationsSchema>

export const BatchAssociateServiceActionWithProvisioningArtifactInputSchema = Type.Object(
  {
    ServiceActionAssociations: Type.Intersect([
      ServiceActionAssociationsSchema,
      Type.Any({
        description:
          'One or more associations, each consisting of the Action ID, the Product ID, and the Provisioning Artifact ID.',
      }),
    ]),
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'BatchAssociateServiceActionWithProvisioningArtifactInput' },
)

export type BatchAssociateServiceActionWithProvisioningArtifactInput = Static<
  typeof BatchAssociateServiceActionWithProvisioningArtifactInputSchema
>

export const BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema = Type.Object(
  {
    FailedServiceActionAssociations: Type.Optional(
      Type.Intersect([
        FailedServiceActionAssociationsSchema,
        Type.Any({
          description:
            'An object that contains a list of errors, along with information to help you identify the self-service action.',
        }),
      ]),
    ),
  },
  { ref: 'BatchDisassociateServiceActionFromProvisioningArtifactOutput' },
)

export type BatchDisassociateServiceActionFromProvisioningArtifactOutput = Static<
  typeof BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema
>

export const BatchDisassociateServiceActionFromProvisioningArtifactInputSchema = Type.Object(
  {
    ServiceActionAssociations: Type.Intersect([
      ServiceActionAssociationsSchema,
      Type.Any({
        description:
          'One or more associations, each consisting of the Action ID, the Product ID, and the Provisioning Artifact ID.',
      }),
    ]),
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'BatchDisassociateServiceActionFromProvisioningArtifactInput' },
)

export type BatchDisassociateServiceActionFromProvisioningArtifactInput = Static<
  typeof BatchDisassociateServiceActionFromProvisioningArtifactInputSchema
>

export const CopyProductOutputSchema = Type.Object(
  {
    CopyProductToken: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The token to use to track the progress of the operation.' }),
      ]),
    ),
  },
  { ref: 'CopyProductOutput' },
)

export type CopyProductOutput = Static<typeof CopyProductOutputSchema>

export const ProductArnSchema = Type.String({
  ref: 'ProductArn',
  pattern:
    'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
  minLength: 1,
  maxLength: 1224,
})

export type ProductArn = Static<typeof ProductArnSchema>

export const ProductViewNameSchema = Type.String({ ref: 'ProductViewName', maxLength: 8191 })

export type ProductViewName = Static<typeof ProductViewNameSchema>

export const ProvisioningArtifactPropertyValueSchema = Type.String({
  ref: 'ProvisioningArtifactPropertyValue',
})

export type ProvisioningArtifactPropertyValue = Static<
  typeof ProvisioningArtifactPropertyValueSchema
>

export const SourceProvisioningArtifactPropertiesMapSchema = Type.Record(
  Type.String(),
  ProvisioningArtifactPropertyValueSchema,
  { ref: 'SourceProvisioningArtifactPropertiesMap' },
)

export type SourceProvisioningArtifactPropertiesMap = Static<
  typeof SourceProvisioningArtifactPropertiesMapSchema
>

export const SourceProvisioningArtifactPropertiesSchema = Type.Array(
  SourceProvisioningArtifactPropertiesMapSchema,
  { ref: 'SourceProvisioningArtifactProperties' },
)

export type SourceProvisioningArtifactProperties = Static<
  typeof SourceProvisioningArtifactPropertiesSchema
>

export const CopyOptionSchema = Type.Literal('CopyTags', { ref: 'CopyOption' })

export type CopyOption = Static<typeof CopyOptionSchema>

export const CopyOptionsSchema = Type.Array(CopyOptionSchema, { ref: 'CopyOptions' })

export type CopyOptions = Static<typeof CopyOptionsSchema>

export const IdempotencyTokenSchema = Type.String({
  ref: 'IdempotencyToken',
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 128,
})

export type IdempotencyToken = Static<typeof IdempotencyTokenSchema>

export const CopyProductInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    SourceProductArn: Type.Intersect([
      ProductArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the source product.' }),
    ]),
    TargetProductId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of the target product. By default, a new product is created.',
        }),
      ]),
    ),
    TargetProductName: Type.Optional(
      Type.Intersect([
        ProductViewNameSchema,
        Type.Any({
          description:
            'A name for the target product. The default is the name of the source product.',
        }),
      ]),
    ),
    SourceProvisioningArtifactIdentifiers: Type.Optional(
      Type.Intersect([
        SourceProvisioningArtifactPropertiesSchema,
        Type.Any({
          description:
            'The identifiers of the provisioning artifacts (also known as versions) of the product to copy. By default, all provisioning artifacts are copied.',
        }),
      ]),
    ),
    CopyOptions: Type.Optional(
      Type.Intersect([
        CopyOptionsSchema,
        Type.Any({
          description:
            'The copy options. If the value is <code>CopyTags</code>, the tags from the source product are copied to the target product.',
        }),
      ]),
    ),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          ' A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request. ',
      }),
    ]),
  },
  { ref: 'CopyProductInput' },
)

export type CopyProductInput = Static<typeof CopyProductInputSchema>

export const ConstraintTypeSchema = Type.String({
  ref: 'ConstraintType',
  minLength: 1,
  maxLength: 1024,
})

export type ConstraintType = Static<typeof ConstraintTypeSchema>

export const ConstraintDescriptionSchema = Type.String({
  ref: 'ConstraintDescription',
  maxLength: 2000,
})

export type ConstraintDescription = Static<typeof ConstraintDescriptionSchema>

export const AccountIdSchema = Type.String({ ref: 'AccountId', pattern: '^[0-9]{12}$' })

export type AccountId = Static<typeof AccountIdSchema>

export const ConstraintDetailSchema = Type.Object(
  {
    ConstraintId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The identifier of the constraint.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ConstraintTypeSchema,
        Type.Any({
          description:
            '<p>The type of constraint.</p> <ul> <li> <p> <code>LAUNCH</code> </p> </li> <li> <p> <code>NOTIFICATION</code> </p> </li> <li> <p>STACKSET</p> </li> <li> <p> <code>TEMPLATE</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ConstraintDescriptionSchema,
        Type.Any({ description: 'The description of the constraint.' }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([AccountIdSchema, Type.Any({ description: 'The owner of the constraint.' })]),
    ),
    ProductId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of the product the constraint applies to. Note that a constraint applies to a specific instance of a product within a certain portfolio.',
        }),
      ]),
    ),
    PortfolioId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of the portfolio the product resides in. The constraint applies only to the instance of the product that lives within this portfolio.',
        }),
      ]),
    ),
  },
  { ref: 'ConstraintDetail', description: 'Information about a constraint.' },
)

export type ConstraintDetail = Static<typeof ConstraintDetailSchema>

export const ConstraintParametersSchema = Type.String({ ref: 'ConstraintParameters' })

export type ConstraintParameters = Static<typeof ConstraintParametersSchema>

export const StatusSchema = Type.Union(
  [Type.Literal('AVAILABLE'), Type.Literal('CREATING'), Type.Literal('FAILED')],
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const CreateConstraintOutputSchema = Type.Object(
  {
    ConstraintDetail: Type.Optional(
      Type.Intersect([
        ConstraintDetailSchema,
        Type.Any({ description: 'Information about the constraint.' }),
      ]),
    ),
    ConstraintParameters: Type.Optional(
      Type.Intersect([
        ConstraintParametersSchema,
        Type.Any({ description: 'The constraint parameters.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({ description: 'The status of the current request.' }),
      ]),
    ),
  },
  { ref: 'CreateConstraintOutput' },
)

export type CreateConstraintOutput = Static<typeof CreateConstraintOutputSchema>

export const CreateConstraintInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PortfolioId: Type.Intersect([IdSchema, Type.Any({ description: 'The portfolio identifier.' })]),
    ProductId: Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    Parameters: Type.Intersect([
      ConstraintParametersSchema,
      Type.Any({
        description:
          '<p>The constraint parameters, in JSON format. The syntax depends on the constraint type as follows:</p> <dl> <dt>LAUNCH</dt> <dd> <p>You are required to specify either the <code>RoleArn</code> or the <code>LocalRoleName</code> but can\'t use both.</p> <p>Specify the <code>RoleArn</code> property as follows:</p> <p> <code>{"RoleArn" : "arn:aws:iam::123456789012:role/LaunchRole"}</code> </p> <p>Specify the <code>LocalRoleName</code> property as follows:</p> <p> <code>{"LocalRoleName": "SCBasicLaunchRole"}</code> </p> <p>If you specify the <code>LocalRoleName</code> property, when an account uses the launch constraint, the IAM role with that name in the account will be used. This allows launch-role constraints to be account-agnostic so the administrator can create fewer resources per shared account.</p> <note> <p>The given role name must exist in the account used to create the launch constraint and the account of the user who launches a product with this launch constraint.</p> </note> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>LAUNCH</code> constraint on a product and portfolio.</p> </dd> <dt>NOTIFICATION</dt> <dd> <p>Specify the <code>NotificationArns</code> property as follows:</p> <p> <code>{"NotificationArns" : ["arn:aws:sns:us-east-1:123456789012:Topic"]}</code> </p> </dd> <dt>RESOURCE_UPDATE</dt> <dd> <p>Specify the <code>TagUpdatesOnProvisionedProduct</code> property as follows:</p> <p> <code>{"Version":"2.0","Properties":{"TagUpdateOnProvisionedProduct":"String"}}</code> </p> <p>The <code>TagUpdatesOnProvisionedProduct</code> property accepts a string value of <code>ALLOWED</code> or <code>NOT_ALLOWED</code>.</p> </dd> <dt>STACKSET</dt> <dd> <p>Specify the <code>Parameters</code> property as follows:</p> <p> <code>{"Version": "String", "Properties": {"AccountList": [ "String" ], "RegionList": [ "String" ], "AdminRole": "String", "ExecutionRole": "String"}}</code> </p> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>STACKSET</code> constraint on a product and portfolio.</p> <p>Products with a <code>STACKSET</code> constraint will launch an CloudFormation stack set.</p> </dd> <dt>TEMPLATE</dt> <dd> <p>Specify the <code>Rules</code> property. For more information, see <a href="http://docs.aws.amazon.com/servicecatalog/latest/adminguide/reference-template_constraint_rules.html">Template Constraint Rules</a>.</p> </dd> </dl>',
      }),
    ]),
    Type: Type.Intersect([
      ConstraintTypeSchema,
      Type.Any({
        description:
          '<p>The type of constraint.</p> <ul> <li> <p> <code>LAUNCH</code> </p> </li> <li> <p> <code>NOTIFICATION</code> </p> </li> <li> <p> <code>RESOURCE_UPDATE</code> </p> </li> <li> <p> <code>STACKSET</code> </p> </li> <li> <p> <code>TEMPLATE</code> </p> </li> </ul>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ConstraintDescriptionSchema,
        Type.Any({ description: 'The description of the constraint.' }),
      ]),
    ),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
      }),
    ]),
  },
  { ref: 'CreateConstraintInput' },
)

export type CreateConstraintInput = Static<typeof CreateConstraintInputSchema>

export const ResourceARNSchema = Type.String({ ref: 'ResourceARN', minLength: 1, maxLength: 150 })

export type ResourceARN = Static<typeof ResourceARNSchema>

export const PortfolioDisplayNameSchema = Type.String({
  ref: 'PortfolioDisplayName',
  minLength: 1,
  maxLength: 100,
})

export type PortfolioDisplayName = Static<typeof PortfolioDisplayNameSchema>

export const PortfolioDescriptionSchema = Type.String({
  ref: 'PortfolioDescription',
  maxLength: 2000,
})

export type PortfolioDescription = Static<typeof PortfolioDescriptionSchema>

export const CreationTimeSchema = Type.String({ ref: 'CreationTime', format: 'date-time' })

export type CreationTime = Static<typeof CreationTimeSchema>

export const ProviderNameSchema = Type.String({ ref: 'ProviderName', minLength: 1, maxLength: 50 })

export type ProviderName = Static<typeof ProviderNameSchema>

export const PortfolioDetailSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The portfolio identifier.' })]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The ARN assigned to the portfolio.' }),
      ]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([
        PortfolioDisplayNameSchema,
        Type.Any({ description: 'The name to use for display purposes.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        PortfolioDescriptionSchema,
        Type.Any({ description: 'The description of the portfolio.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        CreationTimeSchema,
        Type.Any({ description: 'The UTC time stamp of the creation time.' }),
      ]),
    ),
    ProviderName: Type.Optional(
      Type.Intersect([
        ProviderNameSchema,
        Type.Any({ description: 'The name of the portfolio provider.' }),
      ]),
    ),
  },
  { ref: 'PortfolioDetail', description: 'Information about a portfolio.' },
)

export type PortfolioDetail = Static<typeof PortfolioDetailSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The tag key.' })]),
    Value: Type.Intersect([TagValueSchema, Type.Any({ description: 'The value for this key.' })]),
  },
  {
    ref: 'Tag',
    description:
      'Information about a tag. A tag is a key-value pair. Tags are propagated to the resources created when provisioning a product.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagsSchema = Type.Array(TagSchema, { ref: 'Tags', maxItems: 50 })

export type Tags = Static<typeof TagsSchema>

export const CreatePortfolioOutputSchema = Type.Object(
  {
    PortfolioDetail: Type.Optional(
      Type.Intersect([
        PortfolioDetailSchema,
        Type.Any({ description: 'Information about the portfolio.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'Information about the tags associated with the portfolio.' }),
      ]),
    ),
  },
  { ref: 'CreatePortfolioOutput' },
)

export type CreatePortfolioOutput = Static<typeof CreatePortfolioOutputSchema>

export const AddTagsSchema = Type.Array(TagSchema, { ref: 'AddTags', maxItems: 20 })

export type AddTags = Static<typeof AddTagsSchema>

export const CreatePortfolioInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    DisplayName: Type.Intersect([
      PortfolioDisplayNameSchema,
      Type.Any({ description: 'The name to use for display purposes.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        PortfolioDescriptionSchema,
        Type.Any({ description: 'The description of the portfolio.' }),
      ]),
    ),
    ProviderName: Type.Intersect([
      ProviderNameSchema,
      Type.Any({ description: 'The name of the portfolio provider.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([AddTagsSchema, Type.Any({ description: 'One or more tags.' })]),
    ),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
      }),
    ]),
  },
  { ref: 'CreatePortfolioInput' },
)

export type CreatePortfolioInput = Static<typeof CreatePortfolioInputSchema>

export const CreatePortfolioShareOutputSchema = Type.Object(
  {
    PortfolioShareToken: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The portfolio shares a unique identifier that only returns if the portfolio is shared to an organization node.',
        }),
      ]),
    ),
  },
  { ref: 'CreatePortfolioShareOutput' },
)

export type CreatePortfolioShareOutput = Static<typeof CreatePortfolioShareOutputSchema>

export const OrganizationNodeTypeSchema = Type.Union(
  [Type.Literal('ORGANIZATION'), Type.Literal('ORGANIZATIONAL_UNIT'), Type.Literal('ACCOUNT')],
  { ref: 'OrganizationNodeType' },
)

export type OrganizationNodeType = Static<typeof OrganizationNodeTypeSchema>

export const OrganizationNodeValueSchema = Type.String({
  ref: 'OrganizationNodeValue',
  pattern:
    '(^[0-9]{12}$)|(^arn:aws:organizations::\\d{12}:organization\\/o-[a-z0-9]{10,32})|(^o-[a-z0-9]{10,32}$)|(^arn:aws:organizations::\\d{12}:ou\\/o-[a-z0-9]{10,32}\\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}$)|(^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$)',
})

export type OrganizationNodeValue = Static<typeof OrganizationNodeValueSchema>

export const OrganizationNodeSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        OrganizationNodeTypeSchema,
        Type.Any({ description: 'The organization node type.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        OrganizationNodeValueSchema,
        Type.Any({ description: 'The identifier of the organization node.' }),
      ]),
    ),
  },
  { ref: 'OrganizationNode', description: 'Information about the organization node.' },
)

export type OrganizationNode = Static<typeof OrganizationNodeSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const CreatePortfolioShareInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PortfolioId: Type.Intersect([IdSchema, Type.Any({ description: 'The portfolio identifier.' })]),
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID. For example, <code>123456789012</code>.',
        }),
      ]),
    ),
    OrganizationNode: Type.Optional(
      Type.Intersect([
        OrganizationNodeSchema,
        Type.Any({
          description:
            'The organization node to whom you are going to share. When you pass <code>OrganizationNode</code>, it creates <code>PortfolioShare</code> for all of the Amazon Web Services accounts that are associated to the <code>OrganizationNode</code>. The output returns a <code>PortfolioShareToken</code>, which enables the administrator to monitor the status of the <code>PortfolioShare</code> creation process.',
        }),
      ]),
    ),
    ShareTagOptions: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Enables or disables <code>TagOptions </code> sharing when creating the portfolio share. If this flag is not provided, TagOptions sharing is disabled.',
        }),
      ]),
    ),
    SharePrincipals: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Enables or disables <code>Principal</code> sharing when creating the portfolio share. If this flag is not provided, principal sharing is disabled. </p> <p>When you enable Principal Name Sharing for a portfolio share, the share recipient account end users with a principal that matches any of the associated IAM patterns can provision products from the portfolio. Once shared, the share recipient can view associations of <code>PrincipalType</code>: <code>IAM_PATTERN</code> on their portfolio. You can create the principals in the recipient account before or after creating the share. </p>',
        }),
      ]),
    ),
  },
  { ref: 'CreatePortfolioShareInput' },
)

export type CreatePortfolioShareInput = Static<typeof CreatePortfolioShareInputSchema>

export const OperationNotSupportedExceptionSchema = Type.Any({
  ref: 'OperationNotSupportedException',
})

export type OperationNotSupportedException = Static<typeof OperationNotSupportedExceptionSchema>

export const ProductViewOwnerSchema = Type.String({ ref: 'ProductViewOwner', maxLength: 8191 })

export type ProductViewOwner = Static<typeof ProductViewOwnerSchema>

export const ProductViewShortDescriptionSchema = Type.String({
  ref: 'ProductViewShortDescription',
  maxLength: 8191,
})

export type ProductViewShortDescription = Static<typeof ProductViewShortDescriptionSchema>

export const ProductTypeSchema = Type.Union(
  [
    Type.Literal('CLOUD_FORMATION_TEMPLATE'),
    Type.Literal('MARKETPLACE'),
    Type.Literal('TERRAFORM_OPEN_SOURCE'),
  ],
  { ref: 'ProductType' },
)

export type ProductType = Static<typeof ProductTypeSchema>

export const ProductViewDistributorSchema = Type.String({ ref: 'ProductViewDistributor' })

export type ProductViewDistributor = Static<typeof ProductViewDistributorSchema>

export const HasDefaultPathSchema = Type.Boolean({ ref: 'HasDefaultPath' })

export type HasDefaultPath = Static<typeof HasDefaultPathSchema>

export const SupportEmailSchema = Type.String({ ref: 'SupportEmail', maxLength: 254 })

export type SupportEmail = Static<typeof SupportEmailSchema>

export const SupportDescriptionSchema = Type.String({ ref: 'SupportDescription', maxLength: 8191 })

export type SupportDescription = Static<typeof SupportDescriptionSchema>

export const SupportUrlSchema = Type.String({ ref: 'SupportUrl', maxLength: 2083 })

export type SupportUrl = Static<typeof SupportUrlSchema>

export const ProductViewSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The product view identifier.' })]),
    ),
    ProductId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ProductViewNameSchema,
        Type.Any({ description: 'The name of the product.' }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        ProductViewOwnerSchema,
        Type.Any({
          description:
            'The owner of the product. Contact the product administrator for the significance of this value.',
        }),
      ]),
    ),
    ShortDescription: Type.Optional(
      Type.Intersect([
        ProductViewShortDescriptionSchema,
        Type.Any({ description: 'Short description of the product.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ProductTypeSchema,
        Type.Any({
          description:
            'The product type. Contact the product administrator for the significance of this value. If this value is <code>MARKETPLACE</code>, the product was created by Amazon Web Services Marketplace.',
        }),
      ]),
    ),
    Distributor: Type.Optional(
      Type.Intersect([
        ProductViewDistributorSchema,
        Type.Any({
          description:
            'The distributor of the product. Contact the product administrator for the significance of this value.',
        }),
      ]),
    ),
    HasDefaultPath: Type.Optional(
      Type.Intersect([
        HasDefaultPathSchema,
        Type.Any({
          description:
            'Indicates whether the product has a default path. If the product does not have a default path, call <a>ListLaunchPaths</a> to disambiguate between paths. Otherwise, <a>ListLaunchPaths</a> is not required, and the output of <a>ProductViewSummary</a> can be used directly with <a>DescribeProvisioningParameters</a>.',
        }),
      ]),
    ),
    SupportEmail: Type.Optional(
      Type.Intersect([
        SupportEmailSchema,
        Type.Any({
          description: 'The email contact information to obtain support for this Product.',
        }),
      ]),
    ),
    SupportDescription: Type.Optional(
      Type.Intersect([
        SupportDescriptionSchema,
        Type.Any({ description: 'The description of the support for this Product.' }),
      ]),
    ),
    SupportUrl: Type.Optional(
      Type.Intersect([
        SupportUrlSchema,
        Type.Any({ description: 'The URL information to obtain support for this Product.' }),
      ]),
    ),
  },
  { ref: 'ProductViewSummary', description: 'Summary information about a product view.' },
)

export type ProductViewSummary = Static<typeof ProductViewSummarySchema>

export const CreatedTimeSchema = Type.String({ ref: 'CreatedTime', format: 'date-time' })

export type CreatedTime = Static<typeof CreatedTimeSchema>

export const SourceTypeSchema = Type.Literal('CODESTAR', { ref: 'SourceType' })

export type SourceType = Static<typeof SourceTypeSchema>

export const CodeStarConnectionArnSchema = Type.String({
  ref: 'CodeStarConnectionArn',
  pattern:
    'arn:[a-z0-9][-.a-z0-9]{0,62}:codestar-connections:([a-z0-9][-.a-z0-9]{0,62})?:([a-z0-9][-.a-z0-9]{0,62})?:[^/].{0,1023}$',
  minLength: 1,
  maxLength: 1224,
})

export type CodeStarConnectionArn = Static<typeof CodeStarConnectionArnSchema>

export const RepositorySchema = Type.String({ ref: 'Repository', minLength: 1, maxLength: 100 })

export type Repository = Static<typeof RepositorySchema>

export const RepositoryBranchSchema = Type.String({
  ref: 'RepositoryBranch',
  minLength: 1,
  maxLength: 250,
})

export type RepositoryBranch = Static<typeof RepositoryBranchSchema>

export const RepositoryArtifactPathSchema = Type.String({
  ref: 'RepositoryArtifactPath',
  minLength: 1,
  maxLength: 4096,
})

export type RepositoryArtifactPath = Static<typeof RepositoryArtifactPathSchema>

export const CodeStarParametersSchema = Type.Object(
  {
    ConnectionArn: Type.Intersect([
      CodeStarConnectionArnSchema,
      Type.Any({
        description:
          'The CodeStar ARN, which is the connection between Service Catalog and the external repository.',
      }),
    ]),
    Repository: Type.Intersect([
      RepositorySchema,
      Type.Any({
        description:
          'The specific repository where the product’s artifact-to-be-synced resides, formatted as "Account/Repo." ',
      }),
    ]),
    Branch: Type.Intersect([
      RepositoryBranchSchema,
      Type.Any({ description: 'The specific branch where the artifact resides. ' }),
    ]),
    ArtifactPath: Type.Intersect([
      RepositoryArtifactPathSchema,
      Type.Any({
        description:
          'The absolute path wehre the artifact resides within the repo and branch, formatted as "folder/file.json." ',
      }),
    ]),
  },
  {
    ref: 'CodeStarParameters',
    description: 'The subtype containing details about the Codestar connection <code>Type</code>. ',
  },
)

export type CodeStarParameters = Static<typeof CodeStarParametersSchema>

export const SourceConnectionParametersSchema = Type.Object(
  {
    CodeStar: Type.Optional(
      Type.Intersect([
        CodeStarParametersSchema,
        Type.Any({ description: 'Provides <code>ConnectionType</code> details.' }),
      ]),
    ),
  },
  { ref: 'SourceConnectionParameters', description: 'Provides connection details.' },
)

export type SourceConnectionParameters = Static<typeof SourceConnectionParametersSchema>

export const LastSyncTimeSchema = Type.String({ ref: 'LastSyncTime', format: 'date-time' })

export type LastSyncTime = Static<typeof LastSyncTimeSchema>

export const LastSyncStatusSchema = Type.Union(
  [Type.Literal('SUCCEEDED'), Type.Literal('FAILED')],
  { ref: 'LastSyncStatus' },
)

export type LastSyncStatus = Static<typeof LastSyncStatusSchema>

export const LastSyncStatusMessageSchema = Type.String({ ref: 'LastSyncStatusMessage' })

export type LastSyncStatusMessage = Static<typeof LastSyncStatusMessageSchema>

export const LastSuccessfulSyncTimeSchema = Type.String({
  ref: 'LastSuccessfulSyncTime',
  format: 'date-time',
})

export type LastSuccessfulSyncTime = Static<typeof LastSuccessfulSyncTimeSchema>

export const LastSyncSchema = Type.Object(
  {
    LastSyncTime: Type.Optional(
      Type.Intersect([
        LastSyncTimeSchema,
        Type.Any({
          description:
            'The time of the last attempted sync from the repository to the Service Catalog product. ',
        }),
      ]),
    ),
    LastSyncStatus: Type.Optional(
      Type.Intersect([
        LastSyncStatusSchema,
        Type.Any({
          description:
            'The current status of the sync. Responses include <code>SUCCEEDED</code> or <code>FAILED</code>. ',
        }),
      ]),
    ),
    LastSyncStatusMessage: Type.Optional(
      Type.Intersect([
        LastSyncStatusMessageSchema,
        Type.Any({ description: "The sync's status message. " }),
      ]),
    ),
    LastSuccessfulSyncTime: Type.Optional(
      Type.Intersect([
        LastSuccessfulSyncTimeSchema,
        Type.Any({
          description:
            'The time of the latest successful sync from the source repo artifact to the Service Catalog product.',
        }),
      ]),
    ),
    LastSuccessfulSyncProvisioningArtifactId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The ProvisioningArtifactID of the ProvisioningArtifact created from the latest successful sync. ',
        }),
      ]),
    ),
  },
  {
    ref: 'LastSync',
    description:
      "<p>Provides details about the product's connection sync and contains the following sub-fields. </p> <ul> <li> <p> <code>LastSyncTime</code> </p> </li> <li> <p> <code>LastSyncStatus</code> </p> </li> <li> <p> <code>LastSyncStatusMessage</code> </p> </li> <li> <p> <code>LastSuccessfulSyncTime</code> </p> </li> <li> <p> <code>LastSuccessfulSyncProvisioningArtifactID</code> </p> </li> </ul>",
  },
)

export type LastSync = Static<typeof LastSyncSchema>

export const SourceConnectionDetailSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({
          description: 'The only supported <code>SourceConnection</code> type is Codestar.',
        }),
      ]),
    ),
    ConnectionParameters: Type.Optional(
      Type.Intersect([
        SourceConnectionParametersSchema,
        Type.Any({
          description: 'The connection details based on the connection <code>Type</code>.',
        }),
      ]),
    ),
    LastSync: Type.Optional(
      Type.Intersect([
        LastSyncSchema,
        Type.Any({
          description:
            "<p>Provides details about the product's connection sync and contains the following sub-fields. </p> <ul> <li> <p> <code>LastSyncTime</code> </p> </li> <li> <p> <code>LastSyncStatus</code> </p> </li> <li> <p> <code>LastSyncStatusMessage</code> </p> </li> <li> <p> <code>LastSuccessfulSyncTime</code> </p> </li> <li> <p> <code>LastSuccessfulSyncProvisioningArtifactID</code> </p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'SourceConnectionDetail',
    description: 'Provides details about the configured <code>SourceConnection</code>. ',
  },
)

export type SourceConnectionDetail = Static<typeof SourceConnectionDetailSchema>

export const ProductViewDetailSchema = Type.Object(
  {
    ProductViewSummary: Type.Optional(
      Type.Intersect([
        ProductViewSummarySchema,
        Type.Any({ description: 'Summary information about the product view.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p>The status of the product.</p> <ul> <li> <p> <code>AVAILABLE</code> - The product is ready for use.</p> </li> <li> <p> <code>CREATING</code> - Product creation has started; the product is not ready for use.</p> </li> <li> <p> <code>FAILED</code> - An action failed.</p> </li> </ul>',
        }),
      ]),
    ),
    ProductARN: Type.Optional(
      Type.Intersect([ResourceARNSchema, Type.Any({ description: 'The ARN of the product.' })]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        CreatedTimeSchema,
        Type.Any({ description: 'The UTC time stamp of the creation time.' }),
      ]),
    ),
    SourceConnection: Type.Optional(
      Type.Intersect([
        SourceConnectionDetailSchema,
        Type.Any({
          description:
            'A top level <code>ProductViewDetail</code> response containing details about the product’s connection. Service Catalog returns this field for the <code>CreateProduct</code>, <code>UpdateProduct</code>, <code>DescribeProductAsAdmin</code>, and <code>SearchProductAsAdmin</code> APIs. This response contains the same fields as the <code>ConnectionParameters</code> request, with the addition of the <code>LastSync</code> response.',
        }),
      ]),
    ),
  },
  { ref: 'ProductViewDetail', description: 'Information about a product view.' },
)

export type ProductViewDetail = Static<typeof ProductViewDetailSchema>

export const ProvisioningArtifactNameSchema = Type.String({
  ref: 'ProvisioningArtifactName',
  maxLength: 8192,
})

export type ProvisioningArtifactName = Static<typeof ProvisioningArtifactNameSchema>

export const ProvisioningArtifactTypeSchema = Type.Union(
  [
    Type.Literal('CLOUD_FORMATION_TEMPLATE'),
    Type.Literal('MARKETPLACE_AMI'),
    Type.Literal('MARKETPLACE_CAR'),
    Type.Literal('TERRAFORM_OPEN_SOURCE'),
  ],
  { ref: 'ProvisioningArtifactType' },
)

export type ProvisioningArtifactType = Static<typeof ProvisioningArtifactTypeSchema>

export const ProvisioningArtifactActiveSchema = Type.Boolean({ ref: 'ProvisioningArtifactActive' })

export type ProvisioningArtifactActive = Static<typeof ProvisioningArtifactActiveSchema>

export const ProvisioningArtifactGuidanceSchema = Type.Union(
  [Type.Literal('DEFAULT'), Type.Literal('DEPRECATED')],
  { ref: 'ProvisioningArtifactGuidance' },
)

export type ProvisioningArtifactGuidance = Static<typeof ProvisioningArtifactGuidanceSchema>

export const SourceRevisionSchema = Type.String({
  ref: 'SourceRevision',
  minLength: 1,
  maxLength: 512,
})

export type SourceRevision = Static<typeof SourceRevisionSchema>

export const ProvisioningArtifactDetailSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the provisioning artifact.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactNameSchema,
        Type.Any({ description: 'The name of the provisioning artifact.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactNameSchema,
        Type.Any({ description: 'The description of the provisioning artifact.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactTypeSchema,
        Type.Any({
          description:
            '<p>The type of provisioning artifact.</p> <ul> <li> <p> <code>CLOUD_FORMATION_TEMPLATE</code> - CloudFormation template</p> </li> <li> <p> <code>MARKETPLACE_AMI</code> - Amazon Web Services Marketplace AMI</p> </li> <li> <p> <code>MARKETPLACE_CAR</code> - Amazon Web Services Marketplace Clusters and Amazon Web Services Resources</p> </li> </ul>',
        }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        CreationTimeSchema,
        Type.Any({ description: 'The UTC time stamp of the creation time.' }),
      ]),
    ),
    Active: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactActiveSchema,
        Type.Any({ description: 'Indicates whether the product version is active.' }),
      ]),
    ),
    Guidance: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactGuidanceSchema,
        Type.Any({
          description:
            'Information set by the administrator to provide guidance to end users about which provisioning artifacts to use.',
        }),
      ]),
    ),
    SourceRevision: Type.Optional(
      Type.Intersect([
        SourceRevisionSchema,
        Type.Any({
          description:
            '<p>Specifies the revision of the external artifact that was used to automatically sync the Service Catalog product and create the provisioning artifact. Service Catalog includes this response parameter as a high level field to the existing <code>ProvisioningArtifactDetail</code> type, which is returned as part of the response for <code>CreateProduct</code>, <code>UpdateProduct</code>, <code>DescribeProductAsAdmin</code>, <code>DescribeProvisioningArtifact</code>, <code>ListProvisioningArtifact</code>, and <code>UpdateProvisioningArticat</code> APIs. </p> <p>This field only exists for Repo-Synced products. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ProvisioningArtifactDetail',
    description:
      'Information about a provisioning artifact (also known as a version) for a product.',
  },
)

export type ProvisioningArtifactDetail = Static<typeof ProvisioningArtifactDetailSchema>

export const CreateProductOutputSchema = Type.Object(
  {
    ProductViewDetail: Type.Optional(
      Type.Intersect([
        ProductViewDetailSchema,
        Type.Any({ description: 'Information about the product view.' }),
      ]),
    ),
    ProvisioningArtifactDetail: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactDetailSchema,
        Type.Any({ description: 'Information about the provisioning artifact. ' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'Information about the tags associated with the product.' }),
      ]),
    ),
  },
  { ref: 'CreateProductOutput' },
)

export type CreateProductOutput = Static<typeof CreateProductOutputSchema>

export const ProvisioningArtifactDescriptionSchema = Type.String({
  ref: 'ProvisioningArtifactDescription',
  maxLength: 8192,
})

export type ProvisioningArtifactDescription = Static<typeof ProvisioningArtifactDescriptionSchema>

export const ProvisioningArtifactInfoValueSchema = Type.String({
  ref: 'ProvisioningArtifactInfoValue',
})

export type ProvisioningArtifactInfoValue = Static<typeof ProvisioningArtifactInfoValueSchema>

export const ProvisioningArtifactInfoSchema = Type.Record(
  Type.String(),
  ProvisioningArtifactInfoValueSchema,
  { ref: 'ProvisioningArtifactInfo', minProperties: 1, maxProperties: 100 },
)

export type ProvisioningArtifactInfo = Static<typeof ProvisioningArtifactInfoSchema>

export const DisableTemplateValidationSchema = Type.Boolean({ ref: 'DisableTemplateValidation' })

export type DisableTemplateValidation = Static<typeof DisableTemplateValidationSchema>

export const ProvisioningArtifactPropertiesSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactNameSchema,
        Type.Any({
          description:
            'The name of the provisioning artifact (for example, v1 v2beta). No spaces are allowed.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactDescriptionSchema,
        Type.Any({
          description:
            'The description of the provisioning artifact, including how it differs from the previous provisioning artifact.',
        }),
      ]),
    ),
    Info: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactInfoSchema,
        Type.Any({
          description:
            '<p>Specify the template source with one of the following options, but not both. Keys accepted: [ <code>LoadTemplateFromURL</code>, <code>ImportFromPhysicalId</code> ]</p> <p>The URL of the CloudFormation template in Amazon S3 or GitHub in JSON format. Specify the URL in JSON format as follows:</p> <p> <code>"LoadTemplateFromURL": "https://s3.amazonaws.com/cf-templates-ozkq9d3hgiq2-us-east-1/..."</code> </p> <p> <code>ImportFromPhysicalId</code>: The physical id of the resource that contains the template. Currently only supports CloudFormation stack arn. Specify the physical id in JSON format as follows: <code>ImportFromPhysicalId: “arn:aws:cloudformation:[us-east-1]:[accountId]:stack/[StackName]/[resourceId]</code> </p>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactTypeSchema,
        Type.Any({
          description:
            '<p>The type of provisioning artifact.</p> <ul> <li> <p> <code>CLOUD_FORMATION_TEMPLATE</code> - CloudFormation template</p> </li> <li> <p> <code>MARKETPLACE_AMI</code> - Amazon Web Services Marketplace AMI</p> </li> <li> <p> <code>MARKETPLACE_CAR</code> - Amazon Web Services Marketplace Clusters and Amazon Web Services Resources</p> </li> <li> <p> <code>TERRAFORM_OPEN_SOURCE</code> - Terraform open source configuration file</p> </li> </ul>',
        }),
      ]),
    ),
    DisableTemplateValidation: Type.Optional(
      Type.Intersect([
        DisableTemplateValidationSchema,
        Type.Any({
          description:
            'If set to true, Service Catalog stops validating the specified provisioning artifact even if it is invalid.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProvisioningArtifactProperties',
    description:
      'Information about a provisioning artifact (also known as a version) for a product.',
  },
)

export type ProvisioningArtifactProperties = Static<typeof ProvisioningArtifactPropertiesSchema>

export const SourceConnectionSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({
          description: 'The only supported <code>SourceConnection</code> type is Codestar. ',
        }),
      ]),
    ),
    ConnectionParameters: Type.Intersect([
      SourceConnectionParametersSchema,
      Type.Any({
        description: 'The connection details based on the connection <code>Type</code>. ',
      }),
    ]),
  },
  {
    ref: 'SourceConnection',
    description:
      'A top level <code>ProductViewDetail</code> response containing details about the product’s connection. Service Catalog returns this field for the <code>CreateProduct</code>, <code>UpdateProduct</code>, <code>DescribeProductAsAdmin</code>, and <code>SearchProductAsAdmin</code> APIs. This response contains the same fields as the <code>ConnectionParameters</code> request, with the addition of the <code>LastSync</code> response.',
  },
)

export type SourceConnection = Static<typeof SourceConnectionSchema>

export const CreateProductInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    Name: Type.Intersect([
      ProductViewNameSchema,
      Type.Any({ description: 'The name of the product.' }),
    ]),
    Owner: Type.Intersect([
      ProductViewOwnerSchema,
      Type.Any({ description: 'The owner of the product.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ProductViewShortDescriptionSchema,
        Type.Any({ description: 'The description of the product.' }),
      ]),
    ),
    Distributor: Type.Optional(
      Type.Intersect([
        ProductViewOwnerSchema,
        Type.Any({ description: 'The distributor of the product.' }),
      ]),
    ),
    SupportDescription: Type.Optional(
      Type.Intersect([
        SupportDescriptionSchema,
        Type.Any({ description: 'The support information about the product.' }),
      ]),
    ),
    SupportEmail: Type.Optional(
      Type.Intersect([
        SupportEmailSchema,
        Type.Any({ description: 'The contact email for product support.' }),
      ]),
    ),
    SupportUrl: Type.Optional(
      Type.Intersect([
        SupportUrlSchema,
        Type.Any({
          description:
            '<p>The contact URL for product support.</p> <p> <code>^https?:\\/\\// </code>/ is the pattern used to validate SupportUrl.</p>',
        }),
      ]),
    ),
    ProductType: Type.Intersect([
      ProductTypeSchema,
      Type.Any({ description: 'The type of product.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([AddTagsSchema, Type.Any({ description: 'One or more tags.' })]),
    ),
    ProvisioningArtifactParameters: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactPropertiesSchema,
        Type.Any({ description: 'The configuration of the provisioning artifact. ' }),
      ]),
    ),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
      }),
    ]),
    SourceConnection: Type.Optional(
      Type.Intersect([
        SourceConnectionSchema,
        Type.Any({
          description:
            "<p>Specifies connection details for the created product and syncs the product to the connection source artifact. This automatically manages the product's artifacts based on changes to the source. The <code>SourceConnection</code> parameter consists of the following sub-fields.</p> <ul> <li> <p> <code>Type</code> </p> </li> <li> <p> <code>ConnectionParamters</code> </p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'CreateProductInput' },
)

export type CreateProductInput = Static<typeof CreateProductInputSchema>

export const ProvisionedProductPlanNameSchema = Type.String({ ref: 'ProvisionedProductPlanName' })

export type ProvisionedProductPlanName = Static<typeof ProvisionedProductPlanNameSchema>

export const ProvisionedProductNameSchema = Type.String({
  ref: 'ProvisionedProductName',
  pattern: '[a-zA-Z0-9][a-zA-Z0-9._-]*',
  minLength: 1,
  maxLength: 128,
})

export type ProvisionedProductName = Static<typeof ProvisionedProductNameSchema>

export const CreateProvisionedProductPlanOutputSchema = Type.Object(
  {
    PlanName: Type.Optional(
      Type.Intersect([
        ProvisionedProductPlanNameSchema,
        Type.Any({ description: 'The name of the plan.' }),
      ]),
    ),
    PlanId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The plan identifier.' })]),
    ),
    ProvisionProductId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    ),
    ProvisionedProductName: Type.Optional(
      Type.Intersect([
        ProvisionedProductNameSchema,
        Type.Any({ description: 'The user-friendly name of the provisioned product.' }),
      ]),
    ),
    ProvisioningArtifactId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the provisioning artifact.' }),
      ]),
    ),
  },
  { ref: 'CreateProvisionedProductPlanOutput' },
)

export type CreateProvisionedProductPlanOutput = Static<
  typeof CreateProvisionedProductPlanOutputSchema
>

export const ProvisionedProductPlanTypeSchema = Type.Literal('CLOUDFORMATION', {
  ref: 'ProvisionedProductPlanType',
})

export type ProvisionedProductPlanType = Static<typeof ProvisionedProductPlanTypeSchema>

export const NotificationArnSchema = Type.String({
  ref: 'NotificationArn',
  pattern:
    'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
  minLength: 1,
  maxLength: 1224,
})

export type NotificationArn = Static<typeof NotificationArnSchema>

export const NotificationArnsSchema = Type.Array(NotificationArnSchema, {
  ref: 'NotificationArns',
  maxItems: 5,
})

export type NotificationArns = Static<typeof NotificationArnsSchema>

export const ParameterKeySchema = Type.String({
  ref: 'ParameterKey',
  minLength: 1,
  maxLength: 1000,
})

export type ParameterKey = Static<typeof ParameterKeySchema>

export const ParameterValueSchema = Type.String({ ref: 'ParameterValue', maxLength: 4096 })

export type ParameterValue = Static<typeof ParameterValueSchema>

export const UsePreviousValueSchema = Type.Boolean({ ref: 'UsePreviousValue' })

export type UsePreviousValue = Static<typeof UsePreviousValueSchema>

export const UpdateProvisioningParameterSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([ParameterKeySchema, Type.Any({ description: 'The parameter key.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([ParameterValueSchema, Type.Any({ description: 'The parameter value.' })]),
    ),
    UsePreviousValue: Type.Optional(
      Type.Intersect([
        UsePreviousValueSchema,
        Type.Any({
          description:
            'If set to true, <code>Value</code> is ignored and the previous parameter value is kept.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateProvisioningParameter',
    description: 'The parameter key-value pair used to update a provisioned product.',
  },
)

export type UpdateProvisioningParameter = Static<typeof UpdateProvisioningParameterSchema>

export const UpdateProvisioningParametersSchema = Type.Array(UpdateProvisioningParameterSchema, {
  ref: 'UpdateProvisioningParameters',
})

export type UpdateProvisioningParameters = Static<typeof UpdateProvisioningParametersSchema>

export const CreateProvisionedProductPlanInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PlanName: Type.Intersect([
      ProvisionedProductPlanNameSchema,
      Type.Any({ description: 'The name of the plan.' }),
    ]),
    PlanType: Type.Intersect([
      ProvisionedProductPlanTypeSchema,
      Type.Any({ description: 'The plan type.' }),
    ]),
    NotificationArns: Type.Optional(
      Type.Intersect([
        NotificationArnsSchema,
        Type.Any({
          description:
            'Passed to CloudFormation. The SNS topic ARNs to which to publish stack-related events.',
        }),
      ]),
    ),
    PathId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>.',
        }),
      ]),
    ),
    ProductId: Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    ProvisionedProductName: Type.Intersect([
      ProvisionedProductNameSchema,
      Type.Any({
        description:
          'A user-friendly name for the provisioned product. This value must be unique for the Amazon Web Services account and cannot be updated after the product is provisioned.',
      }),
    ]),
    ProvisioningArtifactId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The identifier of the provisioning artifact.' }),
    ]),
    ProvisioningParameters: Type.Optional(
      Type.Intersect([
        UpdateProvisioningParametersSchema,
        Type.Any({
          description:
            'Parameters specified by the administrator that are required for provisioning the product.',
        }),
      ]),
    ),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>One or more tags.</p> <p>If the plan is for an existing provisioned product, the product must have a <code>RESOURCE_UPDATE</code> constraint with <code>TagUpdatesOnProvisionedProduct</code> set to <code>ALLOWED</code> to allow tag updates.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateProvisionedProductPlanInput' },
)

export type CreateProvisionedProductPlanInput = Static<
  typeof CreateProvisionedProductPlanInputSchema
>

export const CreateProvisioningArtifactOutputSchema = Type.Object(
  {
    ProvisioningArtifactDetail: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactDetailSchema,
        Type.Any({ description: 'Information about the provisioning artifact.' }),
      ]),
    ),
    Info: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactInfoSchema,
        Type.Any({
          description:
            '<p>Specify the template source with one of the following options, but not both. Keys accepted: [ <code>LoadTemplateFromURL</code>, <code>ImportFromPhysicalId</code> ].</p> <p>Use the URL of the CloudFormation template in Amazon S3 or GitHub in JSON format. </p> <p> <code>LoadTemplateFromURL</code> </p> <p>Use the URL of the CloudFormation template in Amazon S3 or GitHub in JSON format.</p> <p> <code>ImportFromPhysicalId</code> </p> <p>Use the physical id of the resource that contains the template; currently supports CloudFormation stack ARN.</p>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({ description: 'The status of the current request.' }),
      ]),
    ),
  },
  { ref: 'CreateProvisioningArtifactOutput' },
)

export type CreateProvisioningArtifactOutput = Static<typeof CreateProvisioningArtifactOutputSchema>

export const CreateProvisioningArtifactInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    ProductId: Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    Parameters: Type.Intersect([
      ProvisioningArtifactPropertiesSchema,
      Type.Any({ description: 'The configuration for the provisioning artifact.' }),
    ]),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
      }),
    ]),
  },
  { ref: 'CreateProvisioningArtifactInput' },
)

export type CreateProvisioningArtifactInput = Static<typeof CreateProvisioningArtifactInputSchema>

export const ServiceActionNameSchema = Type.String({
  ref: 'ServiceActionName',
  pattern: '^[a-zA-Z0-9_\\-.]*',
  minLength: 1,
  maxLength: 256,
})

export type ServiceActionName = Static<typeof ServiceActionNameSchema>

export const ServiceActionDescriptionSchema = Type.String({
  ref: 'ServiceActionDescription',
  maxLength: 1024,
})

export type ServiceActionDescription = Static<typeof ServiceActionDescriptionSchema>

export const ServiceActionDefinitionTypeSchema = Type.Literal('SSM_AUTOMATION', {
  ref: 'ServiceActionDefinitionType',
})

export type ServiceActionDefinitionType = Static<typeof ServiceActionDefinitionTypeSchema>

export const ServiceActionSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The self-service action identifier.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ServiceActionNameSchema,
        Type.Any({ description: 'The self-service action name.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ServiceActionDescriptionSchema,
        Type.Any({ description: 'The self-service action description.' }),
      ]),
    ),
    DefinitionType: Type.Optional(
      Type.Intersect([
        ServiceActionDefinitionTypeSchema,
        Type.Any({
          description:
            'The self-service action definition type. For example, <code>SSM_AUTOMATION</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceActionSummary',
    description: 'Detailed information about the self-service action.',
  },
)

export type ServiceActionSummary = Static<typeof ServiceActionSummarySchema>

export const ServiceActionDefinitionValueSchema = Type.String({
  ref: 'ServiceActionDefinitionValue',
  minLength: 1,
  maxLength: 1024,
})

export type ServiceActionDefinitionValue = Static<typeof ServiceActionDefinitionValueSchema>

export const ServiceActionDefinitionMapSchema = Type.Record(
  Type.String(),
  ServiceActionDefinitionValueSchema,
  { ref: 'ServiceActionDefinitionMap', minProperties: 1, maxProperties: 100 },
)

export type ServiceActionDefinitionMap = Static<typeof ServiceActionDefinitionMapSchema>

export const ServiceActionDetailSchema = Type.Object(
  {
    ServiceActionSummary: Type.Optional(
      Type.Intersect([
        ServiceActionSummarySchema,
        Type.Any({ description: 'Summary information about the self-service action.' }),
      ]),
    ),
    Definition: Type.Optional(
      Type.Intersect([
        ServiceActionDefinitionMapSchema,
        Type.Any({ description: 'A map that defines the self-service action.' }),
      ]),
    ),
  },
  {
    ref: 'ServiceActionDetail',
    description: 'An object containing detailed information about the self-service action.',
  },
)

export type ServiceActionDetail = Static<typeof ServiceActionDetailSchema>

export const CreateServiceActionOutputSchema = Type.Object(
  {
    ServiceActionDetail: Type.Optional(
      Type.Intersect([
        ServiceActionDetailSchema,
        Type.Any({
          description: 'An object containing information about the self-service action.',
        }),
      ]),
    ),
  },
  { ref: 'CreateServiceActionOutput' },
)

export type CreateServiceActionOutput = Static<typeof CreateServiceActionOutputSchema>

export const CreateServiceActionInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      ServiceActionNameSchema,
      Type.Any({ description: 'The self-service action name.' }),
    ]),
    DefinitionType: Type.Intersect([
      ServiceActionDefinitionTypeSchema,
      Type.Any({
        description:
          'The service action definition type. For example, <code>SSM_AUTOMATION</code>.',
      }),
    ]),
    Definition: Type.Intersect([
      ServiceActionDefinitionMapSchema,
      Type.Any({
        description:
          '<p>The self-service action definition. Can be one of the following:</p> <dl> <dt>Name</dt> <dd> <p>The name of the Amazon Web Services Systems Manager document (SSM document). For example, <code>AWS-RestartEC2Instance</code>.</p> <p>If you are using a shared SSM document, you must provide the ARN instead of the name.</p> </dd> <dt>Version</dt> <dd> <p>The Amazon Web Services Systems Manager automation document version. For example, <code>"Version": "1"</code> </p> </dd> <dt>AssumeRole</dt> <dd> <p>The Amazon Resource Name (ARN) of the role that performs the self-service actions on your behalf. For example, <code>"AssumeRole": "arn:aws:iam::12345678910:role/ActionRole"</code>.</p> <p>To reuse the provisioned product launch role, set to <code>"AssumeRole": "LAUNCH_ROLE"</code>.</p> </dd> <dt>Parameters</dt> <dd> <p>The list of parameters in JSON format.</p> <p>For example: <code>[{\\"Name\\":\\"InstanceId\\",\\"Type\\":\\"TARGET\\"}]</code> or <code>[{\\"Name\\":\\"InstanceId\\",\\"Type\\":\\"TEXT_VALUE\\"}]</code>.</p> </dd> </dl>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ServiceActionDescriptionSchema,
        Type.Any({ description: 'The self-service action description.' }),
      ]),
    ),
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
      }),
    ]),
  },
  { ref: 'CreateServiceActionInput' },
)

export type CreateServiceActionInput = Static<typeof CreateServiceActionInputSchema>

export const TagOptionKeySchema = Type.String({
  ref: 'TagOptionKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagOptionKey = Static<typeof TagOptionKeySchema>

export const TagOptionValueSchema = Type.String({
  ref: 'TagOptionValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 256,
})

export type TagOptionValue = Static<typeof TagOptionValueSchema>

export const TagOptionActiveSchema = Type.Boolean({ ref: 'TagOptionActive' })

export type TagOptionActive = Static<typeof TagOptionActiveSchema>

export const OwnerSchema = Type.String({ ref: 'Owner' })

export type Owner = Static<typeof OwnerSchema>

export const TagOptionDetailSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([TagOptionKeySchema, Type.Any({ description: 'The TagOption key.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([TagOptionValueSchema, Type.Any({ description: 'The TagOption value.' })]),
    ),
    Active: Type.Optional(
      Type.Intersect([
        TagOptionActiveSchema,
        Type.Any({ description: 'The TagOption active state.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([TagOptionIdSchema, Type.Any({ description: 'The TagOption identifier.' })]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        OwnerSchema,
        Type.Any({
          description:
            'The Amazon Web Services account Id of the owner account that created the TagOption.',
        }),
      ]),
    ),
  },
  { ref: 'TagOptionDetail', description: 'Information about a TagOption.' },
)

export type TagOptionDetail = Static<typeof TagOptionDetailSchema>

export const CreateTagOptionOutputSchema = Type.Object(
  {
    TagOptionDetail: Type.Optional(
      Type.Intersect([
        TagOptionDetailSchema,
        Type.Any({ description: 'Information about the TagOption.' }),
      ]),
    ),
  },
  { ref: 'CreateTagOptionOutput' },
)

export type CreateTagOptionOutput = Static<typeof CreateTagOptionOutputSchema>

export const CreateTagOptionInputSchema = Type.Object(
  {
    Key: Type.Intersect([TagOptionKeySchema, Type.Any({ description: 'The TagOption key.' })]),
    Value: Type.Intersect([
      TagOptionValueSchema,
      Type.Any({ description: 'The TagOption value.' }),
    ]),
  },
  { ref: 'CreateTagOptionInput' },
)

export type CreateTagOptionInput = Static<typeof CreateTagOptionInputSchema>

export const DeleteConstraintOutputSchema = Type.Object({}, { ref: 'DeleteConstraintOutput' })

export type DeleteConstraintOutput = Static<typeof DeleteConstraintOutputSchema>

export const DeleteConstraintInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    Id: Type.Intersect([IdSchema, Type.Any({ description: 'The identifier of the constraint.' })]),
  },
  { ref: 'DeleteConstraintInput' },
)

export type DeleteConstraintInput = Static<typeof DeleteConstraintInputSchema>

export const DeletePortfolioOutputSchema = Type.Object({}, { ref: 'DeletePortfolioOutput' })

export type DeletePortfolioOutput = Static<typeof DeletePortfolioOutputSchema>

export const DeletePortfolioInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    Id: Type.Intersect([IdSchema, Type.Any({ description: 'The portfolio identifier.' })]),
  },
  { ref: 'DeletePortfolioInput' },
)

export type DeletePortfolioInput = Static<typeof DeletePortfolioInputSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const DeletePortfolioShareOutputSchema = Type.Object(
  {
    PortfolioShareToken: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The portfolio share unique identifier. This will only be returned if delete is made to an organization node.',
        }),
      ]),
    ),
  },
  { ref: 'DeletePortfolioShareOutput' },
)

export type DeletePortfolioShareOutput = Static<typeof DeletePortfolioShareOutputSchema>

export const DeletePortfolioShareInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PortfolioId: Type.Intersect([IdSchema, Type.Any({ description: 'The portfolio identifier.' })]),
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The Amazon Web Services account ID.' }),
      ]),
    ),
    OrganizationNode: Type.Optional(
      Type.Intersect([
        OrganizationNodeSchema,
        Type.Any({ description: 'The organization node to whom you are going to stop sharing.' }),
      ]),
    ),
  },
  { ref: 'DeletePortfolioShareInput' },
)

export type DeletePortfolioShareInput = Static<typeof DeletePortfolioShareInputSchema>

export const DeleteProductOutputSchema = Type.Object({}, { ref: 'DeleteProductOutput' })

export type DeleteProductOutput = Static<typeof DeleteProductOutputSchema>

export const DeleteProductInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    Id: Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
  },
  { ref: 'DeleteProductInput' },
)

export type DeleteProductInput = Static<typeof DeleteProductInputSchema>

export const DeleteProvisionedProductPlanOutputSchema = Type.Object(
  {},
  { ref: 'DeleteProvisionedProductPlanOutput' },
)

export type DeleteProvisionedProductPlanOutput = Static<
  typeof DeleteProvisionedProductPlanOutputSchema
>

export const IgnoreErrorsSchema = Type.Boolean({ ref: 'IgnoreErrors' })

export type IgnoreErrors = Static<typeof IgnoreErrorsSchema>

export const DeleteProvisionedProductPlanInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PlanId: Type.Intersect([IdSchema, Type.Any({ description: 'The plan identifier.' })]),
    IgnoreErrors: Type.Optional(
      Type.Intersect([
        IgnoreErrorsSchema,
        Type.Any({
          description:
            'If set to true, Service Catalog stops managing the specified provisioned product even if it cannot delete the underlying resources.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteProvisionedProductPlanInput' },
)

export type DeleteProvisionedProductPlanInput = Static<
  typeof DeleteProvisionedProductPlanInputSchema
>

export const DeleteProvisioningArtifactOutputSchema = Type.Object(
  {},
  { ref: 'DeleteProvisioningArtifactOutput' },
)

export type DeleteProvisioningArtifactOutput = Static<typeof DeleteProvisioningArtifactOutputSchema>

export const DeleteProvisioningArtifactInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    ProductId: Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    ProvisioningArtifactId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The identifier of the provisioning artifact.' }),
    ]),
  },
  { ref: 'DeleteProvisioningArtifactInput' },
)

export type DeleteProvisioningArtifactInput = Static<typeof DeleteProvisioningArtifactInputSchema>

export const DeleteServiceActionOutputSchema = Type.Object({}, { ref: 'DeleteServiceActionOutput' })

export type DeleteServiceActionOutput = Static<typeof DeleteServiceActionOutputSchema>

export const DeleteServiceActionInputSchema = Type.Object(
  {
    Id: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
      }),
    ]),
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteServiceActionInput' },
)

export type DeleteServiceActionInput = Static<typeof DeleteServiceActionInputSchema>

export const DeleteTagOptionOutputSchema = Type.Object({}, { ref: 'DeleteTagOptionOutput' })

export type DeleteTagOptionOutput = Static<typeof DeleteTagOptionOutputSchema>

export const DeleteTagOptionInputSchema = Type.Object(
  {
    Id: Type.Intersect([TagOptionIdSchema, Type.Any({ description: 'The TagOption identifier.' })]),
  },
  { ref: 'DeleteTagOptionInput' },
)

export type DeleteTagOptionInput = Static<typeof DeleteTagOptionInputSchema>

export const DescribeConstraintOutputSchema = Type.Object(
  {
    ConstraintDetail: Type.Optional(
      Type.Intersect([
        ConstraintDetailSchema,
        Type.Any({ description: 'Information about the constraint.' }),
      ]),
    ),
    ConstraintParameters: Type.Optional(
      Type.Intersect([
        ConstraintParametersSchema,
        Type.Any({ description: 'The constraint parameters.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({ description: 'The status of the current request.' }),
      ]),
    ),
  },
  { ref: 'DescribeConstraintOutput' },
)

export type DescribeConstraintOutput = Static<typeof DescribeConstraintOutputSchema>

export const DescribeConstraintInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    Id: Type.Intersect([IdSchema, Type.Any({ description: 'The identifier of the constraint.' })]),
  },
  { ref: 'DescribeConstraintInput' },
)

export type DescribeConstraintInput = Static<typeof DescribeConstraintInputSchema>

export const CopyProductStatusSchema = Type.Union(
  [Type.Literal('SUCCEEDED'), Type.Literal('IN_PROGRESS'), Type.Literal('FAILED')],
  { ref: 'CopyProductStatus' },
)

export type CopyProductStatus = Static<typeof CopyProductStatusSchema>

export const StatusDetailSchema = Type.String({ ref: 'StatusDetail' })

export type StatusDetail = Static<typeof StatusDetailSchema>

export const DescribeCopyProductStatusOutputSchema = Type.Object(
  {
    CopyProductStatus: Type.Optional(
      Type.Intersect([
        CopyProductStatusSchema,
        Type.Any({ description: 'The status of the copy product operation.' }),
      ]),
    ),
    TargetProductId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the copied product.' }),
      ]),
    ),
    StatusDetail: Type.Optional(
      Type.Intersect([StatusDetailSchema, Type.Any({ description: 'The status message.' })]),
    ),
  },
  { ref: 'DescribeCopyProductStatusOutput' },
)

export type DescribeCopyProductStatusOutput = Static<typeof DescribeCopyProductStatusOutputSchema>

export const DescribeCopyProductStatusInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    CopyProductToken: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The token for the copy product operation. This token is returned by <a>CopyProduct</a>.',
      }),
    ]),
  },
  { ref: 'DescribeCopyProductStatusInput' },
)

export type DescribeCopyProductStatusInput = Static<typeof DescribeCopyProductStatusInputSchema>

export const TagOptionDetailsSchema = Type.Array(TagOptionDetailSchema, { ref: 'TagOptionDetails' })

export type TagOptionDetails = Static<typeof TagOptionDetailsSchema>

export const BudgetDetailSchema = Type.Object(
  {
    BudgetName: Type.Optional(
      Type.Intersect([
        BudgetNameSchema,
        Type.Any({ description: 'Name of the associated budget.' }),
      ]),
    ),
  },
  { ref: 'BudgetDetail', description: 'Information about a budget.' },
)

export type BudgetDetail = Static<typeof BudgetDetailSchema>

export const BudgetsSchema = Type.Array(BudgetDetailSchema, { ref: 'Budgets' })

export type Budgets = Static<typeof BudgetsSchema>

export const DescribePortfolioOutputSchema = Type.Object(
  {
    PortfolioDetail: Type.Optional(
      Type.Intersect([
        PortfolioDetailSchema,
        Type.Any({ description: 'Information about the portfolio.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'Information about the tags associated with the portfolio.' }),
      ]),
    ),
    TagOptions: Type.Optional(
      Type.Intersect([
        TagOptionDetailsSchema,
        Type.Any({
          description: 'Information about the TagOptions associated with the portfolio.',
        }),
      ]),
    ),
    Budgets: Type.Optional(
      Type.Intersect([
        BudgetsSchema,
        Type.Any({ description: 'Information about the associated budgets.' }),
      ]),
    ),
  },
  { ref: 'DescribePortfolioOutput' },
)

export type DescribePortfolioOutput = Static<typeof DescribePortfolioOutputSchema>

export const DescribePortfolioInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    Id: Type.Intersect([IdSchema, Type.Any({ description: 'The portfolio identifier.' })]),
  },
  { ref: 'DescribePortfolioInput' },
)

export type DescribePortfolioInput = Static<typeof DescribePortfolioInputSchema>

export const ShareStatusSchema = Type.Union(
  [
    Type.Literal('NOT_STARTED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETED'),
    Type.Literal('COMPLETED_WITH_ERRORS'),
    Type.Literal('ERROR'),
  ],
  { ref: 'ShareStatus' },
)

export type ShareStatus = Static<typeof ShareStatusSchema>

export const SuccessfulSharesSchema = Type.Array(AccountIdSchema, { ref: 'SuccessfulShares' })

export type SuccessfulShares = Static<typeof SuccessfulSharesSchema>

export const NamespacesSchema = Type.Array(AccountIdSchema, { ref: 'Namespaces' })

export type Namespaces = Static<typeof NamespacesSchema>

export const MessageSchema = Type.String({ ref: 'Message' })

export type Message = Static<typeof MessageSchema>

export const ErrorSchema = Type.String({ ref: 'Error' })

export type Error = Static<typeof ErrorSchema>

export const ShareErrorSchema = Type.Object(
  {
    Accounts: Type.Optional(
      Type.Intersect([
        NamespacesSchema,
        Type.Any({ description: 'List of accounts impacted by the error.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([MessageSchema, Type.Any({ description: 'Information about the error.' })]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        ErrorSchema,
        Type.Any({ description: 'Error type that happened when processing the operation.' }),
      ]),
    ),
  },
  { ref: 'ShareError', description: 'Errors that occurred during the portfolio share operation.' },
)

export type ShareError = Static<typeof ShareErrorSchema>

export const ShareErrorsSchema = Type.Array(ShareErrorSchema, { ref: 'ShareErrors' })

export type ShareErrors = Static<typeof ShareErrorsSchema>

export const ShareDetailsSchema = Type.Object(
  {
    SuccessfulShares: Type.Optional(
      Type.Intersect([
        SuccessfulSharesSchema,
        Type.Any({ description: 'List of accounts for whom the operation succeeded.' }),
      ]),
    ),
    ShareErrors: Type.Optional(
      Type.Intersect([ShareErrorsSchema, Type.Any({ description: 'List of errors.' })]),
    ),
  },
  { ref: 'ShareDetails', description: 'Information about the portfolio share operation.' },
)

export type ShareDetails = Static<typeof ShareDetailsSchema>

export const DescribePortfolioShareStatusOutputSchema = Type.Object(
  {
    PortfolioShareToken: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The token for the portfolio share operation. For example, <code>share-6v24abcdefghi</code>.',
        }),
      ]),
    ),
    PortfolioId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The portfolio identifier.' })]),
    ),
    OrganizationNodeValue: Type.Optional(
      Type.Intersect([
        OrganizationNodeValueSchema,
        Type.Any({
          description:
            'Organization node identifier. It can be either account id, organizational unit id or organization id.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ShareStatusSchema,
        Type.Any({ description: 'Status of the portfolio share operation.' }),
      ]),
    ),
    ShareDetails: Type.Optional(
      Type.Intersect([
        ShareDetailsSchema,
        Type.Any({ description: 'Information about the portfolio share operation.' }),
      ]),
    ),
  },
  { ref: 'DescribePortfolioShareStatusOutput' },
)

export type DescribePortfolioShareStatusOutput = Static<
  typeof DescribePortfolioShareStatusOutputSchema
>

export const DescribePortfolioShareStatusInputSchema = Type.Object(
  {
    PortfolioShareToken: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The token for the portfolio share operation. This token is returned either by CreatePortfolioShare or by DeletePortfolioShare.',
      }),
    ]),
  },
  { ref: 'DescribePortfolioShareStatusInput' },
)

export type DescribePortfolioShareStatusInput = Static<
  typeof DescribePortfolioShareStatusInputSchema
>

export const PageTokenSchema = Type.String({
  ref: 'PageToken',
  pattern: '[\\u0009\\u000a\\u000d\\u0020-\\uD7FF\\uE000-\\uFFFD]*',
  maxLength: 2024,
})

export type PageToken = Static<typeof PageTokenSchema>

export const DescribePortfolioShareTypeSchema = Type.Union(
  [
    Type.Literal('ACCOUNT'),
    Type.Literal('ORGANIZATION'),
    Type.Literal('ORGANIZATIONAL_UNIT'),
    Type.Literal('ORGANIZATION_MEMBER_ACCOUNT'),
  ],
  { ref: 'DescribePortfolioShareType' },
)

export type DescribePortfolioShareType = Static<typeof DescribePortfolioShareTypeSchema>

export const PortfolioShareDetailSchema = Type.Object(
  {
    PrincipalId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            '<p>The identifier of the recipient entity that received the portfolio share. The recipient entity can be one of the following:</p> <p>1. An external account.</p> <p>2. An organziation member account.</p> <p>3. An organzational unit (OU).</p> <p>4. The organization itself. (This shares with every account in the organization).</p>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        DescribePortfolioShareTypeSchema,
        Type.Any({ description: 'The type of the portfolio share.' }),
      ]),
    ),
    Accepted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the shared portfolio is imported by the recipient account. If the recipient is in an organization node, the share is automatically imported, and the field is always set to true.',
        }),
      ]),
    ),
    ShareTagOptions: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether TagOptions sharing is enabled or disabled for the portfolio share.',
        }),
      ]),
    ),
    SharePrincipals: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates if <code>Principal</code> sharing is enabled or disabled for the portfolio share. ',
        }),
      ]),
    ),
  },
  { ref: 'PortfolioShareDetail', description: 'Information about the portfolio share.' },
)

export type PortfolioShareDetail = Static<typeof PortfolioShareDetailSchema>

export const PortfolioShareDetailsSchema = Type.Array(PortfolioShareDetailSchema, {
  ref: 'PortfolioShareDetails',
})

export type PortfolioShareDetails = Static<typeof PortfolioShareDetailsSchema>

export const DescribePortfolioSharesOutputSchema = Type.Object(
  {
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
    PortfolioShareDetails: Type.Optional(
      Type.Intersect([
        PortfolioShareDetailsSchema,
        Type.Any({ description: 'Summaries about each of the portfolio shares.' }),
      ]),
    ),
  },
  { ref: 'DescribePortfolioSharesOutput' },
)

export type DescribePortfolioSharesOutput = Static<typeof DescribePortfolioSharesOutputSchema>

export const PageSizeMax100Schema = Type.Integer({
  ref: 'PageSizeMax100',
  minimum: 0,
  maximum: 100,
})

export type PageSizeMax100 = Static<typeof PageSizeMax100Schema>

export const DescribePortfolioSharesInputSchema = Type.Object(
  {
    PortfolioId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier of the portfolio for which shares will be retrieved.',
      }),
    ]),
    Type: Type.Intersect([
      DescribePortfolioShareTypeSchema,
      Type.Any({
        description:
          '<p>The type of portfolio share to summarize. This field acts as a filter on the type of portfolio share, which can be one of the following:</p> <p>1. <code>ACCOUNT</code> - Represents an external account to account share.</p> <p>2. <code>ORGANIZATION</code> - Represents a share to an organization. This share is available to every account in the organization.</p> <p>3. <code>ORGANIZATIONAL_UNIT</code> - Represents a share to an organizational unit.</p> <p>4. <code>ORGANIZATION_MEMBER_ACCOUNT</code> - Represents a share to an account in the organization.</p>',
      }),
    ]),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeMax100Schema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
  },
  { ref: 'DescribePortfolioSharesInput' },
)

export type DescribePortfolioSharesInput = Static<typeof DescribePortfolioSharesInputSchema>

export const ProvisioningArtifactCreatedTimeSchema = Type.String({
  ref: 'ProvisioningArtifactCreatedTime',
  format: 'date-time',
})

export type ProvisioningArtifactCreatedTime = Static<typeof ProvisioningArtifactCreatedTimeSchema>

export const ProvisioningArtifactSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the provisioning artifact.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactNameSchema,
        Type.Any({ description: 'The name of the provisioning artifact.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactDescriptionSchema,
        Type.Any({ description: 'The description of the provisioning artifact.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactCreatedTimeSchema,
        Type.Any({ description: 'The UTC time stamp of the creation time.' }),
      ]),
    ),
    Guidance: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactGuidanceSchema,
        Type.Any({
          description:
            'Information set by the administrator to provide guidance to end users about which provisioning artifacts to use.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProvisioningArtifact',
    description:
      'Information about a provisioning artifact. A provisioning artifact is also known as a product version.',
  },
)

export type ProvisioningArtifact = Static<typeof ProvisioningArtifactSchema>

export const ProvisioningArtifactsSchema = Type.Array(ProvisioningArtifactSchema, {
  ref: 'ProvisioningArtifacts',
})

export type ProvisioningArtifacts = Static<typeof ProvisioningArtifactsSchema>

export const PortfolioNameSchema = Type.String({ ref: 'PortfolioName' })

export type PortfolioName = Static<typeof PortfolioNameSchema>

export const LaunchPathSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The identifier of the launch path.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        PortfolioNameSchema,
        Type.Any({ description: 'The name of the launch path.' }),
      ]),
    ),
  },
  { ref: 'LaunchPath', description: 'A launch path object.' },
)

export type LaunchPath = Static<typeof LaunchPathSchema>

export const LaunchPathsSchema = Type.Array(LaunchPathSchema, { ref: 'LaunchPaths' })

export type LaunchPaths = Static<typeof LaunchPathsSchema>

export const DescribeProductOutputSchema = Type.Object(
  {
    ProductViewSummary: Type.Optional(
      Type.Intersect([
        ProductViewSummarySchema,
        Type.Any({ description: 'Summary information about the product view.' }),
      ]),
    ),
    ProvisioningArtifacts: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactsSchema,
        Type.Any({
          description: 'Information about the provisioning artifacts for the specified product.',
        }),
      ]),
    ),
    Budgets: Type.Optional(
      Type.Intersect([
        BudgetsSchema,
        Type.Any({ description: 'Information about the associated budgets.' }),
      ]),
    ),
    LaunchPaths: Type.Optional(
      Type.Intersect([
        LaunchPathsSchema,
        Type.Any({ description: 'Information about the associated launch paths.' }),
      ]),
    ),
  },
  { ref: 'DescribeProductOutput' },
)

export type DescribeProductOutput = Static<typeof DescribeProductOutputSchema>

export const DescribeProductInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([ProductViewNameSchema, Type.Any({ description: 'The product name.' })]),
    ),
  },
  { ref: 'DescribeProductInput' },
)

export type DescribeProductInput = Static<typeof DescribeProductInputSchema>

export const ProvisioningArtifactSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the provisioning artifact.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactNameSchema,
        Type.Any({ description: 'The name of the provisioning artifact.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactDescriptionSchema,
        Type.Any({ description: 'The description of the provisioning artifact.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactCreatedTimeSchema,
        Type.Any({ description: 'The UTC time stamp of the creation time.' }),
      ]),
    ),
    ProvisioningArtifactMetadata: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactInfoSchema,
        Type.Any({
          description:
            'The metadata for the provisioning artifact. This is used with Amazon Web Services Marketplace products.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProvisioningArtifactSummary',
    description:
      'Summary information about a provisioning artifact (also known as a version) for a product.',
  },
)

export type ProvisioningArtifactSummary = Static<typeof ProvisioningArtifactSummarySchema>

export const ProvisioningArtifactSummariesSchema = Type.Array(ProvisioningArtifactSummarySchema, {
  ref: 'ProvisioningArtifactSummaries',
})

export type ProvisioningArtifactSummaries = Static<typeof ProvisioningArtifactSummariesSchema>

export const DescribeProductAsAdminOutputSchema = Type.Object(
  {
    ProductViewDetail: Type.Optional(
      Type.Intersect([
        ProductViewDetailSchema,
        Type.Any({ description: 'Information about the product view.' }),
      ]),
    ),
    ProvisioningArtifactSummaries: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactSummariesSchema,
        Type.Any({
          description:
            'Information about the provisioning artifacts (also known as versions) for the specified product.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'Information about the tags associated with the product.' }),
      ]),
    ),
    TagOptions: Type.Optional(
      Type.Intersect([
        TagOptionDetailsSchema,
        Type.Any({ description: 'Information about the TagOptions associated with the product.' }),
      ]),
    ),
    Budgets: Type.Optional(
      Type.Intersect([
        BudgetsSchema,
        Type.Any({ description: 'Information about the associated budgets.' }),
      ]),
    ),
  },
  { ref: 'DescribeProductAsAdminOutput' },
)

export type DescribeProductAsAdminOutput = Static<typeof DescribeProductAsAdminOutputSchema>

export const DescribeProductAsAdminInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([ProductViewNameSchema, Type.Any({ description: 'The product name.' })]),
    ),
    SourcePortfolioId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            '<p>The unique identifier of the shared portfolio that the specified product is associated with.</p> <p>You can provide this parameter to retrieve the shared TagOptions associated with the product. If this parameter is provided and if TagOptions sharing is enabled in the portfolio share, the API returns both local and shared TagOptions associated with the product. Otherwise only local TagOptions will be returned. </p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeProductAsAdminInput' },
)

export type DescribeProductAsAdminInput = Static<typeof DescribeProductAsAdminInputSchema>

export const DescribeProductViewOutputSchema = Type.Object(
  {
    ProductViewSummary: Type.Optional(
      Type.Intersect([
        ProductViewSummarySchema,
        Type.Any({ description: 'Summary information about the product.' }),
      ]),
    ),
    ProvisioningArtifacts: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactsSchema,
        Type.Any({ description: 'Information about the provisioning artifacts for the product.' }),
      ]),
    ),
  },
  { ref: 'DescribeProductViewOutput' },
)

export type DescribeProductViewOutput = Static<typeof DescribeProductViewOutputSchema>

export const DescribeProductViewInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    Id: Type.Intersect([IdSchema, Type.Any({ description: 'The product view identifier.' })]),
  },
  { ref: 'DescribeProductViewInput' },
)

export type DescribeProductViewInput = Static<typeof DescribeProductViewInputSchema>

export const ProvisionedProductNameOrArnSchema = Type.String({
  ref: 'ProvisionedProductNameOrArn',
  pattern:
    '[a-zA-Z0-9][a-zA-Z0-9._-]{0,127}|arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
  minLength: 1,
  maxLength: 1224,
})

export type ProvisionedProductNameOrArn = Static<typeof ProvisionedProductNameOrArnSchema>

export const ProvisionedProductTypeSchema = Type.String({ ref: 'ProvisionedProductType' })

export type ProvisionedProductType = Static<typeof ProvisionedProductTypeSchema>

export const ProvisionedProductIdSchema = Type.String({ ref: 'ProvisionedProductId' })

export type ProvisionedProductId = Static<typeof ProvisionedProductIdSchema>

export const ProvisionedProductStatusSchema = Type.Union(
  [
    Type.Literal('AVAILABLE'),
    Type.Literal('UNDER_CHANGE'),
    Type.Literal('TAINTED'),
    Type.Literal('ERROR'),
    Type.Literal('PLAN_IN_PROGRESS'),
  ],
  { ref: 'ProvisionedProductStatus' },
)

export type ProvisionedProductStatus = Static<typeof ProvisionedProductStatusSchema>

export const ProvisionedProductStatusMessageSchema = Type.String({
  ref: 'ProvisionedProductStatusMessage',
})

export type ProvisionedProductStatusMessage = Static<typeof ProvisionedProductStatusMessageSchema>

export const LastRequestIdSchema = Type.String({ ref: 'LastRequestId' })

export type LastRequestId = Static<typeof LastRequestIdSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: 'arn:[a-z0-9-\\.]{1,63}:iam::[a-z0-9-\\.]{0,63}:role\\/.{0,1023}',
  minLength: 1,
  maxLength: 1224,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const ProvisionedProductDetailSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ProvisionedProductNameOrArnSchema,
        Type.Any({ description: 'The user-friendly name of the provisioned product.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ProvisionedProductNameOrArnSchema,
        Type.Any({ description: 'The ARN of the provisioned product.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ProvisionedProductTypeSchema,
        Type.Any({
          description:
            'The type of provisioned product. The supported values are <code>CFN_STACK</code> and <code>CFN_STACKSET</code>.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        ProvisionedProductIdSchema,
        Type.Any({ description: 'The identifier of the provisioned product.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ProvisionedProductStatusSchema,
        Type.Any({
          description:
            '<p>The current status of the provisioned product.</p> <ul> <li> <p> <code>AVAILABLE</code> - Stable state, ready to perform any operation. The most recent operation succeeded and completed.</p> </li> <li> <p> <code>UNDER_CHANGE</code> - Transitive state. Operations performed might not have valid results. Wait for an <code>AVAILABLE</code> status before performing operations.</p> </li> <li> <p> <code>TAINTED</code> - Stable state, ready to perform any operation. The stack has completed the requested operation but is not exactly what was requested. For example, a request to update to a new version failed and the stack rolled back to the current version.</p> </li> <li> <p> <code>ERROR</code> - An unexpected error occurred. The provisioned product exists but the stack is not running. For example, CloudFormation received a parameter value that was not valid and could not launch the stack.</p> </li> <li> <p> <code>PLAN_IN_PROGRESS</code> - Transitive state. The plan operations were performed to provision a new product, but resources have not yet been created. After reviewing the list of resources to be created, execute the plan. Wait for an <code>AVAILABLE</code> status before performing operations.</p> </li> </ul>',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        ProvisionedProductStatusMessageSchema,
        Type.Any({ description: 'The current status message of the provisioned product.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        CreatedTimeSchema,
        Type.Any({ description: 'The UTC time stamp of the creation time.' }),
      ]),
    ),
    IdempotencyToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
        }),
      ]),
    ),
    LastRecordId: Type.Optional(
      Type.Intersect([
        LastRequestIdSchema,
        Type.Any({
          description:
            'The record identifier of the last request performed on this provisioned product.',
        }),
      ]),
    ),
    LastProvisioningRecordId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            '<p>The record identifier of the last request performed on this provisioned product of the following types:</p> <ul> <li> <p> ProvisionedProduct </p> </li> <li> <p> UpdateProvisionedProduct </p> </li> <li> <p> ExecuteProvisionedProductPlan </p> </li> <li> <p> TerminateProvisionedProduct </p> </li> </ul>',
        }),
      ]),
    ),
    LastSuccessfulProvisioningRecordId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            '<p>The record identifier of the last successful request performed on this provisioned product of the following types:</p> <ul> <li> <p> ProvisionedProduct </p> </li> <li> <p> UpdateProvisionedProduct </p> </li> <li> <p> ExecuteProvisionedProductPlan </p> </li> <li> <p> TerminateProvisionedProduct </p> </li> </ul>',
        }),
      ]),
    ),
    ProductId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
        }),
      ]),
    ),
    ProvisioningArtifactId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
        }),
      ]),
    ),
    LaunchRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description: 'The ARN of the launch role associated with the provisioned product.',
        }),
      ]),
    ),
  },
  { ref: 'ProvisionedProductDetail', description: 'Information about a provisioned product.' },
)

export type ProvisionedProductDetail = Static<typeof ProvisionedProductDetailSchema>

export const CloudWatchDashboardNameSchema = Type.String({ ref: 'CloudWatchDashboardName' })

export type CloudWatchDashboardName = Static<typeof CloudWatchDashboardNameSchema>

export const CloudWatchDashboardSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        CloudWatchDashboardNameSchema,
        Type.Any({ description: 'The name of the CloudWatch dashboard.' }),
      ]),
    ),
  },
  { ref: 'CloudWatchDashboard', description: 'Information about a CloudWatch dashboard.' },
)

export type CloudWatchDashboard = Static<typeof CloudWatchDashboardSchema>

export const CloudWatchDashboardsSchema = Type.Array(CloudWatchDashboardSchema, {
  ref: 'CloudWatchDashboards',
})

export type CloudWatchDashboards = Static<typeof CloudWatchDashboardsSchema>

export const DescribeProvisionedProductOutputSchema = Type.Object(
  {
    ProvisionedProductDetail: Type.Optional(
      Type.Intersect([
        ProvisionedProductDetailSchema,
        Type.Any({ description: 'Information about the provisioned product.' }),
      ]),
    ),
    CloudWatchDashboards: Type.Optional(
      Type.Intersect([
        CloudWatchDashboardsSchema,
        Type.Any({
          description: 'Any CloudWatch dashboards that were created when provisioning the product.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeProvisionedProductOutput' },
)

export type DescribeProvisionedProductOutput = Static<typeof DescribeProvisionedProductOutputSchema>

export const DescribeProvisionedProductInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            '<p>The provisioned product identifier. You must provide the name or ID, but not both.</p> <p>If you do not provide a name or ID, or you provide both name and ID, an <code>InvalidParametersException</code> will occur.</p>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ProvisionedProductNameSchema,
        Type.Any({
          description:
            '<p>The name of the provisioned product. You must provide the name or ID, but not both.</p> <p>If you do not provide a name or ID, or you provide both name and ID, an <code>InvalidParametersException</code> will occur.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeProvisionedProductInput',
    description:
      'DescribeProvisionedProductAPI input structure. AcceptLanguage - [Optional] The language code for localization. Id - [Optional] The provisioned product identifier. Name - [Optional] Another provisioned product identifier. Customers must provide either Id or Name.',
  },
)

export type DescribeProvisionedProductInput = Static<typeof DescribeProvisionedProductInputSchema>

export const ProvisionedProductPlanStatusSchema = Type.Union(
  [
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('CREATE_SUCCESS'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('EXECUTE_IN_PROGRESS'),
    Type.Literal('EXECUTE_SUCCESS'),
    Type.Literal('EXECUTE_FAILED'),
  ],
  { ref: 'ProvisionedProductPlanStatus' },
)

export type ProvisionedProductPlanStatus = Static<typeof ProvisionedProductPlanStatusSchema>

export const UpdatedTimeSchema = Type.String({ ref: 'UpdatedTime', format: 'date-time' })

export type UpdatedTime = Static<typeof UpdatedTimeSchema>

export const StatusMessageSchema = Type.String({
  ref: 'StatusMessage',
  pattern: '[\\u0009\\u000a\\u000d\\u0020-\\uD7FF\\uE000-\\uFFFD]*',
})

export type StatusMessage = Static<typeof StatusMessageSchema>

export const ProvisionedProductPlanDetailsSchema = Type.Object(
  {
    CreatedTime: Type.Optional(
      Type.Intersect([
        CreatedTimeSchema,
        Type.Any({ description: 'The UTC time stamp of the creation time.' }),
      ]),
    ),
    PathId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>.',
        }),
      ]),
    ),
    ProductId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    ),
    PlanName: Type.Optional(
      Type.Intersect([
        ProvisionedProductPlanNameSchema,
        Type.Any({ description: 'The name of the plan.' }),
      ]),
    ),
    PlanId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The plan identifier.' })]),
    ),
    ProvisionProductId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    ),
    ProvisionProductName: Type.Optional(
      Type.Intersect([
        ProvisionedProductNameSchema,
        Type.Any({ description: 'The user-friendly name of the provisioned product.' }),
      ]),
    ),
    PlanType: Type.Optional(
      Type.Intersect([
        ProvisionedProductPlanTypeSchema,
        Type.Any({ description: 'The plan type.' }),
      ]),
    ),
    ProvisioningArtifactId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the provisioning artifact.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ProvisionedProductPlanStatusSchema,
        Type.Any({ description: 'The status.' }),
      ]),
    ),
    UpdatedTime: Type.Optional(
      Type.Intersect([
        UpdatedTimeSchema,
        Type.Any({ description: 'The UTC time stamp when the plan was last updated.' }),
      ]),
    ),
    NotificationArns: Type.Optional(
      Type.Intersect([
        NotificationArnsSchema,
        Type.Any({
          description:
            'Passed to CloudFormation. The SNS topic ARNs to which to publish stack-related events.',
        }),
      ]),
    ),
    ProvisioningParameters: Type.Optional(
      Type.Intersect([
        UpdateProvisioningParametersSchema,
        Type.Any({
          description:
            'Parameters specified by the administrator that are required for provisioning the product.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'One or more tags.' })]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([StatusMessageSchema, Type.Any({ description: 'The status message.' })]),
    ),
  },
  { ref: 'ProvisionedProductPlanDetails', description: 'Information about a plan.' },
)

export type ProvisionedProductPlanDetails = Static<typeof ProvisionedProductPlanDetailsSchema>

export const ChangeActionSchema = Type.Union(
  [Type.Literal('ADD'), Type.Literal('MODIFY'), Type.Literal('REMOVE')],
  { ref: 'ChangeAction' },
)

export type ChangeAction = Static<typeof ChangeActionSchema>

export const LogicalResourceIdSchema = Type.String({ ref: 'LogicalResourceId' })

export type LogicalResourceId = Static<typeof LogicalResourceIdSchema>

export const PhysicalResourceIdSchema = Type.String({ ref: 'PhysicalResourceId' })

export type PhysicalResourceId = Static<typeof PhysicalResourceIdSchema>

export const PlanResourceTypeSchema = Type.String({
  ref: 'PlanResourceType',
  minLength: 1,
  maxLength: 256,
})

export type PlanResourceType = Static<typeof PlanResourceTypeSchema>

export const ReplacementSchema = Type.Union(
  [Type.Literal('TRUE'), Type.Literal('FALSE'), Type.Literal('CONDITIONAL')],
  { ref: 'Replacement' },
)

export type Replacement = Static<typeof ReplacementSchema>

export const ResourceAttributeSchema = Type.Union(
  [
    Type.Literal('PROPERTIES'),
    Type.Literal('METADATA'),
    Type.Literal('CREATIONPOLICY'),
    Type.Literal('UPDATEPOLICY'),
    Type.Literal('DELETIONPOLICY'),
    Type.Literal('TAGS'),
  ],
  { ref: 'ResourceAttribute' },
)

export type ResourceAttribute = Static<typeof ResourceAttributeSchema>

export const ScopeSchema = Type.Array(ResourceAttributeSchema, { ref: 'Scope' })

export type Scope = Static<typeof ScopeSchema>

export const PropertyNameSchema = Type.String({ ref: 'PropertyName' })

export type PropertyName = Static<typeof PropertyNameSchema>

export const RequiresRecreationSchema = Type.Union(
  [Type.Literal('NEVER'), Type.Literal('CONDITIONALLY'), Type.Literal('ALWAYS')],
  { ref: 'RequiresRecreation' },
)

export type RequiresRecreation = Static<typeof RequiresRecreationSchema>

export const ResourceTargetDefinitionSchema = Type.Object(
  {
    Attribute: Type.Optional(
      Type.Intersect([
        ResourceAttributeSchema,
        Type.Any({ description: 'The attribute to be changed.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        PropertyNameSchema,
        Type.Any({
          description:
            'If the attribute is <code>Properties</code>, the value is the name of the property. Otherwise, the value is null.',
        }),
      ]),
    ),
    RequiresRecreation: Type.Optional(
      Type.Intersect([
        RequiresRecreationSchema,
        Type.Any({
          description:
            'If the attribute is <code>Properties</code>, indicates whether a change to this property causes the resource to be re-created.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceTargetDefinition',
    description: 'Information about a change to a resource attribute.',
  },
)

export type ResourceTargetDefinition = Static<typeof ResourceTargetDefinitionSchema>

export const EvaluationTypeSchema = Type.Union([Type.Literal('STATIC'), Type.Literal('DYNAMIC')], {
  ref: 'EvaluationType',
})

export type EvaluationType = Static<typeof EvaluationTypeSchema>

export const CausingEntitySchema = Type.String({ ref: 'CausingEntity' })

export type CausingEntity = Static<typeof CausingEntitySchema>

export const ResourceChangeDetailSchema = Type.Object(
  {
    Target: Type.Optional(
      Type.Intersect([
        ResourceTargetDefinitionSchema,
        Type.Any({ description: 'Information about the resource attribute to be modified.' }),
      ]),
    ),
    Evaluation: Type.Optional(
      Type.Intersect([
        EvaluationTypeSchema,
        Type.Any({
          description:
            'For static evaluations, the value of the resource attribute will change and the new value is known. For dynamic evaluations, the value might change, and any new value will be determined when the plan is updated.',
        }),
      ]),
    ),
    CausingEntity: Type.Optional(
      Type.Intersect([
        CausingEntitySchema,
        Type.Any({ description: 'The ID of the entity that caused the change.' }),
      ]),
    ),
  },
  {
    ref: 'ResourceChangeDetail',
    description: 'Information about a change to a resource attribute.',
  },
)

export type ResourceChangeDetail = Static<typeof ResourceChangeDetailSchema>

export const ResourceChangeDetailsSchema = Type.Array(ResourceChangeDetailSchema, {
  ref: 'ResourceChangeDetails',
})

export type ResourceChangeDetails = Static<typeof ResourceChangeDetailsSchema>

export const ResourceChangeSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([ChangeActionSchema, Type.Any({ description: 'The change action.' })]),
    ),
    LogicalResourceId: Type.Optional(
      Type.Intersect([
        LogicalResourceIdSchema,
        Type.Any({
          description: 'The ID of the resource, as defined in the CloudFormation template.',
        }),
      ]),
    ),
    PhysicalResourceId: Type.Optional(
      Type.Intersect([
        PhysicalResourceIdSchema,
        Type.Any({ description: 'The ID of the resource, if it was already created.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([PlanResourceTypeSchema, Type.Any({ description: 'The type of resource.' })]),
    ),
    Replacement: Type.Optional(
      Type.Intersect([
        ReplacementSchema,
        Type.Any({
          description:
            'If the change type is <code>Modify</code>, indicates whether the existing resource is deleted and replaced with a new one.',
        }),
      ]),
    ),
    Scope: Type.Optional(
      Type.Intersect([ScopeSchema, Type.Any({ description: 'The change scope.' })]),
    ),
    Details: Type.Optional(
      Type.Intersect([
        ResourceChangeDetailsSchema,
        Type.Any({ description: 'Information about the resource changes.' }),
      ]),
    ),
  },
  {
    ref: 'ResourceChange',
    description: 'Information about a resource change that will occur when a plan is executed.',
  },
)

export type ResourceChange = Static<typeof ResourceChangeSchema>

export const ResourceChangesSchema = Type.Array(ResourceChangeSchema, { ref: 'ResourceChanges' })

export type ResourceChanges = Static<typeof ResourceChangesSchema>

export const DescribeProvisionedProductPlanOutputSchema = Type.Object(
  {
    ProvisionedProductPlanDetails: Type.Optional(
      Type.Intersect([
        ProvisionedProductPlanDetailsSchema,
        Type.Any({ description: 'Information about the plan.' }),
      ]),
    ),
    ResourceChanges: Type.Optional(
      Type.Intersect([
        ResourceChangesSchema,
        Type.Any({
          description:
            'Information about the resource changes that will occur when the plan is executed.',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeProvisionedProductPlanOutput' },
)

export type DescribeProvisionedProductPlanOutput = Static<
  typeof DescribeProvisionedProductPlanOutputSchema
>

export const PageSizeSchema = Type.Integer({ ref: 'PageSize', minimum: 0, maximum: 20 })

export type PageSize = Static<typeof PageSizeSchema>

export const DescribeProvisionedProductPlanInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PlanId: Type.Intersect([IdSchema, Type.Any({ description: 'The plan identifier.' })]),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeProvisionedProductPlanInput' },
)

export type DescribeProvisionedProductPlanInput = Static<
  typeof DescribeProvisionedProductPlanInputSchema
>

export const DescribeProvisioningArtifactOutputSchema = Type.Object(
  {
    ProvisioningArtifactDetail: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactDetailSchema,
        Type.Any({ description: 'Information about the provisioning artifact.' }),
      ]),
    ),
    Info: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactInfoSchema,
        Type.Any({
          description:
            'The URL of the CloudFormation template in Amazon S3 or GitHub in JSON format.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({ description: 'The status of the current request.' }),
      ]),
    ),
  },
  { ref: 'DescribeProvisioningArtifactOutput' },
)

export type DescribeProvisioningArtifactOutput = Static<
  typeof DescribeProvisioningArtifactOutputSchema
>

export const VerboseSchema = Type.Boolean({ ref: 'Verbose' })

export type Verbose = Static<typeof VerboseSchema>

export const DescribeProvisioningArtifactInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    ProvisioningArtifactId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the provisioning artifact.' }),
      ]),
    ),
    ProductId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    ),
    ProvisioningArtifactName: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactNameSchema,
        Type.Any({ description: 'The provisioning artifact name.' }),
      ]),
    ),
    ProductName: Type.Optional(
      Type.Intersect([ProductViewNameSchema, Type.Any({ description: 'The product name.' })]),
    ),
    Verbose: Type.Optional(
      Type.Intersect([
        VerboseSchema,
        Type.Any({ description: 'Indicates whether a verbose level of detail is enabled.' }),
      ]),
    ),
  },
  { ref: 'DescribeProvisioningArtifactInput' },
)

export type DescribeProvisioningArtifactInput = Static<
  typeof DescribeProvisioningArtifactInputSchema
>

export const DefaultValueSchema = Type.String({ ref: 'DefaultValue' })

export type DefaultValue = Static<typeof DefaultValueSchema>

export const ParameterTypeSchema = Type.String({ ref: 'ParameterType' })

export type ParameterType = Static<typeof ParameterTypeSchema>

export const NoEchoSchema = Type.Boolean({ ref: 'NoEcho' })

export type NoEcho = Static<typeof NoEchoSchema>

export const DescriptionSchema = Type.String({ ref: 'Description' })

export type Description = Static<typeof DescriptionSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const AllowedValuesSchema = Type.Array(StringSchema, { ref: 'AllowedValues' })

export type AllowedValues = Static<typeof AllowedValuesSchema>

export const ParameterConstraintsSchema = Type.Object(
  {
    AllowedValues: Type.Optional(
      Type.Intersect([
        AllowedValuesSchema,
        Type.Any({
          description: 'The values that the administrator has allowed for the parameter.',
        }),
      ]),
    ),
    AllowedPattern: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A regular expression that represents the patterns that allow for <code>String</code> types. The pattern must match the entire parameter value provided.',
        }),
      ]),
    ),
    ConstraintDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A string that explains a constraint when the constraint is violated. For example, without a constraint description, a parameter that has an allowed pattern of <code>[A-Za-z0-9]+</code> displays the following error message when the user specifies an invalid value:</p> <p> <code>Malformed input-Parameter MyParameter must match pattern [A-Za-z0-9]+</code> </p> <p>By adding a constraint description, such as must only contain letters (uppercase and lowercase) and numbers, you can display the following customized error message:</p> <p> <code>Malformed input-Parameter MyParameter must only contain uppercase and lowercase letters and numbers.</code> </p>',
        }),
      ]),
    ),
    MaxLength: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An integer value that determines the largest number of characters you want to allow for <code>String</code> types. ',
        }),
      ]),
    ),
    MinLength: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An integer value that determines the smallest number of characters you want to allow for <code>String</code> types.',
        }),
      ]),
    ),
    MaxValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A numeric value that determines the largest numeric value you want to allow for <code>Number</code> types.',
        }),
      ]),
    ),
    MinValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A numeric value that determines the smallest numeric value you want to allow for <code>Number</code> types. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ParameterConstraints',
    description: 'The constraints that the administrator has put on the parameter.',
  },
)

export type ParameterConstraints = Static<typeof ParameterConstraintsSchema>

export const ProvisioningArtifactParameterSchema = Type.Object(
  {
    ParameterKey: Type.Optional(
      Type.Intersect([ParameterKeySchema, Type.Any({ description: 'The parameter key.' })]),
    ),
    DefaultValue: Type.Optional(
      Type.Intersect([DefaultValueSchema, Type.Any({ description: 'The default value.' })]),
    ),
    ParameterType: Type.Optional(
      Type.Intersect([ParameterTypeSchema, Type.Any({ description: 'The parameter type.' })]),
    ),
    IsNoEcho: Type.Optional(
      Type.Intersect([
        NoEchoSchema,
        Type.Any({
          description:
            'If this value is true, the value for this parameter is obfuscated from view when the parameter is retrieved. This parameter is used to hide sensitive information.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the parameter.' }),
      ]),
    ),
    ParameterConstraints: Type.Optional(
      Type.Intersect([
        ParameterConstraintsSchema,
        Type.Any({ description: 'Constraints that the administrator has put on a parameter.' }),
      ]),
    ),
  },
  {
    ref: 'ProvisioningArtifactParameter',
    description: 'Information about a parameter used to provision a product.',
  },
)

export type ProvisioningArtifactParameter = Static<typeof ProvisioningArtifactParameterSchema>

export const ProvisioningArtifactParametersSchema = Type.Array(
  ProvisioningArtifactParameterSchema,
  { ref: 'ProvisioningArtifactParameters' },
)

export type ProvisioningArtifactParameters = Static<typeof ProvisioningArtifactParametersSchema>

export const ConstraintSummarySchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        ConstraintTypeSchema,
        Type.Any({
          description:
            '<p>The type of constraint.</p> <ul> <li> <p> <code>LAUNCH</code> </p> </li> <li> <p> <code>NOTIFICATION</code> </p> </li> <li> <p>STACKSET</p> </li> <li> <p> <code>TEMPLATE</code> </p> </li> </ul>',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ConstraintDescriptionSchema,
        Type.Any({ description: 'The description of the constraint.' }),
      ]),
    ),
  },
  { ref: 'ConstraintSummary', description: 'Summary information about a constraint.' },
)

export type ConstraintSummary = Static<typeof ConstraintSummarySchema>

export const ConstraintSummariesSchema = Type.Array(ConstraintSummarySchema, {
  ref: 'ConstraintSummaries',
})

export type ConstraintSummaries = Static<typeof ConstraintSummariesSchema>

export const InstructionTypeSchema = Type.String({ ref: 'InstructionType' })

export type InstructionType = Static<typeof InstructionTypeSchema>

export const InstructionValueSchema = Type.String({ ref: 'InstructionValue' })

export type InstructionValue = Static<typeof InstructionValueSchema>

export const UsageInstructionSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        InstructionTypeSchema,
        Type.Any({ description: 'The usage instruction type for the value.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        InstructionValueSchema,
        Type.Any({ description: 'The usage instruction value for this type.' }),
      ]),
    ),
  },
  { ref: 'UsageInstruction', description: 'Additional information provided by the administrator.' },
)

export type UsageInstruction = Static<typeof UsageInstructionSchema>

export const UsageInstructionsSchema = Type.Array(UsageInstructionSchema, {
  ref: 'UsageInstructions',
})

export type UsageInstructions = Static<typeof UsageInstructionsSchema>

export const TagOptionValuesSchema = Type.Array(TagOptionValueSchema, { ref: 'TagOptionValues' })

export type TagOptionValues = Static<typeof TagOptionValuesSchema>

export const TagOptionSummarySchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([TagOptionKeySchema, Type.Any({ description: 'The TagOption key.' })]),
    ),
    Values: Type.Optional(
      Type.Intersect([TagOptionValuesSchema, Type.Any({ description: 'The TagOption value.' })]),
    ),
  },
  { ref: 'TagOptionSummary', description: 'Summary information about a TagOption.' },
)

export type TagOptionSummary = Static<typeof TagOptionSummarySchema>

export const TagOptionSummariesSchema = Type.Array(TagOptionSummarySchema, {
  ref: 'TagOptionSummaries',
})

export type TagOptionSummaries = Static<typeof TagOptionSummariesSchema>

export const StackSetAccountsSchema = Type.Array(AccountIdSchema, { ref: 'StackSetAccounts' })

export type StackSetAccounts = Static<typeof StackSetAccountsSchema>

export const RegionSchema = Type.String({ ref: 'Region' })

export type Region = Static<typeof RegionSchema>

export const StackSetRegionsSchema = Type.Array(RegionSchema, { ref: 'StackSetRegions' })

export type StackSetRegions = Static<typeof StackSetRegionsSchema>

export const ProvisioningArtifactPreferencesSchema = Type.Object(
  {
    StackSetAccounts: Type.Optional(
      Type.Intersect([
        StackSetAccountsSchema,
        Type.Any({
          description:
            '<p>One or more Amazon Web Services accounts where stack instances are deployed from the stack set. These accounts can be scoped in <code>ProvisioningPreferences$StackSetAccounts</code> and <code>UpdateProvisioningPreferences$StackSetAccounts</code>.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p>',
        }),
      ]),
    ),
    StackSetRegions: Type.Optional(
      Type.Intersect([
        StackSetRegionsSchema,
        Type.Any({
          description:
            '<p>One or more Amazon Web Services Regions where stack instances are deployed from the stack set. These Regions can be scoped in <code>ProvisioningPreferences$StackSetRegions</code> and <code>UpdateProvisioningPreferences$StackSetRegions</code>.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ProvisioningArtifactPreferences',
    description:
      '<p>The user-defined preferences that will be applied during product provisioning, unless overridden by <code>ProvisioningPreferences</code> or <code>UpdateProvisioningPreferences</code>.</p> <p>For more information on maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a> in the <i>CloudFormation User Guide</i>.</p>',
  },
)

export type ProvisioningArtifactPreferences = Static<typeof ProvisioningArtifactPreferencesSchema>

export const ProvisioningArtifactOutputKeySchema = Type.String({
  ref: 'ProvisioningArtifactOutputKey',
  pattern: '[a-zA-Z0-9]*',
  minLength: 1,
  maxLength: 255,
})

export type ProvisioningArtifactOutputKey = Static<typeof ProvisioningArtifactOutputKeySchema>

export const OutputDescriptionSchema = Type.String({ ref: 'OutputDescription', maxLength: 1024 })

export type OutputDescription = Static<typeof OutputDescriptionSchema>

export const ProvisioningArtifactOutputSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactOutputKeySchema,
        Type.Any({ description: 'The provisioning artifact output key.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        OutputDescriptionSchema,
        Type.Any({ description: 'Description of the provisioning artifact output key.' }),
      ]),
    ),
  },
  { ref: 'ProvisioningArtifactOutput', description: 'Provisioning artifact output.' },
)

export type ProvisioningArtifactOutput = Static<typeof ProvisioningArtifactOutputSchema>

export const ProvisioningArtifactOutputsSchema = Type.Array(ProvisioningArtifactOutputSchema, {
  ref: 'ProvisioningArtifactOutputs',
  maxItems: 60,
})

export type ProvisioningArtifactOutputs = Static<typeof ProvisioningArtifactOutputsSchema>

export const DescribeProvisioningParametersOutputSchema = Type.Object(
  {
    ProvisioningArtifactParameters: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactParametersSchema,
        Type.Any({
          description: 'Information about the parameters used to provision the product.',
        }),
      ]),
    ),
    ConstraintSummaries: Type.Optional(
      Type.Intersect([
        ConstraintSummariesSchema,
        Type.Any({
          description: 'Information about the constraints used to provision the product.',
        }),
      ]),
    ),
    UsageInstructions: Type.Optional(
      Type.Intersect([
        UsageInstructionsSchema,
        Type.Any({
          description:
            'Any additional metadata specifically related to the provisioning of the product. For example, see the <code>Version</code> field of the CloudFormation template.',
        }),
      ]),
    ),
    TagOptions: Type.Optional(
      Type.Intersect([
        TagOptionSummariesSchema,
        Type.Any({ description: 'Information about the TagOptions associated with the resource.' }),
      ]),
    ),
    ProvisioningArtifactPreferences: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactPreferencesSchema,
        Type.Any({
          description:
            'An object that contains information about preferences, such as Regions and accounts, for the provisioning artifact.',
        }),
      ]),
    ),
    ProvisioningArtifactOutputs: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactOutputsSchema,
        Type.Any({
          description:
            'The output of the provisioning artifact.This property is deprecated and returns the Id and Description of the Provisioning Artifact. Use ProvisioningArtifactOutputKeys instead to get the Keys and Descriptions of the outputs.',
          deprecated: true,
        }),
      ]),
    ),
    ProvisioningArtifactOutputKeys: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactOutputsSchema,
        Type.Any({
          description:
            'A list of the keys and descriptions of the outputs. These outputs can be referenced from a provisioned product launched from this provisioning artifact.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeProvisioningParametersOutput' },
)

export type DescribeProvisioningParametersOutput = Static<
  typeof DescribeProvisioningParametersOutputSchema
>

export const DescribeProvisioningParametersInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    ProductId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The product identifier. You must provide the product name or ID, but not both.',
        }),
      ]),
    ),
    ProductName: Type.Optional(
      Type.Intersect([
        ProductViewNameSchema,
        Type.Any({
          description: 'The name of the product. You must provide the name or ID, but not both.',
        }),
      ]),
    ),
    ProvisioningArtifactId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of the provisioning artifact. You must provide the name or ID, but not both.',
        }),
      ]),
    ),
    ProvisioningArtifactName: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactNameSchema,
        Type.Any({
          description:
            'The name of the provisioning artifact. You must provide the name or ID, but not both.',
        }),
      ]),
    ),
    PathId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>. You must provide the name or ID, but not both.',
        }),
      ]),
    ),
    PathName: Type.Optional(
      Type.Intersect([
        PortfolioDisplayNameSchema,
        Type.Any({
          description: 'The name of the path. You must provide the name or ID, but not both.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeProvisioningParametersInput' },
)

export type DescribeProvisioningParametersInput = Static<
  typeof DescribeProvisioningParametersInputSchema
>

export const RecordStatusSchema = Type.Union(
  [
    Type.Literal('CREATED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('IN_PROGRESS_IN_ERROR'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'RecordStatus' },
)

export type RecordStatus = Static<typeof RecordStatusSchema>

export const RecordTypeSchema = Type.String({ ref: 'RecordType' })

export type RecordType = Static<typeof RecordTypeSchema>

export const ErrorCodeSchema = Type.String({ ref: 'ErrorCode' })

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorDescriptionSchema = Type.String({ ref: 'ErrorDescription' })

export type ErrorDescription = Static<typeof ErrorDescriptionSchema>

export const RecordErrorSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({ description: 'The numeric value of the error.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ErrorDescriptionSchema,
        Type.Any({ description: 'The description of the error.' }),
      ]),
    ),
  },
  {
    ref: 'RecordError',
    description: 'The error code and description resulting from an operation.',
  },
)

export type RecordError = Static<typeof RecordErrorSchema>

export const RecordErrorsSchema = Type.Array(RecordErrorSchema, { ref: 'RecordErrors' })

export type RecordErrors = Static<typeof RecordErrorsSchema>

export const RecordTagKeySchema = Type.String({
  ref: 'RecordTagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type RecordTagKey = Static<typeof RecordTagKeySchema>

export const RecordTagValueSchema = Type.String({
  ref: 'RecordTagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 256,
})

export type RecordTagValue = Static<typeof RecordTagValueSchema>

export const RecordTagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([RecordTagKeySchema, Type.Any({ description: 'The key for this tag.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([RecordTagValueSchema, Type.Any({ description: 'The value for this tag.' })]),
    ),
  },
  { ref: 'RecordTag', description: 'Information about a tag, which is a key-value pair.' },
)

export type RecordTag = Static<typeof RecordTagSchema>

export const RecordTagsSchema = Type.Array(RecordTagSchema, { ref: 'RecordTags', maxItems: 50 })

export type RecordTags = Static<typeof RecordTagsSchema>

export const RecordDetailSchema = Type.Object(
  {
    RecordId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The identifier of the record.' })]),
    ),
    ProvisionedProductName: Type.Optional(
      Type.Intersect([
        ProvisionedProductNameSchema,
        Type.Any({ description: 'The user-friendly name of the provisioned product.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        RecordStatusSchema,
        Type.Any({
          description:
            '<p>The status of the provisioned product.</p> <ul> <li> <p> <code>CREATED</code> - The request was created but the operation has not started.</p> </li> <li> <p> <code>IN_PROGRESS</code> - The requested operation is in progress.</p> </li> <li> <p> <code>IN_PROGRESS_IN_ERROR</code> - The provisioned product is under change but the requested operation failed and some remediation is occurring. For example, a rollback.</p> </li> <li> <p> <code>SUCCEEDED</code> - The requested operation has successfully completed.</p> </li> <li> <p> <code>FAILED</code> - The requested operation has unsuccessfully completed. Investigate using the error messages returned.</p> </li> </ul>',
        }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        CreatedTimeSchema,
        Type.Any({ description: 'The UTC time stamp of the creation time.' }),
      ]),
    ),
    UpdatedTime: Type.Optional(
      Type.Intersect([
        UpdatedTimeSchema,
        Type.Any({ description: 'The time when the record was last updated.' }),
      ]),
    ),
    ProvisionedProductType: Type.Optional(
      Type.Intersect([
        ProvisionedProductTypeSchema,
        Type.Any({
          description:
            'The type of provisioned product. The supported values are <code>CFN_STACK</code> and <code>CFN_STACKSET</code>.',
        }),
      ]),
    ),
    RecordType: Type.Optional(
      Type.Intersect([
        RecordTypeSchema,
        Type.Any({
          description:
            '<p>The record type.</p> <ul> <li> <p> <code>PROVISION_PRODUCT</code> </p> </li> <li> <p> <code>UPDATE_PROVISIONED_PRODUCT</code> </p> </li> <li> <p> <code>TERMINATE_PROVISIONED_PRODUCT</code> </p> </li> </ul>',
        }),
      ]),
    ),
    ProvisionedProductId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the provisioned product.' }),
      ]),
    ),
    ProductId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    ),
    ProvisioningArtifactId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the provisioning artifact.' }),
      ]),
    ),
    PathId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The path identifier.' })]),
    ),
    RecordErrors: Type.Optional(
      Type.Intersect([RecordErrorsSchema, Type.Any({ description: 'The errors that occurred.' })]),
    ),
    RecordTags: Type.Optional(
      Type.Intersect([RecordTagsSchema, Type.Any({ description: 'One or more tags.' })]),
    ),
    LaunchRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description: 'The ARN of the launch role associated with the provisioned product.',
        }),
      ]),
    ),
  },
  { ref: 'RecordDetail', description: 'Information about a request operation.' },
)

export type RecordDetail = Static<typeof RecordDetailSchema>

export const OutputKeySchema = Type.String({ ref: 'OutputKey' })

export type OutputKey = Static<typeof OutputKeySchema>

export const OutputValueSchema = Type.String({ ref: 'OutputValue' })

export type OutputValue = Static<typeof OutputValueSchema>

export const RecordOutputSchema = Type.Object(
  {
    OutputKey: Type.Optional(
      Type.Intersect([OutputKeySchema, Type.Any({ description: 'The output key.' })]),
    ),
    OutputValue: Type.Optional(
      Type.Intersect([OutputValueSchema, Type.Any({ description: 'The output value.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the output.' }),
      ]),
    ),
  },
  {
    ref: 'RecordOutput',
    description:
      'The output for the product created as the result of a request. For example, the output for a CloudFormation-backed product that creates an S3 bucket would include the S3 bucket URL.',
  },
)

export type RecordOutput = Static<typeof RecordOutputSchema>

export const RecordOutputsSchema = Type.Array(RecordOutputSchema, { ref: 'RecordOutputs' })

export type RecordOutputs = Static<typeof RecordOutputsSchema>

export const DescribeRecordOutputSchema = Type.Object(
  {
    RecordDetail: Type.Optional(
      Type.Intersect([
        RecordDetailSchema,
        Type.Any({ description: 'Information about the product.' }),
      ]),
    ),
    RecordOutputs: Type.Optional(
      Type.Intersect([
        RecordOutputsSchema,
        Type.Any({
          description:
            'Information about the product created as the result of a request. For example, the output for a CloudFormation-backed product that creates an S3 bucket would include the S3 bucket URL.',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRecordOutput' },
)

export type DescribeRecordOutput = Static<typeof DescribeRecordOutputSchema>

export const DescribeRecordInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    Id: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The record identifier of the provisioned product. This identifier is returned by the request operation.',
      }),
    ]),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
  },
  { ref: 'DescribeRecordInput' },
)

export type DescribeRecordInput = Static<typeof DescribeRecordInputSchema>

export const DescribeServiceActionOutputSchema = Type.Object(
  {
    ServiceActionDetail: Type.Optional(
      Type.Intersect([
        ServiceActionDetailSchema,
        Type.Any({ description: 'Detailed information about the self-service action.' }),
      ]),
    ),
  },
  { ref: 'DescribeServiceActionOutput' },
)

export type DescribeServiceActionOutput = Static<typeof DescribeServiceActionOutputSchema>

export const DescribeServiceActionInputSchema = Type.Object(
  {
    Id: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The self-service action identifier.' }),
    ]),
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeServiceActionInput' },
)

export type DescribeServiceActionInput = Static<typeof DescribeServiceActionInputSchema>

export const ExecutionParameterKeySchema = Type.String({
  ref: 'ExecutionParameterKey',
  minLength: 1,
  maxLength: 50,
})

export type ExecutionParameterKey = Static<typeof ExecutionParameterKeySchema>

export const ExecutionParameterTypeSchema = Type.String({
  ref: 'ExecutionParameterType',
  minLength: 1,
  maxLength: 1024,
})

export type ExecutionParameterType = Static<typeof ExecutionParameterTypeSchema>

export const ExecutionParameterValueSchema = Type.String({
  ref: 'ExecutionParameterValue',
  minLength: 0,
  maxLength: 512,
})

export type ExecutionParameterValue = Static<typeof ExecutionParameterValueSchema>

export const ExecutionParameterValueListSchema = Type.Array(ExecutionParameterValueSchema, {
  ref: 'ExecutionParameterValueList',
  minItems: 0,
  maxItems: 25,
})

export type ExecutionParameterValueList = Static<typeof ExecutionParameterValueListSchema>

export const ExecutionParameterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ExecutionParameterKeySchema,
        Type.Any({ description: 'The name of the execution parameter.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ExecutionParameterTypeSchema,
        Type.Any({ description: 'The execution parameter type.' }),
      ]),
    ),
    DefaultValues: Type.Optional(
      Type.Intersect([
        ExecutionParameterValueListSchema,
        Type.Any({ description: 'The default values for the execution parameter.' }),
      ]),
    ),
  },
  {
    ref: 'ExecutionParameter',
    description:
      'Details of an execution parameter value that is passed to a self-service action when executed on a provisioned product.',
  },
)

export type ExecutionParameter = Static<typeof ExecutionParameterSchema>

export const ExecutionParametersSchema = Type.Array(ExecutionParameterSchema, {
  ref: 'ExecutionParameters',
})

export type ExecutionParameters = Static<typeof ExecutionParametersSchema>

export const DescribeServiceActionExecutionParametersOutputSchema = Type.Object(
  {
    ServiceActionParameters: Type.Optional(
      Type.Intersect([
        ExecutionParametersSchema,
        Type.Any({ description: 'The parameters of the self-service action.' }),
      ]),
    ),
  },
  { ref: 'DescribeServiceActionExecutionParametersOutput' },
)

export type DescribeServiceActionExecutionParametersOutput = Static<
  typeof DescribeServiceActionExecutionParametersOutputSchema
>

export const DescribeServiceActionExecutionParametersInputSchema = Type.Object(
  {
    ProvisionedProductId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The identifier of the provisioned product.' }),
    ]),
    ServiceActionId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The self-service action identifier.' }),
    ]),
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeServiceActionExecutionParametersInput' },
)

export type DescribeServiceActionExecutionParametersInput = Static<
  typeof DescribeServiceActionExecutionParametersInputSchema
>

export const DescribeTagOptionOutputSchema = Type.Object(
  {
    TagOptionDetail: Type.Optional(
      Type.Intersect([
        TagOptionDetailSchema,
        Type.Any({ description: 'Information about the TagOption.' }),
      ]),
    ),
  },
  { ref: 'DescribeTagOptionOutput' },
)

export type DescribeTagOptionOutput = Static<typeof DescribeTagOptionOutputSchema>

export const DescribeTagOptionInputSchema = Type.Object(
  {
    Id: Type.Intersect([TagOptionIdSchema, Type.Any({ description: 'The TagOption identifier.' })]),
  },
  { ref: 'DescribeTagOptionInput' },
)

export type DescribeTagOptionInput = Static<typeof DescribeTagOptionInputSchema>

export const DisableAWSOrganizationsAccessOutputSchema = Type.Object(
  {},
  { ref: 'DisableAWSOrganizationsAccessOutput' },
)

export type DisableAWSOrganizationsAccessOutput = Static<
  typeof DisableAWSOrganizationsAccessOutputSchema
>

export const DisableAWSOrganizationsAccessInputSchema = Type.Object(
  {},
  { ref: 'DisableAWSOrganizationsAccessInput' },
)

export type DisableAWSOrganizationsAccessInput = Static<
  typeof DisableAWSOrganizationsAccessInputSchema
>

export const DisassociateBudgetFromResourceOutputSchema = Type.Object(
  {},
  { ref: 'DisassociateBudgetFromResourceOutput' },
)

export type DisassociateBudgetFromResourceOutput = Static<
  typeof DisassociateBudgetFromResourceOutputSchema
>

export const DisassociateBudgetFromResourceInputSchema = Type.Object(
  {
    BudgetName: Type.Intersect([
      BudgetNameSchema,
      Type.Any({ description: 'The name of the budget you want to disassociate.' }),
    ]),
    ResourceId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The resource identifier you want to disassociate from. Either a portfolio-id or a product-id.',
      }),
    ]),
  },
  { ref: 'DisassociateBudgetFromResourceInput' },
)

export type DisassociateBudgetFromResourceInput = Static<
  typeof DisassociateBudgetFromResourceInputSchema
>

export const DisassociatePrincipalFromPortfolioOutputSchema = Type.Object(
  {},
  { ref: 'DisassociatePrincipalFromPortfolioOutput' },
)

export type DisassociatePrincipalFromPortfolioOutput = Static<
  typeof DisassociatePrincipalFromPortfolioOutputSchema
>

export const DisassociatePrincipalFromPortfolioInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PortfolioId: Type.Intersect([IdSchema, Type.Any({ description: 'The portfolio identifier.' })]),
    PrincipalARN: Type.Intersect([
      PrincipalARNSchema,
      Type.Any({
        description:
          'The ARN of the principal (user, role, or group). This field allows an ARN with no <code>accountID</code> if <code>PrincipalType</code> is <code>IAM_PATTERN</code>.',
      }),
    ]),
    PrincipalType: Type.Optional(
      Type.Intersect([
        PrincipalTypeSchema,
        Type.Any({
          description:
            'The supported value is <code>IAM</code> if you use a fully defined ARN, or <code>IAM_PATTERN</code> if you use no <code>accountID</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DisassociatePrincipalFromPortfolioInput' },
)

export type DisassociatePrincipalFromPortfolioInput = Static<
  typeof DisassociatePrincipalFromPortfolioInputSchema
>

export const DisassociateProductFromPortfolioOutputSchema = Type.Object(
  {},
  { ref: 'DisassociateProductFromPortfolioOutput' },
)

export type DisassociateProductFromPortfolioOutput = Static<
  typeof DisassociateProductFromPortfolioOutputSchema
>

export const DisassociateProductFromPortfolioInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    ProductId: Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    PortfolioId: Type.Intersect([IdSchema, Type.Any({ description: 'The portfolio identifier.' })]),
  },
  { ref: 'DisassociateProductFromPortfolioInput' },
)

export type DisassociateProductFromPortfolioInput = Static<
  typeof DisassociateProductFromPortfolioInputSchema
>

export const DisassociateServiceActionFromProvisioningArtifactOutputSchema = Type.Object(
  {},
  { ref: 'DisassociateServiceActionFromProvisioningArtifactOutput' },
)

export type DisassociateServiceActionFromProvisioningArtifactOutput = Static<
  typeof DisassociateServiceActionFromProvisioningArtifactOutputSchema
>

export const DisassociateServiceActionFromProvisioningArtifactInputSchema = Type.Object(
  {
    ProductId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
      }),
    ]),
    ProvisioningArtifactId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
      }),
    ]),
    ServiceActionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
      }),
    ]),
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateServiceActionFromProvisioningArtifactInput' },
)

export type DisassociateServiceActionFromProvisioningArtifactInput = Static<
  typeof DisassociateServiceActionFromProvisioningArtifactInputSchema
>

export const DisassociateTagOptionFromResourceOutputSchema = Type.Object(
  {},
  { ref: 'DisassociateTagOptionFromResourceOutput' },
)

export type DisassociateTagOptionFromResourceOutput = Static<
  typeof DisassociateTagOptionFromResourceOutputSchema
>

export const DisassociateTagOptionFromResourceInputSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The resource identifier.' }),
    ]),
    TagOptionId: Type.Intersect([
      TagOptionIdSchema,
      Type.Any({ description: 'The TagOption identifier.' }),
    ]),
  },
  { ref: 'DisassociateTagOptionFromResourceInput' },
)

export type DisassociateTagOptionFromResourceInput = Static<
  typeof DisassociateTagOptionFromResourceInputSchema
>

export const EnableAWSOrganizationsAccessOutputSchema = Type.Object(
  {},
  { ref: 'EnableAWSOrganizationsAccessOutput' },
)

export type EnableAWSOrganizationsAccessOutput = Static<
  typeof EnableAWSOrganizationsAccessOutputSchema
>

export const EnableAWSOrganizationsAccessInputSchema = Type.Object(
  {},
  { ref: 'EnableAWSOrganizationsAccessInput' },
)

export type EnableAWSOrganizationsAccessInput = Static<
  typeof EnableAWSOrganizationsAccessInputSchema
>

export const ExecuteProvisionedProductPlanOutputSchema = Type.Object(
  {
    RecordDetail: Type.Optional(
      Type.Intersect([
        RecordDetailSchema,
        Type.Any({ description: 'Information about the result of provisioning the product.' }),
      ]),
    ),
  },
  { ref: 'ExecuteProvisionedProductPlanOutput' },
)

export type ExecuteProvisionedProductPlanOutput = Static<
  typeof ExecuteProvisionedProductPlanOutputSchema
>

export const ExecuteProvisionedProductPlanInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PlanId: Type.Intersect([IdSchema, Type.Any({ description: 'The plan identifier.' })]),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
      }),
    ]),
  },
  { ref: 'ExecuteProvisionedProductPlanInput' },
)

export type ExecuteProvisionedProductPlanInput = Static<
  typeof ExecuteProvisionedProductPlanInputSchema
>

export const ExecuteProvisionedProductServiceActionOutputSchema = Type.Object(
  {
    RecordDetail: Type.Optional(
      Type.Intersect([
        RecordDetailSchema,
        Type.Any({
          description:
            'An object containing detailed information about the result of provisioning the product.',
        }),
      ]),
    ),
  },
  { ref: 'ExecuteProvisionedProductServiceActionOutput' },
)

export type ExecuteProvisionedProductServiceActionOutput = Static<
  typeof ExecuteProvisionedProductServiceActionOutputSchema
>

export const ExecutionParameterMapSchema = Type.Record(
  Type.String(),
  ExecutionParameterValueListSchema,
  { ref: 'ExecutionParameterMap', minProperties: 1, maxProperties: 200 },
)

export type ExecutionParameterMap = Static<typeof ExecutionParameterMapSchema>

export const ExecuteProvisionedProductServiceActionInputSchema = Type.Object(
  {
    ProvisionedProductId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The identifier of the provisioned product.' }),
    ]),
    ServiceActionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
      }),
    ]),
    ExecuteToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description: 'An idempotency token that uniquely identifies the execute request.',
      }),
    ]),
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ExecutionParameterMapSchema,
        Type.Any({
          description:
            'A map of all self-service action parameters and their values. If a provided parameter is of a special type, such as <code>TARGET</code>, the provided value will override the default value generated by Service Catalog. If the parameters field is not provided, no additional parameters are passed and default values will be used for any special parameters such as <code>TARGET</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ExecuteProvisionedProductServiceActionInput' },
)

export type ExecuteProvisionedProductServiceActionInput = Static<
  typeof ExecuteProvisionedProductServiceActionInputSchema
>

export const AccessStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('UNDER_CHANGE'), Type.Literal('DISABLED')],
  { ref: 'AccessStatus' },
)

export type AccessStatus = Static<typeof AccessStatusSchema>

export const GetAWSOrganizationsAccessStatusOutputSchema = Type.Object(
  {
    AccessStatus: Type.Optional(
      Type.Intersect([
        AccessStatusSchema,
        Type.Any({ description: 'The status of the portfolio share feature.' }),
      ]),
    ),
  },
  { ref: 'GetAWSOrganizationsAccessStatusOutput' },
)

export type GetAWSOrganizationsAccessStatusOutput = Static<
  typeof GetAWSOrganizationsAccessStatusOutputSchema
>

export const GetAWSOrganizationsAccessStatusInputSchema = Type.Object(
  {},
  { ref: 'GetAWSOrganizationsAccessStatusInput' },
)

export type GetAWSOrganizationsAccessStatusInput = Static<
  typeof GetAWSOrganizationsAccessStatusInputSchema
>

export const GetProvisionedProductOutputsOutputSchema = Type.Object(
  {
    Outputs: Type.Optional(
      Type.Intersect([
        RecordOutputsSchema,
        Type.Any({
          description:
            'Information about the product created as the result of a request. For example, the output for a CloudFormation-backed product that creates an S3 bucket would include the S3 bucket URL. ',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'GetProvisionedProductOutputsOutput' },
)

export type GetProvisionedProductOutputsOutput = Static<
  typeof GetProvisionedProductOutputsOutputSchema
>

export const OutputKeysSchema = Type.Array(OutputKeySchema, { ref: 'OutputKeys', maxItems: 60 })

export type OutputKeys = Static<typeof OutputKeysSchema>

export const GetProvisionedProductOutputsInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    ProvisionedProductId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The identifier of the provisioned product that you want the outputs from.',
        }),
      ]),
    ),
    ProvisionedProductName: Type.Optional(
      Type.Intersect([
        ProvisionedProductNameSchema,
        Type.Any({
          description: 'The name of the provisioned product that you want the outputs from.',
        }),
      ]),
    ),
    OutputKeys: Type.Optional(
      Type.Intersect([
        OutputKeysSchema,
        Type.Any({
          description:
            'The list of keys that the API should return with their values. If none are provided, the API will return all outputs of the provisioned product.',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
  },
  { ref: 'GetProvisionedProductOutputsInput' },
)

export type GetProvisionedProductOutputsInput = Static<
  typeof GetProvisionedProductOutputsInputSchema
>

export const ImportAsProvisionedProductOutputSchema = Type.Object(
  { RecordDetail: Type.Optional(RecordDetailSchema) },
  { ref: 'ImportAsProvisionedProductOutput' },
)

export type ImportAsProvisionedProductOutput = Static<typeof ImportAsProvisionedProductOutputSchema>

export const PhysicalIdSchema = Type.String({ ref: 'PhysicalId' })

export type PhysicalId = Static<typeof PhysicalIdSchema>

export const ImportAsProvisionedProductInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    ProductId: Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    ProvisioningArtifactId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The identifier of the provisioning artifact.' }),
    ]),
    ProvisionedProductName: Type.Intersect([
      ProvisionedProductNameSchema,
      Type.Any({
        description:
          'The user-friendly name of the provisioned product. The value must be unique for the Amazon Web Services account. The name cannot be updated after the product is provisioned. ',
      }),
    ]),
    PhysicalId: Type.Intersect([
      PhysicalIdSchema,
      Type.Any({
        description:
          'The unique identifier of the resource to be imported. It only currently supports CloudFormation stack IDs.',
      }),
    ]),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
      }),
    ]),
  },
  { ref: 'ImportAsProvisionedProductInput' },
)

export type ImportAsProvisionedProductInput = Static<typeof ImportAsProvisionedProductInputSchema>

export const PortfolioDetailsSchema = Type.Array(PortfolioDetailSchema, { ref: 'PortfolioDetails' })

export type PortfolioDetails = Static<typeof PortfolioDetailsSchema>

export const ListAcceptedPortfolioSharesOutputSchema = Type.Object(
  {
    PortfolioDetails: Type.Optional(
      Type.Intersect([
        PortfolioDetailsSchema,
        Type.Any({ description: 'Information about the portfolios.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListAcceptedPortfolioSharesOutput' },
)

export type ListAcceptedPortfolioSharesOutput = Static<
  typeof ListAcceptedPortfolioSharesOutputSchema
>

export const ListAcceptedPortfolioSharesInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeMax100Schema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
    PortfolioShareType: Type.Optional(
      Type.Intersect([
        PortfolioShareTypeSchema,
        Type.Any({
          description:
            '<p>The type of shared portfolios to list. The default is to list imported portfolios.</p> <ul> <li> <p> <code>AWS_ORGANIZATIONS</code> - List portfolios accepted and shared via organizational sharing by the management account or delegated administrator of your organization.</p> </li> <li> <p> <code>AWS_SERVICECATALOG</code> - Deprecated type.</p> </li> <li> <p> <code>IMPORTED</code> - List imported portfolios that have been accepted and shared through account-to-account sharing.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListAcceptedPortfolioSharesInput' },
)

export type ListAcceptedPortfolioSharesInput = Static<typeof ListAcceptedPortfolioSharesInputSchema>

export const ListBudgetsForResourceOutputSchema = Type.Object(
  {
    Budgets: Type.Optional(
      Type.Intersect([
        BudgetsSchema,
        Type.Any({ description: 'Information about the associated budgets.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListBudgetsForResourceOutput' },
)

export type ListBudgetsForResourceOutput = Static<typeof ListBudgetsForResourceOutputSchema>

export const ListBudgetsForResourceInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    ResourceId: Type.Intersect([IdSchema, Type.Any({ description: 'The resource identifier.' })]),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
  },
  { ref: 'ListBudgetsForResourceInput' },
)

export type ListBudgetsForResourceInput = Static<typeof ListBudgetsForResourceInputSchema>

export const ConstraintDetailsSchema = Type.Array(ConstraintDetailSchema, {
  ref: 'ConstraintDetails',
})

export type ConstraintDetails = Static<typeof ConstraintDetailsSchema>

export const ListConstraintsForPortfolioOutputSchema = Type.Object(
  {
    ConstraintDetails: Type.Optional(
      Type.Intersect([
        ConstraintDetailsSchema,
        Type.Any({ description: 'Information about the constraints.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListConstraintsForPortfolioOutput' },
)

export type ListConstraintsForPortfolioOutput = Static<
  typeof ListConstraintsForPortfolioOutputSchema
>

export const ListConstraintsForPortfolioInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PortfolioId: Type.Intersect([IdSchema, Type.Any({ description: 'The portfolio identifier.' })]),
    ProductId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
  },
  { ref: 'ListConstraintsForPortfolioInput' },
)

export type ListConstraintsForPortfolioInput = Static<typeof ListConstraintsForPortfolioInputSchema>

export const LaunchPathSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The identifier of the product path.' })]),
    ),
    ConstraintSummaries: Type.Optional(
      Type.Intersect([
        ConstraintSummariesSchema,
        Type.Any({ description: 'The constraints on the portfolio-product relationship.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The tags associated with this product path.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        PortfolioNameSchema,
        Type.Any({ description: 'The name of the portfolio that contains the product. ' }),
      ]),
    ),
  },
  { ref: 'LaunchPathSummary', description: 'Summary information about a product path for a user.' },
)

export type LaunchPathSummary = Static<typeof LaunchPathSummarySchema>

export const LaunchPathSummariesSchema = Type.Array(LaunchPathSummarySchema, {
  ref: 'LaunchPathSummaries',
})

export type LaunchPathSummaries = Static<typeof LaunchPathSummariesSchema>

export const ListLaunchPathsOutputSchema = Type.Object(
  {
    LaunchPathSummaries: Type.Optional(
      Type.Intersect([
        LaunchPathSummariesSchema,
        Type.Any({ description: 'Information about the launch path.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListLaunchPathsOutput' },
)

export type ListLaunchPathsOutput = Static<typeof ListLaunchPathsOutputSchema>

export const ListLaunchPathsInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    ProductId: Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
  },
  { ref: 'ListLaunchPathsInput' },
)

export type ListLaunchPathsInput = Static<typeof ListLaunchPathsInputSchema>

export const OrganizationNodesSchema = Type.Array(OrganizationNodeSchema, {
  ref: 'OrganizationNodes',
})

export type OrganizationNodes = Static<typeof OrganizationNodesSchema>

export const ListOrganizationPortfolioAccessOutputSchema = Type.Object(
  {
    OrganizationNodes: Type.Optional(
      Type.Intersect([
        OrganizationNodesSchema,
        Type.Any({ description: 'Displays information about the organization nodes.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListOrganizationPortfolioAccessOutput' },
)

export type ListOrganizationPortfolioAccessOutput = Static<
  typeof ListOrganizationPortfolioAccessOutputSchema
>

export const ListOrganizationPortfolioAccessInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PortfolioId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The portfolio identifier. For example, <code>port-2abcdext3y5fk</code>.',
      }),
    ]),
    OrganizationNodeType: Type.Intersect([
      OrganizationNodeTypeSchema,
      Type.Any({
        description:
          '<p>The organization node type that will be returned in the output.</p> <ul> <li> <p> <code>ORGANIZATION</code> - Organization that has access to the portfolio. </p> </li> <li> <p> <code>ORGANIZATIONAL_UNIT</code> - Organizational unit that has access to the portfolio within your organization.</p> </li> <li> <p> <code>ACCOUNT</code> - Account that has access to the portfolio within your organization.</p> </li> </ul>',
      }),
    ]),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
  },
  { ref: 'ListOrganizationPortfolioAccessInput' },
)

export type ListOrganizationPortfolioAccessInput = Static<
  typeof ListOrganizationPortfolioAccessInputSchema
>

export const AccountIdsSchema = Type.Array(AccountIdSchema, { ref: 'AccountIds' })

export type AccountIds = Static<typeof AccountIdsSchema>

export const ListPortfolioAccessOutputSchema = Type.Object(
  {
    AccountIds: Type.Optional(
      Type.Intersect([
        AccountIdsSchema,
        Type.Any({
          description:
            'Information about the Amazon Web Services accounts with access to the portfolio.',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListPortfolioAccessOutput' },
)

export type ListPortfolioAccessOutput = Static<typeof ListPortfolioAccessOutputSchema>

export const ListPortfolioAccessInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PortfolioId: Type.Intersect([IdSchema, Type.Any({ description: 'The portfolio identifier.' })]),
    OrganizationParentId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The ID of an organization node the portfolio is shared with. All children of this node with an inherited portfolio share will be returned.',
        }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeMax100Schema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
  },
  { ref: 'ListPortfolioAccessInput' },
)

export type ListPortfolioAccessInput = Static<typeof ListPortfolioAccessInputSchema>

export const ListPortfoliosOutputSchema = Type.Object(
  {
    PortfolioDetails: Type.Optional(
      Type.Intersect([
        PortfolioDetailsSchema,
        Type.Any({ description: 'Information about the portfolios.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListPortfoliosOutput' },
)

export type ListPortfoliosOutput = Static<typeof ListPortfoliosOutputSchema>

export const ListPortfoliosInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeMax100Schema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
  },
  { ref: 'ListPortfoliosInput' },
)

export type ListPortfoliosInput = Static<typeof ListPortfoliosInputSchema>

export const ListPortfoliosForProductOutputSchema = Type.Object(
  {
    PortfolioDetails: Type.Optional(
      Type.Intersect([
        PortfolioDetailsSchema,
        Type.Any({ description: 'Information about the portfolios.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListPortfoliosForProductOutput' },
)

export type ListPortfoliosForProductOutput = Static<typeof ListPortfoliosForProductOutputSchema>

export const ListPortfoliosForProductInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    ProductId: Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeMax100Schema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
  },
  { ref: 'ListPortfoliosForProductInput' },
)

export type ListPortfoliosForProductInput = Static<typeof ListPortfoliosForProductInputSchema>

export const PrincipalSchema = Type.Object(
  {
    PrincipalARN: Type.Optional(
      Type.Intersect([
        PrincipalARNSchema,
        Type.Any({
          description:
            'The ARN of the principal (user, role, or group). This field allows for an ARN with no <code>accountID</code> if the <code>PrincipalType</code> is an <code>IAM_PATTERN</code>. ',
        }),
      ]),
    ),
    PrincipalType: Type.Optional(
      Type.Intersect([
        PrincipalTypeSchema,
        Type.Any({
          description:
            'The principal type. The supported value is <code>IAM</code> if you use a fully defined ARN, or <code>IAM_PATTERN</code> if you use an ARN with no <code>accountID</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'Principal', description: 'Information about a principal.' },
)

export type Principal = Static<typeof PrincipalSchema>

export const PrincipalsSchema = Type.Array(PrincipalSchema, { ref: 'Principals' })

export type Principals = Static<typeof PrincipalsSchema>

export const ListPrincipalsForPortfolioOutputSchema = Type.Object(
  {
    Principals: Type.Optional(
      Type.Intersect([
        PrincipalsSchema,
        Type.Any({
          description:
            'The <code>PrincipalARN</code>s and corresponding <code>PrincipalType</code>s associated with the portfolio.',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListPrincipalsForPortfolioOutput' },
)

export type ListPrincipalsForPortfolioOutput = Static<typeof ListPrincipalsForPortfolioOutputSchema>

export const ListPrincipalsForPortfolioInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PortfolioId: Type.Intersect([IdSchema, Type.Any({ description: 'The portfolio identifier.' })]),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
  },
  { ref: 'ListPrincipalsForPortfolioInput' },
)

export type ListPrincipalsForPortfolioInput = Static<typeof ListPrincipalsForPortfolioInputSchema>

export const ProvisionedProductPlanSummarySchema = Type.Object(
  {
    PlanName: Type.Optional(
      Type.Intersect([
        ProvisionedProductPlanNameSchema,
        Type.Any({ description: 'The name of the plan.' }),
      ]),
    ),
    PlanId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The plan identifier.' })]),
    ),
    ProvisionProductId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    ),
    ProvisionProductName: Type.Optional(
      Type.Intersect([
        ProvisionedProductNameSchema,
        Type.Any({ description: 'The user-friendly name of the provisioned product.' }),
      ]),
    ),
    PlanType: Type.Optional(
      Type.Intersect([
        ProvisionedProductPlanTypeSchema,
        Type.Any({ description: 'The plan type.' }),
      ]),
    ),
    ProvisioningArtifactId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the provisioning artifact.' }),
      ]),
    ),
  },
  { ref: 'ProvisionedProductPlanSummary', description: 'Summary information about a plan.' },
)

export type ProvisionedProductPlanSummary = Static<typeof ProvisionedProductPlanSummarySchema>

export const ProvisionedProductPlansSchema = Type.Array(ProvisionedProductPlanSummarySchema, {
  ref: 'ProvisionedProductPlans',
})

export type ProvisionedProductPlans = Static<typeof ProvisionedProductPlansSchema>

export const ListProvisionedProductPlansOutputSchema = Type.Object(
  {
    ProvisionedProductPlans: Type.Optional(
      Type.Intersect([
        ProvisionedProductPlansSchema,
        Type.Any({ description: 'Information about the plans.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListProvisionedProductPlansOutput' },
)

export type ListProvisionedProductPlansOutput = Static<
  typeof ListProvisionedProductPlansOutputSchema
>

export const AccessLevelFilterKeySchema = Type.Union(
  [Type.Literal('Account'), Type.Literal('Role'), Type.Literal('User')],
  { ref: 'AccessLevelFilterKey' },
)

export type AccessLevelFilterKey = Static<typeof AccessLevelFilterKeySchema>

export const AccessLevelFilterValueSchema = Type.String({ ref: 'AccessLevelFilterValue' })

export type AccessLevelFilterValue = Static<typeof AccessLevelFilterValueSchema>

export const AccessLevelFilterSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        AccessLevelFilterKeySchema,
        Type.Any({
          description:
            '<p>The access level.</p> <ul> <li> <p> <code>Account</code> - Filter results based on the account.</p> </li> <li> <p> <code>Role</code> - Filter results based on the federated role of the specified user.</p> </li> <li> <p> <code>User</code> - Filter results based on the specified user.</p> </li> </ul>',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        AccessLevelFilterValueSchema,
        Type.Any({
          description:
            'The user to which the access level applies. The only supported value is <code>Self</code>.',
        }),
      ]),
    ),
  },
  { ref: 'AccessLevelFilter', description: 'The access level to use to filter results.' },
)

export type AccessLevelFilter = Static<typeof AccessLevelFilterSchema>

export const ListProvisionedProductPlansInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    ProvisionProductId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
    AccessLevelFilter: Type.Optional(
      Type.Intersect([
        AccessLevelFilterSchema,
        Type.Any({
          description:
            'The access level to use to obtain results. The default is <code>User</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListProvisionedProductPlansInput' },
)

export type ListProvisionedProductPlansInput = Static<typeof ListProvisionedProductPlansInputSchema>

export const ProvisioningArtifactDetailsSchema = Type.Array(ProvisioningArtifactDetailSchema, {
  ref: 'ProvisioningArtifactDetails',
})

export type ProvisioningArtifactDetails = Static<typeof ProvisioningArtifactDetailsSchema>

export const ListProvisioningArtifactsOutputSchema = Type.Object(
  {
    ProvisioningArtifactDetails: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactDetailsSchema,
        Type.Any({ description: 'Information about the provisioning artifacts.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListProvisioningArtifactsOutput' },
)

export type ListProvisioningArtifactsOutput = Static<typeof ListProvisioningArtifactsOutputSchema>

export const ListProvisioningArtifactsInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    ProductId: Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
  },
  { ref: 'ListProvisioningArtifactsInput' },
)

export type ListProvisioningArtifactsInput = Static<typeof ListProvisioningArtifactsInputSchema>

export const ProvisioningArtifactViewSchema = Type.Object(
  {
    ProductViewSummary: Type.Optional(
      Type.Intersect([
        ProductViewSummarySchema,
        Type.Any({ description: 'Summary information about a product view.' }),
      ]),
    ),
    ProvisioningArtifact: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactSchema,
        Type.Any({
          description:
            'Information about a provisioning artifact. A provisioning artifact is also known as a product version.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProvisioningArtifactView',
    description:
      'An object that contains summary information about a product view and a provisioning artifact.',
  },
)

export type ProvisioningArtifactView = Static<typeof ProvisioningArtifactViewSchema>

export const ProvisioningArtifactViewsSchema = Type.Array(ProvisioningArtifactViewSchema, {
  ref: 'ProvisioningArtifactViews',
})

export type ProvisioningArtifactViews = Static<typeof ProvisioningArtifactViewsSchema>

export const ListProvisioningArtifactsForServiceActionOutputSchema = Type.Object(
  {
    ProvisioningArtifactViews: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactViewsSchema,
        Type.Any({
          description:
            'An array of objects with information about product views and provisioning artifacts.',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListProvisioningArtifactsForServiceActionOutput' },
)

export type ListProvisioningArtifactsForServiceActionOutput = Static<
  typeof ListProvisioningArtifactsForServiceActionOutputSchema
>

export const ListProvisioningArtifactsForServiceActionInputSchema = Type.Object(
  {
    ServiceActionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
      }),
    ]),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListProvisioningArtifactsForServiceActionInput' },
)

export type ListProvisioningArtifactsForServiceActionInput = Static<
  typeof ListProvisioningArtifactsForServiceActionInputSchema
>

export const RecordDetailsSchema = Type.Array(RecordDetailSchema, { ref: 'RecordDetails' })

export type RecordDetails = Static<typeof RecordDetailsSchema>

export const ListRecordHistoryOutputSchema = Type.Object(
  {
    RecordDetails: Type.Optional(
      Type.Intersect([
        RecordDetailsSchema,
        Type.Any({ description: 'The records, in reverse chronological order.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListRecordHistoryOutput' },
)

export type ListRecordHistoryOutput = Static<typeof ListRecordHistoryOutputSchema>

export const SearchFilterKeySchema = Type.String({ ref: 'SearchFilterKey' })

export type SearchFilterKey = Static<typeof SearchFilterKeySchema>

export const SearchFilterValueSchema = Type.String({ ref: 'SearchFilterValue' })

export type SearchFilterValue = Static<typeof SearchFilterValueSchema>

export const ListRecordHistorySearchFilterSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        SearchFilterKeySchema,
        Type.Any({
          description:
            '<p>The filter key.</p> <ul> <li> <p> <code>product</code> - Filter results based on the specified product identifier.</p> </li> <li> <p> <code>provisionedproduct</code> - Filter results based on the provisioned product identifier.</p> </li> </ul>',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([SearchFilterValueSchema, Type.Any({ description: 'The filter value.' })]),
    ),
  },
  {
    ref: 'ListRecordHistorySearchFilter',
    description: 'The search filter to use when listing history records.',
  },
)

export type ListRecordHistorySearchFilter = Static<typeof ListRecordHistorySearchFilterSchema>

export const ListRecordHistoryInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    AccessLevelFilter: Type.Optional(
      Type.Intersect([
        AccessLevelFilterSchema,
        Type.Any({
          description:
            'The access level to use to obtain results. The default is <code>User</code>.',
        }),
      ]),
    ),
    SearchFilter: Type.Optional(
      Type.Intersect([
        ListRecordHistorySearchFilterSchema,
        Type.Any({ description: 'The search filter to scope the results.' }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
  },
  { ref: 'ListRecordHistoryInput' },
)

export type ListRecordHistoryInput = Static<typeof ListRecordHistoryInputSchema>

export const ResourceDetailIdSchema = Type.String({ ref: 'ResourceDetailId' })

export type ResourceDetailId = Static<typeof ResourceDetailIdSchema>

export const ResourceDetailARNSchema = Type.String({ ref: 'ResourceDetailARN' })

export type ResourceDetailARN = Static<typeof ResourceDetailARNSchema>

export const ResourceDetailNameSchema = Type.String({ ref: 'ResourceDetailName' })

export type ResourceDetailName = Static<typeof ResourceDetailNameSchema>

export const ResourceDetailDescriptionSchema = Type.String({ ref: 'ResourceDetailDescription' })

export type ResourceDetailDescription = Static<typeof ResourceDetailDescriptionSchema>

export const ResourceDetailCreatedTimeSchema = Type.String({
  ref: 'ResourceDetailCreatedTime',
  format: 'date-time',
})

export type ResourceDetailCreatedTime = Static<typeof ResourceDetailCreatedTimeSchema>

export const ResourceDetailSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceDetailIdSchema,
        Type.Any({ description: 'The identifier of the resource.' }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        ResourceDetailARNSchema,
        Type.Any({ description: 'The ARN of the resource.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ResourceDetailNameSchema,
        Type.Any({ description: 'The name of the resource.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ResourceDetailDescriptionSchema,
        Type.Any({ description: 'The description of the resource.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        ResourceDetailCreatedTimeSchema,
        Type.Any({ description: 'The creation time of the resource.' }),
      ]),
    ),
  },
  { ref: 'ResourceDetail', description: 'Information about a resource.' },
)

export type ResourceDetail = Static<typeof ResourceDetailSchema>

export const ResourceDetailsSchema = Type.Array(ResourceDetailSchema, { ref: 'ResourceDetails' })

export type ResourceDetails = Static<typeof ResourceDetailsSchema>

export const ListResourcesForTagOptionOutputSchema = Type.Object(
  {
    ResourceDetails: Type.Optional(
      Type.Intersect([
        ResourceDetailsSchema,
        Type.Any({ description: 'Information about the resources.' }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourcesForTagOptionOutput' },
)

export type ListResourcesForTagOptionOutput = Static<typeof ListResourcesForTagOptionOutputSchema>

export const ResourceTypeSchema = Type.String({ ref: 'ResourceType' })

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ListResourcesForTagOptionInputSchema = Type.Object(
  {
    TagOptionId: Type.Intersect([
      TagOptionIdSchema,
      Type.Any({ description: 'The TagOption identifier.' }),
    ]),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            '<p>The resource type.</p> <ul> <li> <p> <code>Portfolio</code> </p> </li> <li> <p> <code>Product</code> </p> </li> </ul>',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourcesForTagOptionInput' },
)

export type ListResourcesForTagOptionInput = Static<typeof ListResourcesForTagOptionInputSchema>

export const ServiceActionSummariesSchema = Type.Array(ServiceActionSummarySchema, {
  ref: 'ServiceActionSummaries',
})

export type ServiceActionSummaries = Static<typeof ServiceActionSummariesSchema>

export const ListServiceActionsOutputSchema = Type.Object(
  {
    ServiceActionSummaries: Type.Optional(
      Type.Intersect([
        ServiceActionSummariesSchema,
        Type.Any({
          description:
            'An object containing information about the service actions associated with the provisioning artifact.',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListServiceActionsOutput' },
)

export type ListServiceActionsOutput = Static<typeof ListServiceActionsOutputSchema>

export const ListServiceActionsInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
  },
  { ref: 'ListServiceActionsInput' },
)

export type ListServiceActionsInput = Static<typeof ListServiceActionsInputSchema>

export const ListServiceActionsForProvisioningArtifactOutputSchema = Type.Object(
  {
    ServiceActionSummaries: Type.Optional(
      Type.Intersect([
        ServiceActionSummariesSchema,
        Type.Any({
          description:
            'An object containing information about the self-service actions associated with the provisioning artifact.',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListServiceActionsForProvisioningArtifactOutput' },
)

export type ListServiceActionsForProvisioningArtifactOutput = Static<
  typeof ListServiceActionsForProvisioningArtifactOutputSchema
>

export const ListServiceActionsForProvisioningArtifactInputSchema = Type.Object(
  {
    ProductId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
      }),
    ]),
    ProvisioningArtifactId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
      }),
    ]),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListServiceActionsForProvisioningArtifactInput' },
)

export type ListServiceActionsForProvisioningArtifactInput = Static<
  typeof ListServiceActionsForProvisioningArtifactInputSchema
>

export const StackInstanceStatusSchema = Type.Union(
  [Type.Literal('CURRENT'), Type.Literal('OUTDATED'), Type.Literal('INOPERABLE')],
  { ref: 'StackInstanceStatus' },
)

export type StackInstanceStatus = Static<typeof StackInstanceStatusSchema>

export const StackInstanceSchema = Type.Object(
  {
    Account: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The name of the Amazon Web Services account that the stack instance is associated with.',
        }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({
          description:
            'The name of the Amazon Web Services Region that the stack instance is associated with.',
        }),
      ]),
    ),
    StackInstanceStatus: Type.Optional(
      Type.Intersect([
        StackInstanceStatusSchema,
        Type.Any({
          description:
            "<p>The status of the stack instance, in terms of its synchronization with its associated stack set. </p> <ul> <li> <p> <code>INOPERABLE</code>: A <code>DeleteStackInstances</code> operation has failed and left the stack in an unstable state. Stacks in this state are excluded from further <code>UpdateStackSet</code> operations. You might need to perform a <code>DeleteStackInstances</code> operation, with <code>RetainStacks</code> set to true, to delete the stack instance, and then delete the stack manually. </p> </li> <li> <p> <code>OUTDATED</code>: The stack isn't currently up to date with the stack set because either the associated stack failed during a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation, or the stack was part of a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation that failed or was stopped before the stack was created or updated.</p> </li> <li> <p> <code>CURRENT</code>: The stack is currently up to date with the stack set.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'StackInstance',
    description:
      "An CloudFormation stack, in a specific account and Region, that's part of a stack set operation. A stack instance is a reference to an attempted or actual stack in a given account within a given Region. A stack instance can exist without a stack—for example, if the stack couldn't be created for some reason. A stack instance is associated with only one stack set. Each stack instance contains the ID of its associated stack set, as well as the ID of the actual stack and the stack status. ",
  },
)

export type StackInstance = Static<typeof StackInstanceSchema>

export const StackInstancesSchema = Type.Array(StackInstanceSchema, { ref: 'StackInstances' })

export type StackInstances = Static<typeof StackInstancesSchema>

export const ListStackInstancesForProvisionedProductOutputSchema = Type.Object(
  {
    StackInstances: Type.Optional(
      Type.Intersect([StackInstancesSchema, Type.Any({ description: 'List of stack instances.' })]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListStackInstancesForProvisionedProductOutput' },
)

export type ListStackInstancesForProvisionedProductOutput = Static<
  typeof ListStackInstancesForProvisionedProductOutputSchema
>

export const ListStackInstancesForProvisionedProductInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    ProvisionedProductId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The identifier of the provisioned product.' }),
    ]),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
  },
  { ref: 'ListStackInstancesForProvisionedProductInput' },
)

export type ListStackInstancesForProvisionedProductInput = Static<
  typeof ListStackInstancesForProvisionedProductInputSchema
>

export const ListTagOptionsOutputSchema = Type.Object(
  {
    TagOptionDetails: Type.Optional(
      Type.Intersect([
        TagOptionDetailsSchema,
        Type.Any({ description: 'Information about the TagOptions.' }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagOptionsOutput' },
)

export type ListTagOptionsOutput = Static<typeof ListTagOptionsOutputSchema>

export const ListTagOptionsFiltersSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([TagOptionKeySchema, Type.Any({ description: 'The TagOption key.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([TagOptionValueSchema, Type.Any({ description: 'The TagOption value.' })]),
    ),
    Active: Type.Optional(
      Type.Intersect([TagOptionActiveSchema, Type.Any({ description: 'The active state.' })]),
    ),
  },
  { ref: 'ListTagOptionsFilters', description: 'Filters to use when listing TagOptions.' },
)

export type ListTagOptionsFilters = Static<typeof ListTagOptionsFiltersSchema>

export const ListTagOptionsInputSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        ListTagOptionsFiltersSchema,
        Type.Any({
          description:
            'The search filters. If no search filters are specified, the output includes all TagOptions.',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagOptionsInput' },
)

export type ListTagOptionsInput = Static<typeof ListTagOptionsInputSchema>

export const NotifyProvisionProductEngineWorkflowResultOutputSchema = Type.Object(
  {},
  { ref: 'NotifyProvisionProductEngineWorkflowResultOutput' },
)

export type NotifyProvisionProductEngineWorkflowResultOutput = Static<
  typeof NotifyProvisionProductEngineWorkflowResultOutputSchema
>

export const EngineWorkflowTokenSchema = Type.String({
  ref: 'EngineWorkflowToken',
  pattern: '[0-9A-Za-z+\\/=]+',
  minLength: 1,
  maxLength: 20000,
})

export type EngineWorkflowToken = Static<typeof EngineWorkflowTokenSchema>

export const EngineWorkflowStatusSchema = Type.Union(
  [Type.Literal('SUCCEEDED'), Type.Literal('FAILED')],
  { ref: 'EngineWorkflowStatus' },
)

export type EngineWorkflowStatus = Static<typeof EngineWorkflowStatusSchema>

export const EngineWorkflowFailureReasonSchema = Type.String({
  ref: 'EngineWorkflowFailureReason',
  pattern: '[\\u0009\\u000a\\u000d\\u0020-\\uD7FF\\uE000-\\uFFFD]*',
  minLength: 1,
  maxLength: 2048,
})

export type EngineWorkflowFailureReason = Static<typeof EngineWorkflowFailureReasonSchema>

export const UniqueTagKeySchema = Type.String({
  ref: 'UniqueTagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type UniqueTagKey = Static<typeof UniqueTagKeySchema>

export const UniqueTagValueSchema = Type.String({
  ref: 'UniqueTagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]*)$',
  minLength: 1,
  maxLength: 256,
})

export type UniqueTagValue = Static<typeof UniqueTagValueSchema>

export const UniqueTagResourceIdentifierSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        UniqueTagKeySchema,
        Type.Any({ description: " A unique key that's attached to a resource. " }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        UniqueTagValueSchema,
        Type.Any({ description: " A unique value that's attached to a resource. " }),
      ]),
    ),
  },
  {
    ref: 'UniqueTagResourceIdentifier',
    description:
      ' The unique key-value pair for a tag that identifies provisioned product resources. ',
  },
)

export type UniqueTagResourceIdentifier = Static<typeof UniqueTagResourceIdentifierSchema>

export const EngineWorkflowResourceIdentifierSchema = Type.Object(
  {
    UniqueTag: Type.Optional(
      Type.Intersect([
        UniqueTagResourceIdentifierSchema,
        Type.Any({
          description:
            ' The unique key-value pair for a tag that identifies provisioned product resources. ',
        }),
      ]),
    ),
  },
  {
    ref: 'EngineWorkflowResourceIdentifier',
    description:
      ' The ID for the provisioned product resources that are part of a resource group. ',
  },
)

export type EngineWorkflowResourceIdentifier = Static<typeof EngineWorkflowResourceIdentifierSchema>

export const NotifyProvisionProductEngineWorkflowResultInputSchema = Type.Object(
  {
    WorkflowToken: Type.Intersect([
      EngineWorkflowTokenSchema,
      Type.Any({
        description:
          ' The encrypted contents of the provisioning engine execution payload that Service Catalog sends after the Terraform product provisioning workflow starts. ',
      }),
    ]),
    RecordId: Type.Intersect([
      IdSchema,
      Type.Any({ description: ' The identifier of the record. ' }),
    ]),
    Status: Type.Intersect([
      EngineWorkflowStatusSchema,
      Type.Any({ description: ' The status of the provisioning engine execution. ' }),
    ]),
    FailureReason: Type.Optional(
      Type.Intersect([
        EngineWorkflowFailureReasonSchema,
        Type.Any({ description: ' The reason why the provisioning engine execution failed. ' }),
      ]),
    ),
    ResourceIdentifier: Type.Optional(
      Type.Intersect([
        EngineWorkflowResourceIdentifierSchema,
        Type.Any({
          description:
            ' The ID for the provisioned product resources that are part of a resource group. ',
        }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        RecordOutputsSchema,
        Type.Any({ description: ' The output of the provisioning engine execution. ' }),
      ]),
    ),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description: ' The idempotency token that identifies the provisioning engine execution. ',
      }),
    ]),
  },
  { ref: 'NotifyProvisionProductEngineWorkflowResultInput' },
)

export type NotifyProvisionProductEngineWorkflowResultInput = Static<
  typeof NotifyProvisionProductEngineWorkflowResultInputSchema
>

export const NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema = Type.Object(
  {},
  { ref: 'NotifyTerminateProvisionedProductEngineWorkflowResultOutput' },
)

export type NotifyTerminateProvisionedProductEngineWorkflowResultOutput = Static<
  typeof NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema
>

export const NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema = Type.Object(
  {
    WorkflowToken: Type.Intersect([
      EngineWorkflowTokenSchema,
      Type.Any({
        description:
          ' The encrypted contents of the terminate engine execution payload that Service Catalog sends after the Terraform product terminate workflow starts. ',
      }),
    ]),
    RecordId: Type.Intersect([
      IdSchema,
      Type.Any({ description: ' The identifier of the record. ' }),
    ]),
    Status: Type.Intersect([
      EngineWorkflowStatusSchema,
      Type.Any({ description: ' The status of the terminate engine execution. ' }),
    ]),
    FailureReason: Type.Optional(
      Type.Intersect([
        EngineWorkflowFailureReasonSchema,
        Type.Any({ description: ' The reason why the terminate engine execution failed. ' }),
      ]),
    ),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description: ' The idempotency token that identifies the terminate engine execution. ',
      }),
    ]),
  },
  { ref: 'NotifyTerminateProvisionedProductEngineWorkflowResultInput' },
)

export type NotifyTerminateProvisionedProductEngineWorkflowResultInput = Static<
  typeof NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema
>

export const NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema = Type.Object(
  {},
  { ref: 'NotifyUpdateProvisionedProductEngineWorkflowResultOutput' },
)

export type NotifyUpdateProvisionedProductEngineWorkflowResultOutput = Static<
  typeof NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema
>

export const NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema = Type.Object(
  {
    WorkflowToken: Type.Intersect([
      EngineWorkflowTokenSchema,
      Type.Any({
        description:
          ' The encrypted contents of the update engine execution payload that Service Catalog sends after the Terraform product update workflow starts. ',
      }),
    ]),
    RecordId: Type.Intersect([
      IdSchema,
      Type.Any({ description: ' The identifier of the record. ' }),
    ]),
    Status: Type.Intersect([
      EngineWorkflowStatusSchema,
      Type.Any({ description: ' The status of the update engine execution. ' }),
    ]),
    FailureReason: Type.Optional(
      Type.Intersect([
        EngineWorkflowFailureReasonSchema,
        Type.Any({ description: ' The reason why the update engine execution failed. ' }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        RecordOutputsSchema,
        Type.Any({ description: ' The output of the update engine execution. ' }),
      ]),
    ),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description: ' The idempotency token that identifies the update engine execution. ',
      }),
    ]),
  },
  { ref: 'NotifyUpdateProvisionedProductEngineWorkflowResultInput' },
)

export type NotifyUpdateProvisionedProductEngineWorkflowResultInput = Static<
  typeof NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema
>

export const ProvisionProductOutputSchema = Type.Object(
  {
    RecordDetail: Type.Optional(
      Type.Intersect([
        RecordDetailSchema,
        Type.Any({ description: 'Information about the result of provisioning the product.' }),
      ]),
    ),
  },
  { ref: 'ProvisionProductOutput' },
)

export type ProvisionProductOutput = Static<typeof ProvisionProductOutputSchema>

export const ProvisioningParameterSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([ParameterKeySchema, Type.Any({ description: 'The parameter key.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([ParameterValueSchema, Type.Any({ description: 'The parameter value.' })]),
    ),
  },
  {
    ref: 'ProvisioningParameter',
    description: 'Information about a parameter used to provision a product.',
  },
)

export type ProvisioningParameter = Static<typeof ProvisioningParameterSchema>

export const ProvisioningParametersSchema = Type.Array(ProvisioningParameterSchema, {
  ref: 'ProvisioningParameters',
})

export type ProvisioningParameters = Static<typeof ProvisioningParametersSchema>

export const StackSetFailureToleranceCountSchema = Type.Integer({
  ref: 'StackSetFailureToleranceCount',
  minimum: 0,
})

export type StackSetFailureToleranceCount = Static<typeof StackSetFailureToleranceCountSchema>

export const StackSetFailureTolerancePercentageSchema = Type.Integer({
  ref: 'StackSetFailureTolerancePercentage',
  minimum: 0,
  maximum: 100,
})

export type StackSetFailureTolerancePercentage = Static<
  typeof StackSetFailureTolerancePercentageSchema
>

export const StackSetMaxConcurrencyCountSchema = Type.Integer({
  ref: 'StackSetMaxConcurrencyCount',
  minimum: 1,
})

export type StackSetMaxConcurrencyCount = Static<typeof StackSetMaxConcurrencyCountSchema>

export const StackSetMaxConcurrencyPercentageSchema = Type.Integer({
  ref: 'StackSetMaxConcurrencyPercentage',
  minimum: 1,
  maximum: 100,
})

export type StackSetMaxConcurrencyPercentage = Static<typeof StackSetMaxConcurrencyPercentageSchema>

export const ProvisioningPreferencesSchema = Type.Object(
  {
    StackSetAccounts: Type.Optional(
      Type.Intersect([
        StackSetAccountsSchema,
        Type.Any({
          description:
            '<p>One or more Amazon Web Services accounts where the provisioned product will be available.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The specified accounts should be within the list of accounts from the <code>STACKSET</code> constraint. To get the list of accounts in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all acounts from the <code>STACKSET</code> constraint.</p>',
        }),
      ]),
    ),
    StackSetRegions: Type.Optional(
      Type.Intersect([
        StackSetRegionsSchema,
        Type.Any({
          description:
            '<p>One or more Amazon Web Services Regions where the provisioned product will be available.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The specified Regions should be within the list of Regions from the <code>STACKSET</code> constraint. To get the list of Regions in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all Regions from the <code>STACKSET</code> constraint.</p>',
        }),
      ]),
    ),
    StackSetFailureToleranceCount: Type.Optional(
      Type.Intersect([
        StackSetFailureToleranceCountSchema,
        Type.Any({
          description:
            "<p>The number of accounts, per Region, for which this operation can fail before Service Catalog stops the operation in that Region. If the operation is stopped in a Region, Service Catalog doesn't attempt the operation in any subsequent Regions.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetFailureToleranceCount</code> or <code>StackSetFailureTolerancePercentage</code>, but not both.</p> <p>The default value is <code>0</code> if no value is specified.</p>",
        }),
      ]),
    ),
    StackSetFailureTolerancePercentage: Type.Optional(
      Type.Intersect([
        StackSetFailureTolerancePercentageSchema,
        Type.Any({
          description:
            "<p>The percentage of accounts, per Region, for which this stack operation can fail before Service Catalog stops the operation in that Region. If the operation is stopped in a Region, Service Catalog doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, Service Catalog rounds down to the next whole number.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetFailureToleranceCount</code> or <code>StackSetFailureTolerancePercentage</code>, but not both.</p>",
        }),
      ]),
    ),
    StackSetMaxConcurrencyCount: Type.Optional(
      Type.Intersect([
        StackSetMaxConcurrencyCountSchema,
        Type.Any({
          description:
            '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>StackSetFailureToleranceCount</code>. <code>StackSetMaxConcurrentCount</code> is at most one more than the <code>StackSetFailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the maximum for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetMaxConcurrentCount</code> or <code>StackSetMaxConcurrentPercentage</code>, but not both.</p>',
        }),
      ]),
    ),
    StackSetMaxConcurrencyPercentage: Type.Optional(
      Type.Intersect([
        StackSetMaxConcurrencyPercentageSchema,
        Type.Any({
          description:
            '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, Service Catalog rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, Service Catalog sets the number as <code>1</code> instead.</p> <p>Note that this setting lets you specify the maximum for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetMaxConcurrentCount</code> or <code>StackSetMaxConcurrentPercentage</code>, but not both.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ProvisioningPreferences',
    description:
      '<p>The user-defined preferences that will be applied when updating a provisioned product. Not all preferences are applicable to all provisioned product type</p> <p>One or more Amazon Web Services accounts that will have access to the provisioned product.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The Amazon Web Services accounts specified should be within the list of accounts in the <code>STACKSET</code> constraint. To get the list of accounts in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all accounts from the <code>STACKSET</code> constraint.</p>',
  },
)

export type ProvisioningPreferences = Static<typeof ProvisioningPreferencesSchema>

export const ProvisionProductInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    ProductId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description: 'The product identifier. You must provide the name or ID, but not both.',
        }),
      ]),
    ),
    ProductName: Type.Optional(
      Type.Intersect([
        ProductViewNameSchema,
        Type.Any({
          description: 'The name of the product. You must provide the name or ID, but not both.',
        }),
      ]),
    ),
    ProvisioningArtifactId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of the provisioning artifact. You must provide the name or ID, but not both.',
        }),
      ]),
    ),
    ProvisioningArtifactName: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactNameSchema,
        Type.Any({
          description:
            'The name of the provisioning artifact. You must provide the name or ID, but not both.',
        }),
      ]),
    ),
    PathId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>. You must provide the name or ID, but not both.',
        }),
      ]),
    ),
    PathName: Type.Optional(
      Type.Intersect([
        PortfolioDisplayNameSchema,
        Type.Any({
          description: 'The name of the path. You must provide the name or ID, but not both.',
        }),
      ]),
    ),
    ProvisionedProductName: Type.Intersect([
      ProvisionedProductNameSchema,
      Type.Any({
        description:
          'A user-friendly name for the provisioned product. This value must be unique for the Amazon Web Services account and cannot be updated after the product is provisioned.',
      }),
    ]),
    ProvisioningParameters: Type.Optional(
      Type.Intersect([
        ProvisioningParametersSchema,
        Type.Any({
          description:
            'Parameters specified by the administrator that are required for provisioning the product.',
        }),
      ]),
    ),
    ProvisioningPreferences: Type.Optional(
      Type.Intersect([
        ProvisioningPreferencesSchema,
        Type.Any({
          description:
            'An object that contains information about the provisioning preferences for a stack set.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'One or more tags.' })]),
    ),
    NotificationArns: Type.Optional(
      Type.Intersect([
        NotificationArnsSchema,
        Type.Any({
          description:
            'Passed to CloudFormation. The SNS topic ARNs to which to publish stack-related events.',
        }),
      ]),
    ),
    ProvisionToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description: 'An idempotency token that uniquely identifies the provisioning request.',
      }),
    ]),
  },
  { ref: 'ProvisionProductInput' },
)

export type ProvisionProductInput = Static<typeof ProvisionProductInputSchema>

export const RejectPortfolioShareOutputSchema = Type.Object(
  {},
  { ref: 'RejectPortfolioShareOutput' },
)

export type RejectPortfolioShareOutput = Static<typeof RejectPortfolioShareOutputSchema>

export const RejectPortfolioShareInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PortfolioId: Type.Intersect([IdSchema, Type.Any({ description: 'The portfolio identifier.' })]),
    PortfolioShareType: Type.Optional(
      Type.Intersect([
        PortfolioShareTypeSchema,
        Type.Any({
          description:
            '<p>The type of shared portfolios to reject. The default is to reject imported portfolios.</p> <ul> <li> <p> <code>AWS_ORGANIZATIONS</code> - Reject portfolios shared by the management account of your organization.</p> </li> <li> <p> <code>IMPORTED</code> - Reject imported portfolios.</p> </li> <li> <p> <code>AWS_SERVICECATALOG</code> - Not supported. (Throws ResourceNotFoundException.)</p> </li> </ul> <p>For example, <code>aws servicecatalog reject-portfolio-share --portfolio-id "port-2qwzkwxt3y5fk" --portfolio-share-type AWS_ORGANIZATIONS</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'RejectPortfolioShareInput' },
)

export type RejectPortfolioShareInput = Static<typeof RejectPortfolioShareInputSchema>

export const ProvisionedProductDetailsSchema = Type.Array(ProvisionedProductDetailSchema, {
  ref: 'ProvisionedProductDetails',
})

export type ProvisionedProductDetails = Static<typeof ProvisionedProductDetailsSchema>

export const ScanProvisionedProductsOutputSchema = Type.Object(
  {
    ProvisionedProducts: Type.Optional(
      Type.Intersect([
        ProvisionedProductDetailsSchema,
        Type.Any({ description: 'Information about the provisioned products.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ScanProvisionedProductsOutput' },
)

export type ScanProvisionedProductsOutput = Static<typeof ScanProvisionedProductsOutputSchema>

export const ScanProvisionedProductsInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    AccessLevelFilter: Type.Optional(
      Type.Intersect([
        AccessLevelFilterSchema,
        Type.Any({
          description:
            'The access level to use to obtain results. The default is <code>User</code>.',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
  },
  { ref: 'ScanProvisionedProductsInput' },
)

export type ScanProvisionedProductsInput = Static<typeof ScanProvisionedProductsInputSchema>

export const ProductViewSummariesSchema = Type.Array(ProductViewSummarySchema, {
  ref: 'ProductViewSummaries',
})

export type ProductViewSummaries = Static<typeof ProductViewSummariesSchema>

export const AttributeValueSchema = Type.String({ ref: 'AttributeValue' })

export type AttributeValue = Static<typeof AttributeValueSchema>

export const ApproximateCountSchema = Type.Integer({ ref: 'ApproximateCount' })

export type ApproximateCount = Static<typeof ApproximateCountSchema>

export const ProductViewAggregationValueSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        AttributeValueSchema,
        Type.Any({ description: 'The value of the product view aggregation.' }),
      ]),
    ),
    ApproximateCount: Type.Optional(
      Type.Intersect([
        ApproximateCountSchema,
        Type.Any({ description: 'An approximate count of the products that match the value.' }),
      ]),
    ),
  },
  {
    ref: 'ProductViewAggregationValue',
    description:
      'A single product view aggregation value/count pair, containing metadata about each product to which the calling user has access.',
  },
)

export type ProductViewAggregationValue = Static<typeof ProductViewAggregationValueSchema>

export const ProductViewAggregationValuesSchema = Type.Array(ProductViewAggregationValueSchema, {
  ref: 'ProductViewAggregationValues',
})

export type ProductViewAggregationValues = Static<typeof ProductViewAggregationValuesSchema>

export const ProductViewAggregationsSchema = Type.Record(
  Type.String(),
  ProductViewAggregationValuesSchema,
  { ref: 'ProductViewAggregations' },
)

export type ProductViewAggregations = Static<typeof ProductViewAggregationsSchema>

export const SearchProductsOutputSchema = Type.Object(
  {
    ProductViewSummaries: Type.Optional(
      Type.Intersect([
        ProductViewSummariesSchema,
        Type.Any({ description: 'Information about the product views.' }),
      ]),
    ),
    ProductViewAggregations: Type.Optional(
      Type.Intersect([
        ProductViewAggregationsSchema,
        Type.Any({ description: 'The product view aggregations.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'SearchProductsOutput' },
)

export type SearchProductsOutput = Static<typeof SearchProductsOutputSchema>

export const ProductViewFilterValueSchema = Type.String({ ref: 'ProductViewFilterValue' })

export type ProductViewFilterValue = Static<typeof ProductViewFilterValueSchema>

export const ProductViewFilterValuesSchema = Type.Array(ProductViewFilterValueSchema, {
  ref: 'ProductViewFilterValues',
})

export type ProductViewFilterValues = Static<typeof ProductViewFilterValuesSchema>

export const ProductViewFiltersSchema = Type.Record(Type.String(), ProductViewFilterValuesSchema, {
  ref: 'ProductViewFilters',
})

export type ProductViewFilters = Static<typeof ProductViewFiltersSchema>

export const ProductViewSortBySchema = Type.Union(
  [Type.Literal('Title'), Type.Literal('VersionCount'), Type.Literal('CreationDate')],
  { ref: 'ProductViewSortBy' },
)

export type ProductViewSortBy = Static<typeof ProductViewSortBySchema>

export const SortOrderSchema = Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const SearchProductsInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        ProductViewFiltersSchema,
        Type.Any({
          description:
            'The search filters. If no search filters are specified, the output includes all products to which the caller has access.',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeMax100Schema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Intersect([
        ProductViewSortBySchema,
        Type.Any({
          description: 'The sort field. If no value is specified, the results are not sorted.',
        }),
      ]),
    ),
    SortOrder: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({
          description: 'The sort order. If no value is specified, the results are not sorted.',
        }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
  },
  { ref: 'SearchProductsInput' },
)

export type SearchProductsInput = Static<typeof SearchProductsInputSchema>

export const ProductViewDetailsSchema = Type.Array(ProductViewDetailSchema, {
  ref: 'ProductViewDetails',
})

export type ProductViewDetails = Static<typeof ProductViewDetailsSchema>

export const SearchProductsAsAdminOutputSchema = Type.Object(
  {
    ProductViewDetails: Type.Optional(
      Type.Intersect([
        ProductViewDetailsSchema,
        Type.Any({ description: 'Information about the product views.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'SearchProductsAsAdminOutput' },
)

export type SearchProductsAsAdminOutput = Static<typeof SearchProductsAsAdminOutputSchema>

export const ProductSourceSchema = Type.Literal('ACCOUNT', { ref: 'ProductSource' })

export type ProductSource = Static<typeof ProductSourceSchema>

export const SearchProductsAsAdminInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PortfolioId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The portfolio identifier.' })]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        ProductViewFiltersSchema,
        Type.Any({
          description:
            'The search filters. If no search filters are specified, the output includes all products to which the administrator has access.',
        }),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Intersect([
        ProductViewSortBySchema,
        Type.Any({
          description: 'The sort field. If no value is specified, the results are not sorted.',
        }),
      ]),
    ),
    SortOrder: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({
          description: 'The sort order. If no value is specified, the results are not sorted.',
        }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
    ProductSource: Type.Optional(
      Type.Intersect([
        ProductSourceSchema,
        Type.Any({ description: 'Access level of the source of the product.' }),
      ]),
    ),
  },
  { ref: 'SearchProductsAsAdminInput' },
)

export type SearchProductsAsAdminInput = Static<typeof SearchProductsAsAdminInputSchema>

export const UserArnSchema = Type.String({ ref: 'UserArn' })

export type UserArn = Static<typeof UserArnSchema>

export const UserArnSessionSchema = Type.String({ ref: 'UserArnSession' })

export type UserArnSession = Static<typeof UserArnSessionSchema>

export const ProvisionedProductAttributeSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ProvisionedProductNameOrArnSchema,
        Type.Any({ description: 'The user-friendly name of the provisioned product.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ProvisionedProductNameOrArnSchema,
        Type.Any({ description: 'The ARN of the provisioned product.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ProvisionedProductTypeSchema,
        Type.Any({
          description:
            'The type of provisioned product. The supported values are <code>CFN_STACK</code> and <code>CFN_STACKSET</code>.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the provisioned product.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ProvisionedProductStatusSchema,
        Type.Any({
          description:
            '<p>The current status of the provisioned product.</p> <ul> <li> <p> <code>AVAILABLE</code> - Stable state, ready to perform any operation. The most recent operation succeeded and completed.</p> </li> <li> <p> <code>UNDER_CHANGE</code> - Transitive state. Operations performed might not have valid results. Wait for an <code>AVAILABLE</code> status before performing operations.</p> </li> <li> <p> <code>TAINTED</code> - Stable state, ready to perform any operation. The stack has completed the requested operation but is not exactly what was requested. For example, a request to update to a new version failed and the stack rolled back to the current version.</p> </li> <li> <p> <code>ERROR</code> - An unexpected error occurred. The provisioned product exists but the stack is not running. For example, CloudFormation received a parameter value that was not valid and could not launch the stack.</p> </li> <li> <p> <code>PLAN_IN_PROGRESS</code> - Transitive state. The plan operations were performed to provision a new product, but resources have not yet been created. After reviewing the list of resources to be created, execute the plan. Wait for an <code>AVAILABLE</code> status before performing operations.</p> </li> </ul>',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        ProvisionedProductStatusMessageSchema,
        Type.Any({ description: 'The current status message of the provisioned product.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        CreatedTimeSchema,
        Type.Any({ description: 'The UTC time stamp of the creation time.' }),
      ]),
    ),
    IdempotencyToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
        }),
      ]),
    ),
    LastRecordId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The record identifier of the last request performed on this provisioned product.',
        }),
      ]),
    ),
    LastProvisioningRecordId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            '<p>The record identifier of the last request performed on this provisioned product of the following types:</p> <ul> <li> <p> ProvisionedProduct </p> </li> <li> <p> UpdateProvisionedProduct </p> </li> <li> <p> ExecuteProvisionedProductPlan </p> </li> <li> <p> TerminateProvisionedProduct </p> </li> </ul>',
        }),
      ]),
    ),
    LastSuccessfulProvisioningRecordId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            '<p>The record identifier of the last successful request performed on this provisioned product of the following types:</p> <ul> <li> <p> ProvisionedProduct </p> </li> <li> <p> UpdateProvisionedProduct </p> </li> <li> <p> ExecuteProvisionedProductPlan </p> </li> <li> <p> TerminateProvisionedProduct </p> </li> </ul>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'One or more tags.' })]),
    ),
    PhysicalId: Type.Optional(
      Type.Intersect([
        PhysicalIdSchema,
        Type.Any({
          description:
            'The assigned identifier for the resource, such as an EC2 instance ID or an S3 bucket name.',
        }),
      ]),
    ),
    ProductId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    ),
    ProductName: Type.Optional(
      Type.Intersect([
        ProductViewNameSchema,
        Type.Any({ description: 'The name of the product.' }),
      ]),
    ),
    ProvisioningArtifactId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the provisioning artifact.' }),
      ]),
    ),
    ProvisioningArtifactName: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactNameSchema,
        Type.Any({ description: 'The name of the provisioning artifact.' }),
      ]),
    ),
    UserArn: Type.Optional(
      Type.Intersect([
        UserArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the user.' }),
      ]),
    ),
    UserArnSession: Type.Optional(
      Type.Intersect([
        UserArnSessionSchema,
        Type.Any({
          description: 'The ARN of the user in the session. This ARN might contain a session ID.',
        }),
      ]),
    ),
  },
  { ref: 'ProvisionedProductAttribute', description: 'Information about a provisioned product.' },
)

export type ProvisionedProductAttribute = Static<typeof ProvisionedProductAttributeSchema>

export const ProvisionedProductAttributesSchema = Type.Array(ProvisionedProductAttributeSchema, {
  ref: 'ProvisionedProductAttributes',
})

export type ProvisionedProductAttributes = Static<typeof ProvisionedProductAttributesSchema>

export const TotalResultsCountSchema = Type.Integer({ ref: 'TotalResultsCount' })

export type TotalResultsCount = Static<typeof TotalResultsCountSchema>

export const SearchProvisionedProductsOutputSchema = Type.Object(
  {
    ProvisionedProducts: Type.Optional(
      Type.Intersect([
        ProvisionedProductAttributesSchema,
        Type.Any({ description: 'Information about the provisioned products.' }),
      ]),
    ),
    TotalResultsCount: Type.Optional(
      Type.Intersect([
        TotalResultsCountSchema,
        Type.Any({ description: 'The number of provisioned products found.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'SearchProvisionedProductsOutput' },
)

export type SearchProvisionedProductsOutput = Static<typeof SearchProvisionedProductsOutputSchema>

export const ProvisionedProductViewFilterValueSchema = Type.String({
  ref: 'ProvisionedProductViewFilterValue',
})

export type ProvisionedProductViewFilterValue = Static<
  typeof ProvisionedProductViewFilterValueSchema
>

export const ProvisionedProductViewFilterValuesSchema = Type.Array(
  ProvisionedProductViewFilterValueSchema,
  { ref: 'ProvisionedProductViewFilterValues' },
)

export type ProvisionedProductViewFilterValues = Static<
  typeof ProvisionedProductViewFilterValuesSchema
>

export const ProvisionedProductFiltersSchema = Type.Record(
  Type.String(),
  ProvisionedProductViewFilterValuesSchema,
  { ref: 'ProvisionedProductFilters' },
)

export type ProvisionedProductFilters = Static<typeof ProvisionedProductFiltersSchema>

export const SortFieldSchema = Type.String({ ref: 'SortField' })

export type SortField = Static<typeof SortFieldSchema>

export const SearchProvisionedProductsPageSizeSchema = Type.Integer({
  ref: 'SearchProvisionedProductsPageSize',
  minimum: 0,
  maximum: 100,
})

export type SearchProvisionedProductsPageSize = Static<
  typeof SearchProvisionedProductsPageSizeSchema
>

export const SearchProvisionedProductsInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    AccessLevelFilter: Type.Optional(
      Type.Intersect([
        AccessLevelFilterSchema,
        Type.Any({
          description:
            'The access level to use to obtain results. The default is <code>User</code>.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        ProvisionedProductFiltersSchema,
        Type.Any({
          description:
            '<p>The search filters.</p> <p>When the key is <code>SearchQuery</code>, the searchable fields are <code>arn</code>, <code>createdTime</code>, <code>id</code>, <code>lastRecordId</code>, <code>idempotencyToken</code>, <code>name</code>, <code>physicalId</code>, <code>productId</code>, <code>provisioningArtifact</code>, <code>type</code>, <code>status</code>, <code>tags</code>, <code>userArn</code>, <code>userArnSession</code>, <code>lastProvisioningRecordId</code>, <code>lastSuccessfulProvisioningRecordId</code>, <code>productName</code>, and <code>provisioningArtifactName</code>.</p> <p>Example: <code>"SearchQuery":["status:AVAILABLE"]</code> </p>',
        }),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Intersect([
        SortFieldSchema,
        Type.Any({
          description:
            'The sort field. If no value is specified, the results are not sorted. The valid values are <code>arn</code>, <code>id</code>, <code>name</code>, and <code>lastRecordId</code>.',
        }),
      ]),
    ),
    SortOrder: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({
          description: 'The sort order. If no value is specified, the results are not sorted.',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        SearchProvisionedProductsPageSizeSchema,
        Type.Any({ description: 'The maximum number of items to return with this call.' }),
      ]),
    ),
    PageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            'The page token for the next set of results. To retrieve the first set of results, use null.',
        }),
      ]),
    ),
  },
  { ref: 'SearchProvisionedProductsInput' },
)

export type SearchProvisionedProductsInput = Static<typeof SearchProvisionedProductsInputSchema>

export const TerminateProvisionedProductOutputSchema = Type.Object(
  {
    RecordDetail: Type.Optional(
      Type.Intersect([
        RecordDetailSchema,
        Type.Any({ description: 'Information about the result of this request.' }),
      ]),
    ),
  },
  { ref: 'TerminateProvisionedProductOutput' },
)

export type TerminateProvisionedProductOutput = Static<
  typeof TerminateProvisionedProductOutputSchema
>

export const RetainPhysicalResourcesSchema = Type.Boolean({ ref: 'RetainPhysicalResources' })

export type RetainPhysicalResources = Static<typeof RetainPhysicalResourcesSchema>

export const TerminateProvisionedProductInputSchema = Type.Object(
  {
    ProvisionedProductName: Type.Optional(
      Type.Intersect([
        ProvisionedProductNameOrArnSchema,
        Type.Any({
          description:
            'The name of the provisioned product. You cannot specify both <code>ProvisionedProductName</code> and <code>ProvisionedProductId</code>.',
        }),
      ]),
    ),
    ProvisionedProductId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of the provisioned product. You cannot specify both <code>ProvisionedProductName</code> and <code>ProvisionedProductId</code>.',
        }),
      ]),
    ),
    TerminateToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'An idempotency token that uniquely identifies the termination request. This token is only valid during the termination process. After the provisioned product is terminated, subsequent requests to terminate the same provisioned product always return <b>ResourceNotFound</b>.',
      }),
    ]),
    IgnoreErrors: Type.Optional(
      Type.Intersect([
        IgnoreErrorsSchema,
        Type.Any({
          description:
            'If set to true, Service Catalog stops managing the specified provisioned product even if it cannot delete the underlying resources.',
        }),
      ]),
    ),
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    RetainPhysicalResources: Type.Optional(
      Type.Intersect([
        RetainPhysicalResourcesSchema,
        Type.Any({
          description:
            'When this boolean parameter is set to true, the <code>TerminateProvisionedProduct</code> API deletes the Service Catalog provisioned product. However, it does not remove the CloudFormation stack, stack set, or the underlying resources of the deleted provisioned product. The default value is false.',
        }),
      ]),
    ),
  },
  { ref: 'TerminateProvisionedProductInput' },
)

export type TerminateProvisionedProductInput = Static<typeof TerminateProvisionedProductInputSchema>

export const UpdateConstraintOutputSchema = Type.Object(
  {
    ConstraintDetail: Type.Optional(
      Type.Intersect([
        ConstraintDetailSchema,
        Type.Any({ description: 'Information about the constraint.' }),
      ]),
    ),
    ConstraintParameters: Type.Optional(
      Type.Intersect([
        ConstraintParametersSchema,
        Type.Any({ description: 'The constraint parameters.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({ description: 'The status of the current request.' }),
      ]),
    ),
  },
  { ref: 'UpdateConstraintOutput' },
)

export type UpdateConstraintOutput = Static<typeof UpdateConstraintOutputSchema>

export const UpdateConstraintInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    Id: Type.Intersect([IdSchema, Type.Any({ description: 'The identifier of the constraint.' })]),
    Description: Type.Optional(
      Type.Intersect([
        ConstraintDescriptionSchema,
        Type.Any({ description: 'The updated description of the constraint.' }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ConstraintParametersSchema,
        Type.Any({
          description:
            '<p>The constraint parameters, in JSON format. The syntax depends on the constraint type as follows:</p> <dl> <dt>LAUNCH</dt> <dd> <p>You are required to specify either the <code>RoleArn</code> or the <code>LocalRoleName</code> but can\'t use both.</p> <p>Specify the <code>RoleArn</code> property as follows:</p> <p> <code>{"RoleArn" : "arn:aws:iam::123456789012:role/LaunchRole"}</code> </p> <p>Specify the <code>LocalRoleName</code> property as follows:</p> <p> <code>{"LocalRoleName": "SCBasicLaunchRole"}</code> </p> <p>If you specify the <code>LocalRoleName</code> property, when an account uses the launch constraint, the IAM role with that name in the account will be used. This allows launch-role constraints to be account-agnostic so the administrator can create fewer resources per shared account.</p> <note> <p>The given role name must exist in the account used to create the launch constraint and the account of the user who launches a product with this launch constraint.</p> </note> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>LAUNCH</code> constraint on a product and portfolio.</p> </dd> <dt>NOTIFICATION</dt> <dd> <p>Specify the <code>NotificationArns</code> property as follows:</p> <p> <code>{"NotificationArns" : ["arn:aws:sns:us-east-1:123456789012:Topic"]}</code> </p> </dd> <dt>RESOURCE_UPDATE</dt> <dd> <p>Specify the <code>TagUpdatesOnProvisionedProduct</code> property as follows:</p> <p> <code>{"Version":"2.0","Properties":{"TagUpdateOnProvisionedProduct":"String"}}</code> </p> <p>The <code>TagUpdatesOnProvisionedProduct</code> property accepts a string value of <code>ALLOWED</code> or <code>NOT_ALLOWED</code>.</p> </dd> <dt>STACKSET</dt> <dd> <p>Specify the <code>Parameters</code> property as follows:</p> <p> <code>{"Version": "String", "Properties": {"AccountList": [ "String" ], "RegionList": [ "String" ], "AdminRole": "String", "ExecutionRole": "String"}}</code> </p> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>STACKSET</code> constraint on a product and portfolio.</p> <p>Products with a <code>STACKSET</code> constraint will launch an CloudFormation stack set.</p> </dd> <dt>TEMPLATE</dt> <dd> <p>Specify the <code>Rules</code> property. For more information, see <a href="http://docs.aws.amazon.com/servicecatalog/latest/adminguide/reference-template_constraint_rules.html">Template Constraint Rules</a>.</p> </dd> </dl>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateConstraintInput' },
)

export type UpdateConstraintInput = Static<typeof UpdateConstraintInputSchema>

export const UpdatePortfolioOutputSchema = Type.Object(
  {
    PortfolioDetail: Type.Optional(
      Type.Intersect([
        PortfolioDetailSchema,
        Type.Any({ description: 'Information about the portfolio.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'Information about the tags associated with the portfolio.' }),
      ]),
    ),
  },
  { ref: 'UpdatePortfolioOutput' },
)

export type UpdatePortfolioOutput = Static<typeof UpdatePortfolioOutputSchema>

export const TagKeysSchema = Type.Array(TagKeySchema, { ref: 'TagKeys' })

export type TagKeys = Static<typeof TagKeysSchema>

export const UpdatePortfolioInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    Id: Type.Intersect([IdSchema, Type.Any({ description: 'The portfolio identifier.' })]),
    DisplayName: Type.Optional(
      Type.Intersect([
        PortfolioDisplayNameSchema,
        Type.Any({ description: 'The name to use for display purposes.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        PortfolioDescriptionSchema,
        Type.Any({ description: 'The updated description of the portfolio.' }),
      ]),
    ),
    ProviderName: Type.Optional(
      Type.Intersect([
        ProviderNameSchema,
        Type.Any({ description: 'The updated name of the portfolio provider.' }),
      ]),
    ),
    AddTags: Type.Optional(
      Type.Intersect([AddTagsSchema, Type.Any({ description: 'The tags to add.' })]),
    ),
    RemoveTags: Type.Optional(
      Type.Intersect([TagKeysSchema, Type.Any({ description: 'The tags to remove.' })]),
    ),
  },
  { ref: 'UpdatePortfolioInput' },
)

export type UpdatePortfolioInput = Static<typeof UpdatePortfolioInputSchema>

export const UpdatePortfolioShareOutputSchema = Type.Object(
  {
    PortfolioShareToken: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The token that tracks the status of the <code>UpdatePortfolioShare</code> operation for external account to account or organizational type sharing.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ShareStatusSchema,
        Type.Any({
          description:
            'The status of <code>UpdatePortfolioShare</code> operation. You can also obtain the operation status using <code>DescribePortfolioShareStatus</code> API. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdatePortfolioShareOutput' },
)

export type UpdatePortfolioShareOutput = Static<typeof UpdatePortfolioShareOutputSchema>

export const NullableBooleanSchema = Type.Boolean({ ref: 'NullableBoolean' })

export type NullableBoolean = Static<typeof NullableBooleanSchema>

export const UpdatePortfolioShareInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    PortfolioId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'The unique identifier of the portfolio for which the share will be updated.',
      }),
    ]),
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account Id of the recipient account. This field is required when updating an external account to account type share.',
        }),
      ]),
    ),
    OrganizationNode: Type.Optional(OrganizationNodeSchema),
    ShareTagOptions: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Enables or disables <code>TagOptions</code> sharing for the portfolio share. If this field is not provided, the current state of TagOptions sharing on the portfolio share will not be modified.',
        }),
      ]),
    ),
    SharePrincipals: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'A flag to enables or disables <code>Principals</code> sharing in the portfolio. If this field is not provided, the current state of the <code>Principals</code> sharing on the portfolio share will not be modified. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdatePortfolioShareInput' },
)

export type UpdatePortfolioShareInput = Static<typeof UpdatePortfolioShareInputSchema>

export const UpdateProductOutputSchema = Type.Object(
  {
    ProductViewDetail: Type.Optional(
      Type.Intersect([
        ProductViewDetailSchema,
        Type.Any({ description: 'Information about the product view.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'Information about the tags associated with the product.' }),
      ]),
    ),
  },
  { ref: 'UpdateProductOutput' },
)

export type UpdateProductOutput = Static<typeof UpdateProductOutputSchema>

export const UpdateProductInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    Id: Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    Name: Type.Optional(
      Type.Intersect([
        ProductViewNameSchema,
        Type.Any({ description: 'The updated product name.' }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        ProductViewOwnerSchema,
        Type.Any({ description: 'The updated owner of the product.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ProductViewShortDescriptionSchema,
        Type.Any({ description: 'The updated description of the product.' }),
      ]),
    ),
    Distributor: Type.Optional(
      Type.Intersect([
        ProductViewOwnerSchema,
        Type.Any({ description: 'The updated distributor of the product.' }),
      ]),
    ),
    SupportDescription: Type.Optional(
      Type.Intersect([
        SupportDescriptionSchema,
        Type.Any({ description: 'The updated support description for the product.' }),
      ]),
    ),
    SupportEmail: Type.Optional(
      Type.Intersect([
        SupportEmailSchema,
        Type.Any({ description: 'The updated support email for the product.' }),
      ]),
    ),
    SupportUrl: Type.Optional(
      Type.Intersect([
        SupportUrlSchema,
        Type.Any({ description: 'The updated support URL for the product.' }),
      ]),
    ),
    AddTags: Type.Optional(
      Type.Intersect([AddTagsSchema, Type.Any({ description: 'The tags to add to the product.' })]),
    ),
    RemoveTags: Type.Optional(
      Type.Intersect([
        TagKeysSchema,
        Type.Any({ description: 'The tags to remove from the product.' }),
      ]),
    ),
    SourceConnection: Type.Optional(
      Type.Intersect([
        SourceConnectionSchema,
        Type.Any({
          description:
            "<p>Specifies connection details for the updated product and syncs the product to the connection source artifact. This automatically manages the product's artifacts based on changes to the source. The <code>SourceConnection</code> parameter consists of the following sub-fields.</p> <ul> <li> <p> <code>Type</code> </p> </li> <li> <p> <code>ConnectionParamters</code> </p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateProductInput' },
)

export type UpdateProductInput = Static<typeof UpdateProductInputSchema>

export const UpdateProvisionedProductOutputSchema = Type.Object(
  {
    RecordDetail: Type.Optional(
      Type.Intersect([
        RecordDetailSchema,
        Type.Any({ description: 'Information about the result of the request.' }),
      ]),
    ),
  },
  { ref: 'UpdateProvisionedProductOutput' },
)

export type UpdateProvisionedProductOutput = Static<typeof UpdateProvisionedProductOutputSchema>

export const StackSetOperationTypeSchema = Type.Union(
  [Type.Literal('CREATE'), Type.Literal('UPDATE'), Type.Literal('DELETE')],
  { ref: 'StackSetOperationType' },
)

export type StackSetOperationType = Static<typeof StackSetOperationTypeSchema>

export const UpdateProvisioningPreferencesSchema = Type.Object(
  {
    StackSetAccounts: Type.Optional(
      Type.Intersect([
        StackSetAccountsSchema,
        Type.Any({
          description:
            '<p>One or more Amazon Web Services accounts that will have access to the provisioned product.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The Amazon Web Services accounts specified should be within the list of accounts in the <code>STACKSET</code> constraint. To get the list of accounts in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all accounts from the <code>STACKSET</code> constraint.</p>',
        }),
      ]),
    ),
    StackSetRegions: Type.Optional(
      Type.Intersect([
        StackSetRegionsSchema,
        Type.Any({
          description:
            '<p>One or more Amazon Web Services Regions where the provisioned product will be available.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The specified Regions should be within the list of Regions from the <code>STACKSET</code> constraint. To get the list of Regions in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all Regions from the <code>STACKSET</code> constraint.</p>',
        }),
      ]),
    ),
    StackSetFailureToleranceCount: Type.Optional(
      Type.Intersect([
        StackSetFailureToleranceCountSchema,
        Type.Any({
          description:
            "<p>The number of accounts, per Region, for which this operation can fail before Service Catalog stops the operation in that Region. If the operation is stopped in a Region, Service Catalog doesn't attempt the operation in any subsequent Regions.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetFailureToleranceCount</code> or <code>StackSetFailureTolerancePercentage</code>, but not both.</p> <p>The default value is <code>0</code> if no value is specified.</p>",
        }),
      ]),
    ),
    StackSetFailureTolerancePercentage: Type.Optional(
      Type.Intersect([
        StackSetFailureTolerancePercentageSchema,
        Type.Any({
          description:
            "<p>The percentage of accounts, per Region, for which this stack operation can fail before Service Catalog stops the operation in that Region. If the operation is stopped in a Region, Service Catalog doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, Service Catalog rounds down to the next whole number.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetFailureToleranceCount</code> or <code>StackSetFailureTolerancePercentage</code>, but not both.</p>",
        }),
      ]),
    ),
    StackSetMaxConcurrencyCount: Type.Optional(
      Type.Intersect([
        StackSetMaxConcurrencyCountSchema,
        Type.Any({
          description:
            '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>StackSetFailureToleranceCount</code>. <code>StackSetMaxConcurrentCount</code> is at most one more than the <code>StackSetFailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the maximum for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetMaxConcurrentCount</code> or <code>StackSetMaxConcurrentPercentage</code>, but not both.</p>',
        }),
      ]),
    ),
    StackSetMaxConcurrencyPercentage: Type.Optional(
      Type.Intersect([
        StackSetMaxConcurrencyPercentageSchema,
        Type.Any({
          description:
            '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, Service Catalog rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, Service Catalog sets the number as <code>1</code> instead.</p> <p>Note that this setting lets you specify the maximum for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetMaxConcurrentCount</code> or <code>StackSetMaxConcurrentPercentage</code>, but not both.</p>',
        }),
      ]),
    ),
    StackSetOperationType: Type.Optional(
      Type.Intersect([
        StackSetOperationTypeSchema,
        Type.Any({
          description:
            '<p>Determines what action Service Catalog performs to a stack set or a stack instance represented by the provisioned product. The default value is <code>UPDATE</code> if nothing is specified.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <dl> <dt>CREATE</dt> <dd> <p>Creates a new stack instance in the stack set represented by the provisioned product. In this case, only new stack instances are created based on accounts and Regions; if new ProductId or ProvisioningArtifactID are passed, they will be ignored.</p> </dd> <dt>UPDATE</dt> <dd> <p>Updates the stack set represented by the provisioned product and also its stack instances.</p> </dd> <dt>DELETE</dt> <dd> <p>Deletes a stack instance in the stack set represented by the provisioned product.</p> </dd> </dl>',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateProvisioningPreferences',
    description:
      'The user-defined preferences that will be applied when updating a provisioned product. Not all preferences are applicable to all provisioned product types.',
  },
)

export type UpdateProvisioningPreferences = Static<typeof UpdateProvisioningPreferencesSchema>

export const UpdateProvisionedProductInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    ProvisionedProductName: Type.Optional(
      Type.Intersect([
        ProvisionedProductNameOrArnSchema,
        Type.Any({
          description:
            'The name of the provisioned product. You cannot specify both <code>ProvisionedProductName</code> and <code>ProvisionedProductId</code>.',
        }),
      ]),
    ),
    ProvisionedProductId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of the provisioned product. You must provide the name or ID, but not both.',
        }),
      ]),
    ),
    ProductId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of the product. You must provide the name or ID, but not both.',
        }),
      ]),
    ),
    ProductName: Type.Optional(
      Type.Intersect([
        ProductViewNameSchema,
        Type.Any({
          description: 'The name of the product. You must provide the name or ID, but not both.',
        }),
      ]),
    ),
    ProvisioningArtifactId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of the provisioning artifact.' }),
      ]),
    ),
    ProvisioningArtifactName: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactNameSchema,
        Type.Any({
          description:
            'The name of the provisioning artifact. You must provide the name or ID, but not both.',
        }),
      ]),
    ),
    PathId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The path identifier. This value is optional if the product has a default path, and required if the product has more than one path. You must provide the name or ID, but not both.',
        }),
      ]),
    ),
    PathName: Type.Optional(
      Type.Intersect([
        PortfolioDisplayNameSchema,
        Type.Any({
          description: 'The name of the path. You must provide the name or ID, but not both.',
        }),
      ]),
    ),
    ProvisioningParameters: Type.Optional(
      Type.Intersect([
        UpdateProvisioningParametersSchema,
        Type.Any({ description: 'The new parameters.' }),
      ]),
    ),
    ProvisioningPreferences: Type.Optional(
      Type.Intersect([
        UpdateProvisioningPreferencesSchema,
        Type.Any({
          description:
            'An object that contains information about the provisioning preferences for a stack set.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'One or more tags. Requires the product to have <code>RESOURCE_UPDATE</code> constraint with <code>TagUpdatesOnProvisionedProduct</code> set to <code>ALLOWED</code> to allow tag updates.',
        }),
      ]),
    ),
    UpdateToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'The idempotency token that uniquely identifies the provisioning update request.',
      }),
    ]),
  },
  { ref: 'UpdateProvisionedProductInput' },
)

export type UpdateProvisionedProductInput = Static<typeof UpdateProvisionedProductInputSchema>

export const PropertyValueSchema = Type.String({
  ref: 'PropertyValue',
  minLength: 0,
  maxLength: 1024,
})

export type PropertyValue = Static<typeof PropertyValueSchema>

export const ProvisionedProductPropertiesSchema = Type.Record(Type.String(), PropertyValueSchema, {
  ref: 'ProvisionedProductProperties',
  minProperties: 1,
  maxProperties: 100,
})

export type ProvisionedProductProperties = Static<typeof ProvisionedProductPropertiesSchema>

export const UpdateProvisionedProductPropertiesOutputSchema = Type.Object(
  {
    ProvisionedProductId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The provisioned product identifier.' })]),
    ),
    ProvisionedProductProperties: Type.Optional(
      Type.Intersect([
        ProvisionedProductPropertiesSchema,
        Type.Any({ description: 'A map that contains the properties updated.' }),
      ]),
    ),
    RecordId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The identifier of the record.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([RecordStatusSchema, Type.Any({ description: 'The status of the request.' })]),
    ),
  },
  { ref: 'UpdateProvisionedProductPropertiesOutput' },
)

export type UpdateProvisionedProductPropertiesOutput = Static<
  typeof UpdateProvisionedProductPropertiesOutputSchema
>

export const UpdateProvisionedProductPropertiesInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    ProvisionedProductId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The identifier of the provisioned product.' }),
    ]),
    ProvisionedProductProperties: Type.Intersect([
      ProvisionedProductPropertiesSchema,
      Type.Any({
        description:
          "<p>A map that contains the provisioned product properties to be updated.</p> <p>The <code>LAUNCH_ROLE</code> key accepts role ARNs. This key allows an administrator to call <code>UpdateProvisionedProductProperties</code> to update the launch role that is associated with a provisioned product. This role is used when an end user calls a provisioning operation such as <code>UpdateProvisionedProduct</code>, <code>TerminateProvisionedProduct</code>, or <code>ExecuteProvisionedProductServiceAction</code>. Only a role ARN is valid. A user ARN is invalid. </p> <p>The <code>OWNER</code> key accepts user ARNs, IAM role ARNs, and STS assumed-role ARNs. The owner is the user that has permission to see, update, terminate, and execute service actions in the provisioned product.</p> <p>The administrator can change the owner of a provisioned product to another IAM or STS entity within the same account. Both end user owners and administrators can see ownership history of the provisioned product using the <code>ListRecordHistory</code> API. The new owner can describe all past records for the provisioned product using the <code>DescribeRecord</code> API. The previous owner can no longer use <code>DescribeRecord</code>, but can still see the product's history from when he was an owner using <code>ListRecordHistory</code>.</p> <p>If a provisioned product ownership is assigned to an end user, they can see and perform any action through the API or Service Catalog console such as update, terminate, and execute service actions. If an end user provisions a product and the owner is updated to someone else, they will no longer be able to see or perform any actions through API or the Service Catalog console on that provisioned product.</p>",
      }),
    ]),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'The idempotency token that uniquely identifies the provisioning product update request.',
      }),
    ]),
  },
  { ref: 'UpdateProvisionedProductPropertiesInput' },
)

export type UpdateProvisionedProductPropertiesInput = Static<
  typeof UpdateProvisionedProductPropertiesInputSchema
>

export const UpdateProvisioningArtifactOutputSchema = Type.Object(
  {
    ProvisioningArtifactDetail: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactDetailSchema,
        Type.Any({ description: 'Information about the provisioning artifact.' }),
      ]),
    ),
    Info: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactInfoSchema,
        Type.Any({
          description:
            'The URL of the CloudFormation template in Amazon S3 or GitHub in JSON format.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({ description: 'The status of the current request.' }),
      ]),
    ),
  },
  { ref: 'UpdateProvisioningArtifactOutput' },
)

export type UpdateProvisioningArtifactOutput = Static<typeof UpdateProvisioningArtifactOutputSchema>

export const UpdateProvisioningArtifactInputSchema = Type.Object(
  {
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
    ProductId: Type.Intersect([IdSchema, Type.Any({ description: 'The product identifier.' })]),
    ProvisioningArtifactId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The identifier of the provisioning artifact.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactNameSchema,
        Type.Any({ description: 'The updated name of the provisioning artifact.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactDescriptionSchema,
        Type.Any({ description: 'The updated description of the provisioning artifact.' }),
      ]),
    ),
    Active: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactActiveSchema,
        Type.Any({
          description:
            '<p>Indicates whether the product version is active.</p> <p>Inactive provisioning artifacts are invisible to end users. End users cannot launch or update a provisioned product from an inactive provisioning artifact.</p>',
        }),
      ]),
    ),
    Guidance: Type.Optional(
      Type.Intersect([
        ProvisioningArtifactGuidanceSchema,
        Type.Any({
          description:
            '<p>Information set by the administrator to provide guidance to end users about which provisioning artifacts to use.</p> <p>The <code>DEFAULT</code> value indicates that the product version is active.</p> <p>The administrator can set the guidance to <code>DEPRECATED</code> to inform users that the product version is deprecated. Users are able to make updates to a provisioned product of a deprecated version but cannot launch new provisioned products using a deprecated version.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateProvisioningArtifactInput' },
)

export type UpdateProvisioningArtifactInput = Static<typeof UpdateProvisioningArtifactInputSchema>

export const UpdateServiceActionOutputSchema = Type.Object(
  {
    ServiceActionDetail: Type.Optional(
      Type.Intersect([
        ServiceActionDetailSchema,
        Type.Any({ description: 'Detailed information about the self-service action.' }),
      ]),
    ),
  },
  { ref: 'UpdateServiceActionOutput' },
)

export type UpdateServiceActionOutput = Static<typeof UpdateServiceActionOutputSchema>

export const UpdateServiceActionInputSchema = Type.Object(
  {
    Id: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The self-service action identifier.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        ServiceActionNameSchema,
        Type.Any({ description: 'The self-service action name.' }),
      ]),
    ),
    Definition: Type.Optional(
      Type.Intersect([
        ServiceActionDefinitionMapSchema,
        Type.Any({ description: 'A map that defines the self-service action.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ServiceActionDescriptionSchema,
        Type.Any({ description: 'The self-service action description.' }),
      ]),
    ),
    AcceptLanguage: Type.Optional(
      Type.Intersect([
        AcceptLanguageSchema,
        Type.Any({
          description:
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateServiceActionInput' },
)

export type UpdateServiceActionInput = Static<typeof UpdateServiceActionInputSchema>

export const UpdateTagOptionOutputSchema = Type.Object(
  {
    TagOptionDetail: Type.Optional(
      Type.Intersect([
        TagOptionDetailSchema,
        Type.Any({ description: 'Information about the TagOption.' }),
      ]),
    ),
  },
  { ref: 'UpdateTagOptionOutput' },
)

export type UpdateTagOptionOutput = Static<typeof UpdateTagOptionOutputSchema>

export const UpdateTagOptionInputSchema = Type.Object(
  {
    Id: Type.Intersect([TagOptionIdSchema, Type.Any({ description: 'The TagOption identifier.' })]),
    Value: Type.Optional(
      Type.Intersect([TagOptionValueSchema, Type.Any({ description: 'The updated value.' })]),
    ),
    Active: Type.Optional(
      Type.Intersect([
        TagOptionActiveSchema,
        Type.Any({ description: 'The updated active state.' }),
      ]),
    ),
  },
  { ref: 'UpdateTagOptionInput' },
)

export type UpdateTagOptionInput = Static<typeof UpdateTagOptionInputSchema>

export const ProductViewAggregationTypeSchema = Type.String({ ref: 'ProductViewAggregationType' })

export type ProductViewAggregationType = Static<typeof ProductViewAggregationTypeSchema>

export const ProductViewFilterBySchema = Type.Union(
  [
    Type.Literal('FullTextSearch'),
    Type.Literal('Owner'),
    Type.Literal('ProductType'),
    Type.Literal('SourceProductId'),
  ],
  { ref: 'ProductViewFilterBy' },
)

export type ProductViewFilterBy = Static<typeof ProductViewFilterBySchema>

export const PropertyKeySchema = Type.Union([Type.Literal('OWNER'), Type.Literal('LAUNCH_ROLE')], {
  ref: 'PropertyKey',
})

export type PropertyKey = Static<typeof PropertyKeySchema>

export const ProvisionedProductViewFilterBySchema = Type.Literal('SearchQuery', {
  ref: 'ProvisionedProductViewFilterBy',
})

export type ProvisionedProductViewFilterBy = Static<typeof ProvisionedProductViewFilterBySchema>

export const ProvisioningArtifactInfoKeySchema = Type.String({ ref: 'ProvisioningArtifactInfoKey' })

export type ProvisioningArtifactInfoKey = Static<typeof ProvisioningArtifactInfoKeySchema>

export const ProvisioningArtifactPropertyNameSchema = Type.Literal('Id', {
  ref: 'ProvisioningArtifactPropertyName',
})

export type ProvisioningArtifactPropertyName = Static<typeof ProvisioningArtifactPropertyNameSchema>

export const ServiceActionDefinitionKeySchema = Type.Union(
  [
    Type.Literal('Name'),
    Type.Literal('Version'),
    Type.Literal('AssumeRole'),
    Type.Literal('Parameters'),
  ],
  { ref: 'ServiceActionDefinitionKey' },
)

export type ServiceActionDefinitionKey = Static<typeof ServiceActionDefinitionKeySchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
