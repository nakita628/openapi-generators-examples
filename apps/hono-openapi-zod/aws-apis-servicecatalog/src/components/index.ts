import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AcceptPortfolioShareOutputSchema = z
  .object({})
  .meta({ ref: 'AcceptPortfolioShareOutput' })

export type AcceptPortfolioShareOutput = z.infer<typeof AcceptPortfolioShareOutputSchema>

export const AcceptLanguageSchema = z.string().max(100).meta({ ref: 'AcceptLanguage' })

export type AcceptLanguage = z.infer<typeof AcceptLanguageSchema>

export const IdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\-]*/)
  .min(1)
  .max(100)
  .meta({ ref: 'Id' })

export type Id = z.infer<typeof IdSchema>

export const PortfolioShareTypeSchema = z
  .enum(['IMPORTED', 'AWS_SERVICECATALOG', 'AWS_ORGANIZATIONS'])
  .meta({ ref: 'PortfolioShareType' })

export type PortfolioShareType = z.infer<typeof PortfolioShareTypeSchema>

export const AcceptPortfolioShareInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PortfolioId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The portfolio identifier.' }),
    ),
    PortfolioShareType: z
      .intersection(
        PortfolioShareTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of shared portfolios to accept. The default is to accept imported portfolios.</p> <ul> <li> <p> <code>AWS_ORGANIZATIONS</code> - Accept portfolios shared by the management account of your organization.</p> </li> <li> <p> <code>IMPORTED</code> - Accept imported portfolios.</p> </li> <li> <p> <code>AWS_SERVICECATALOG</code> - Not supported. (Throws ResourceNotFoundException.)</p> </li> </ul> <p>For example, <code>aws servicecatalog accept-portfolio-share --portfolio-id "port-2qwzkwxt3y5fk" --portfolio-share-type AWS_ORGANIZATIONS</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AcceptPortfolioShareInput' })

export type AcceptPortfolioShareInput = z.infer<typeof AcceptPortfolioShareInputSchema>

export const InvalidParametersExceptionSchema = z.any().meta({ ref: 'InvalidParametersException' })

export type InvalidParametersException = z.infer<typeof InvalidParametersExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const AssociateBudgetWithResourceOutputSchema = z
  .object({})
  .meta({ ref: 'AssociateBudgetWithResourceOutput' })

export type AssociateBudgetWithResourceOutput = z.infer<
  typeof AssociateBudgetWithResourceOutputSchema
>

export const BudgetNameSchema = z.string().min(1).max(100).meta({ ref: 'BudgetName' })

export type BudgetName = z.infer<typeof BudgetNameSchema>

export const AssociateBudgetWithResourceInputSchema = z
  .object({
    BudgetName: z.intersection(
      BudgetNameSchema,
      z.any().meta({ description: 'The name of the budget you want to associate.' }),
    ),
    ResourceId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({ description: ' The resource identifier. Either a portfolio-id or a product-id.' }),
    ),
  })
  .meta({ ref: 'AssociateBudgetWithResourceInput' })

export type AssociateBudgetWithResourceInput = z.infer<
  typeof AssociateBudgetWithResourceInputSchema
>

export const DuplicateResourceExceptionSchema = z.any().meta({ ref: 'DuplicateResourceException' })

export type DuplicateResourceException = z.infer<typeof DuplicateResourceExceptionSchema>

export const AssociatePrincipalWithPortfolioOutputSchema = z
  .object({})
  .meta({ ref: 'AssociatePrincipalWithPortfolioOutput' })

export type AssociatePrincipalWithPortfolioOutput = z.infer<
  typeof AssociatePrincipalWithPortfolioOutputSchema
>

export const PrincipalARNSchema = z.string().min(1).max(1000).meta({ ref: 'PrincipalARN' })

export type PrincipalARN = z.infer<typeof PrincipalARNSchema>

export const PrincipalTypeSchema = z.enum(['IAM', 'IAM_PATTERN']).meta({ ref: 'PrincipalType' })

export type PrincipalType = z.infer<typeof PrincipalTypeSchema>

export const AssociatePrincipalWithPortfolioInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PortfolioId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The portfolio identifier.' }),
    ),
    PrincipalARN: z.intersection(
      PrincipalARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the principal (user, role, or group). This field allows an ARN with no <code>accountID</code> if <code>PrincipalType</code> is <code>IAM_PATTERN</code>. </p> <p>You can associate multiple <code>IAM</code> patterns even if the account has no principal with that name. This is useful in Principal Name Sharing if you want to share a principal without creating it in the account that owns the portfolio. </p>',
        }),
    ),
    PrincipalType: z.intersection(
      PrincipalTypeSchema,
      z
        .any()
        .meta({
          description:
            'The principal type. The supported value is <code>IAM</code> if you use a fully defined ARN, or <code>IAM_PATTERN</code> if you use an ARN with no <code>accountID</code>. ',
        }),
    ),
  })
  .meta({ ref: 'AssociatePrincipalWithPortfolioInput' })

export type AssociatePrincipalWithPortfolioInput = z.infer<
  typeof AssociatePrincipalWithPortfolioInputSchema
>

export const AssociateProductWithPortfolioOutputSchema = z
  .object({})
  .meta({ ref: 'AssociateProductWithPortfolioOutput' })

export type AssociateProductWithPortfolioOutput = z.infer<
  typeof AssociateProductWithPortfolioOutputSchema
>

export const AssociateProductWithPortfolioInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProductId: z.intersection(IdSchema, z.any().meta({ description: 'The product identifier.' })),
    PortfolioId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The portfolio identifier.' }),
    ),
    SourcePortfolioId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The identifier of the source portfolio.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AssociateProductWithPortfolioInput' })

export type AssociateProductWithPortfolioInput = z.infer<
  typeof AssociateProductWithPortfolioInputSchema
>

export const AssociateServiceActionWithProvisioningArtifactOutputSchema = z
  .object({})
  .meta({ ref: 'AssociateServiceActionWithProvisioningArtifactOutput' })

export type AssociateServiceActionWithProvisioningArtifactOutput = z.infer<
  typeof AssociateServiceActionWithProvisioningArtifactOutputSchema
>

export const AssociateServiceActionWithProvisioningArtifactInputSchema = z
  .object({
    ProductId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
        }),
    ),
    ProvisioningArtifactId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
        }),
    ),
    ServiceActionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
        }),
    ),
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AssociateServiceActionWithProvisioningArtifactInput' })

export type AssociateServiceActionWithProvisioningArtifactInput = z.infer<
  typeof AssociateServiceActionWithProvisioningArtifactInputSchema
>

export const AssociateTagOptionWithResourceOutputSchema = z
  .object({})
  .meta({ ref: 'AssociateTagOptionWithResourceOutput' })

export type AssociateTagOptionWithResourceOutput = z.infer<
  typeof AssociateTagOptionWithResourceOutputSchema
>

export const ResourceIdSchema = z.string().meta({ ref: 'ResourceId' })

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const TagOptionIdSchema = z.string().min(1).max(100).meta({ ref: 'TagOptionId' })

export type TagOptionId = z.infer<typeof TagOptionIdSchema>

export const AssociateTagOptionWithResourceInputSchema = z
  .object({
    ResourceId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The resource identifier.' }),
    ),
    TagOptionId: z.intersection(
      TagOptionIdSchema,
      z.any().meta({ description: 'The TagOption identifier.' }),
    ),
  })
  .meta({ ref: 'AssociateTagOptionWithResourceInput' })

export type AssociateTagOptionWithResourceInput = z.infer<
  typeof AssociateTagOptionWithResourceInputSchema
>

export const TagOptionNotMigratedExceptionSchema = z
  .any()
  .meta({ ref: 'TagOptionNotMigratedException' })

export type TagOptionNotMigratedException = z.infer<typeof TagOptionNotMigratedExceptionSchema>

export const InvalidStateExceptionSchema = z.any().meta({ ref: 'InvalidStateException' })

export type InvalidStateException = z.infer<typeof InvalidStateExceptionSchema>

export const ServiceActionAssociationErrorCodeSchema = z
  .enum([
    'DUPLICATE_RESOURCE',
    'INTERNAL_FAILURE',
    'LIMIT_EXCEEDED',
    'RESOURCE_NOT_FOUND',
    'THROTTLING',
    'INVALID_PARAMETER',
  ])
  .meta({ ref: 'ServiceActionAssociationErrorCode' })

export type ServiceActionAssociationErrorCode = z.infer<
  typeof ServiceActionAssociationErrorCodeSchema
>

export const ServiceActionAssociationErrorMessageSchema = z
  .string()
  .min(1)
  .max(1024)
  .meta({ ref: 'ServiceActionAssociationErrorMessage' })

export type ServiceActionAssociationErrorMessage = z.infer<
  typeof ServiceActionAssociationErrorMessageSchema
>

export const FailedServiceActionAssociationSchema = z
  .object({
    ServiceActionId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
          }),
      )
      .exactOptional(),
    ProductId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description: 'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
          }),
      )
      .exactOptional(),
    ProvisioningArtifactId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
          }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ServiceActionAssociationErrorCodeSchema,
        z.any().meta({ description: 'The error code. Valid values are listed below.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ServiceActionAssociationErrorMessageSchema,
        z.any().meta({ description: 'A text description of the error.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object containing information about the error, along with identifying information about the self-service action and its associations.',
  })
  .meta({ ref: 'FailedServiceActionAssociation' })

export type FailedServiceActionAssociation = z.infer<typeof FailedServiceActionAssociationSchema>

export const FailedServiceActionAssociationsSchema = z
  .array(FailedServiceActionAssociationSchema)
  .max(50)
  .meta({ ref: 'FailedServiceActionAssociations' })

export type FailedServiceActionAssociations = z.infer<typeof FailedServiceActionAssociationsSchema>

export const BatchAssociateServiceActionWithProvisioningArtifactOutputSchema = z
  .object({
    FailedServiceActionAssociations: z
      .intersection(
        FailedServiceActionAssociationsSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains a list of errors, along with information to help you identify the self-service action.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchAssociateServiceActionWithProvisioningArtifactOutput' })

export type BatchAssociateServiceActionWithProvisioningArtifactOutput = z.infer<
  typeof BatchAssociateServiceActionWithProvisioningArtifactOutputSchema
>

export const ServiceActionAssociationSchema = z
  .object({
    ServiceActionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
        }),
    ),
    ProductId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
        }),
    ),
    ProvisioningArtifactId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
        }),
    ),
  })
  .meta({
    description:
      'A self-service action association consisting of the Action ID, the Product ID, and the Provisioning Artifact ID.',
  })
  .meta({ ref: 'ServiceActionAssociation' })

export type ServiceActionAssociation = z.infer<typeof ServiceActionAssociationSchema>

export const ServiceActionAssociationsSchema = z
  .array(ServiceActionAssociationSchema)
  .min(1)
  .max(50)
  .meta({ ref: 'ServiceActionAssociations' })

export type ServiceActionAssociations = z.infer<typeof ServiceActionAssociationsSchema>

export const BatchAssociateServiceActionWithProvisioningArtifactInputSchema = z
  .object({
    ServiceActionAssociations: z.intersection(
      ServiceActionAssociationsSchema,
      z
        .any()
        .meta({
          description:
            'One or more associations, each consisting of the Action ID, the Product ID, and the Provisioning Artifact ID.',
        }),
    ),
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchAssociateServiceActionWithProvisioningArtifactInput' })

export type BatchAssociateServiceActionWithProvisioningArtifactInput = z.infer<
  typeof BatchAssociateServiceActionWithProvisioningArtifactInputSchema
>

export const BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema = z
  .object({
    FailedServiceActionAssociations: z
      .intersection(
        FailedServiceActionAssociationsSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains a list of errors, along with information to help you identify the self-service action.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchDisassociateServiceActionFromProvisioningArtifactOutput' })

export type BatchDisassociateServiceActionFromProvisioningArtifactOutput = z.infer<
  typeof BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema
>

export const BatchDisassociateServiceActionFromProvisioningArtifactInputSchema = z
  .object({
    ServiceActionAssociations: z.intersection(
      ServiceActionAssociationsSchema,
      z
        .any()
        .meta({
          description:
            'One or more associations, each consisting of the Action ID, the Product ID, and the Provisioning Artifact ID.',
        }),
    ),
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchDisassociateServiceActionFromProvisioningArtifactInput' })

export type BatchDisassociateServiceActionFromProvisioningArtifactInput = z.infer<
  typeof BatchDisassociateServiceActionFromProvisioningArtifactInputSchema
>

export const CopyProductOutputSchema = z
  .object({
    CopyProductToken: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The token to use to track the progress of the operation.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CopyProductOutput' })

export type CopyProductOutput = z.infer<typeof CopyProductOutputSchema>

export const ProductArnSchema = z
  .string()
  .regex(
    /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
  )
  .min(1)
  .max(1224)
  .meta({ ref: 'ProductArn' })

export type ProductArn = z.infer<typeof ProductArnSchema>

export const ProductViewNameSchema = z.string().max(8191).meta({ ref: 'ProductViewName' })

export type ProductViewName = z.infer<typeof ProductViewNameSchema>

export const ProvisioningArtifactPropertyValueSchema = z
  .string()
  .meta({ ref: 'ProvisioningArtifactPropertyValue' })

export type ProvisioningArtifactPropertyValue = z.infer<
  typeof ProvisioningArtifactPropertyValueSchema
>

export const SourceProvisioningArtifactPropertiesMapSchema = z
  .record(z.string(), ProvisioningArtifactPropertyValueSchema)
  .meta({ ref: 'SourceProvisioningArtifactPropertiesMap' })

export type SourceProvisioningArtifactPropertiesMap = z.infer<
  typeof SourceProvisioningArtifactPropertiesMapSchema
>

export const SourceProvisioningArtifactPropertiesSchema = z
  .array(SourceProvisioningArtifactPropertiesMapSchema)
  .meta({ ref: 'SourceProvisioningArtifactProperties' })

export type SourceProvisioningArtifactProperties = z.infer<
  typeof SourceProvisioningArtifactPropertiesSchema
>

export const CopyOptionSchema = z.literal('CopyTags').meta({ ref: 'CopyOption' })

export type CopyOption = z.infer<typeof CopyOptionSchema>

export const CopyOptionsSchema = z.array(CopyOptionSchema).meta({ ref: 'CopyOptions' })

export type CopyOptions = z.infer<typeof CopyOptionsSchema>

export const IdempotencyTokenSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .min(1)
  .max(128)
  .meta({ ref: 'IdempotencyToken' })

export type IdempotencyToken = z.infer<typeof IdempotencyTokenSchema>

export const CopyProductInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    SourceProductArn: z.intersection(
      ProductArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the source product.' }),
    ),
    TargetProductId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the target product. By default, a new product is created.',
          }),
      )
      .exactOptional(),
    TargetProductName: z
      .intersection(
        ProductViewNameSchema,
        z
          .any()
          .meta({
            description:
              'A name for the target product. The default is the name of the source product.',
          }),
      )
      .exactOptional(),
    SourceProvisioningArtifactIdentifiers: z
      .intersection(
        SourceProvisioningArtifactPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'The identifiers of the provisioning artifacts (also known as versions) of the product to copy. By default, all provisioning artifacts are copied.',
          }),
      )
      .exactOptional(),
    CopyOptions: z
      .intersection(
        CopyOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The copy options. If the value is <code>CopyTags</code>, the tags from the source product are copied to the target product.',
          }),
      )
      .exactOptional(),
    IdempotencyToken: z.intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request. ',
        }),
    ),
  })
  .meta({ ref: 'CopyProductInput' })

export type CopyProductInput = z.infer<typeof CopyProductInputSchema>

export const ConstraintTypeSchema = z.string().min(1).max(1024).meta({ ref: 'ConstraintType' })

export type ConstraintType = z.infer<typeof ConstraintTypeSchema>

export const ConstraintDescriptionSchema = z
  .string()
  .max(2000)
  .meta({ ref: 'ConstraintDescription' })

export type ConstraintDescription = z.infer<typeof ConstraintDescriptionSchema>

export const AccountIdSchema = z
  .string()
  .regex(/^[0-9]{12}$/)
  .meta({ ref: 'AccountId' })

export type AccountId = z.infer<typeof AccountIdSchema>

export const ConstraintDetailSchema = z
  .object({
    ConstraintId: z
      .intersection(IdSchema, z.any().meta({ description: 'The identifier of the constraint.' }))
      .exactOptional(),
    Type: z
      .intersection(
        ConstraintTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of constraint.</p> <ul> <li> <p> <code>LAUNCH</code> </p> </li> <li> <p> <code>NOTIFICATION</code> </p> </li> <li> <p>STACKSET</p> </li> <li> <p> <code>TEMPLATE</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ConstraintDescriptionSchema,
        z.any().meta({ description: 'The description of the constraint.' }),
      )
      .exactOptional(),
    Owner: z
      .intersection(AccountIdSchema, z.any().meta({ description: 'The owner of the constraint.' }))
      .exactOptional(),
    ProductId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the product the constraint applies to. Note that a constraint applies to a specific instance of a product within a certain portfolio.',
          }),
      )
      .exactOptional(),
    PortfolioId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the portfolio the product resides in. The constraint applies only to the instance of the product that lives within this portfolio.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a constraint.' })
  .meta({ ref: 'ConstraintDetail' })

export type ConstraintDetail = z.infer<typeof ConstraintDetailSchema>

export const ConstraintParametersSchema = z.string().meta({ ref: 'ConstraintParameters' })

export type ConstraintParameters = z.infer<typeof ConstraintParametersSchema>

export const StatusSchema = z.enum(['AVAILABLE', 'CREATING', 'FAILED']).meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const CreateConstraintOutputSchema = z
  .object({
    ConstraintDetail: z
      .intersection(
        ConstraintDetailSchema,
        z.any().meta({ description: 'Information about the constraint.' }),
      )
      .exactOptional(),
    ConstraintParameters: z
      .intersection(
        ConstraintParametersSchema,
        z.any().meta({ description: 'The constraint parameters.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z.any().meta({ description: 'The status of the current request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateConstraintOutput' })

export type CreateConstraintOutput = z.infer<typeof CreateConstraintOutputSchema>

export const CreateConstraintInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PortfolioId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The portfolio identifier.' }),
    ),
    ProductId: z.intersection(IdSchema, z.any().meta({ description: 'The product identifier.' })),
    Parameters: z.intersection(
      ConstraintParametersSchema,
      z
        .any()
        .meta({
          description:
            '<p>The constraint parameters, in JSON format. The syntax depends on the constraint type as follows:</p> <dl> <dt>LAUNCH</dt> <dd> <p>You are required to specify either the <code>RoleArn</code> or the <code>LocalRoleName</code> but can\'t use both.</p> <p>Specify the <code>RoleArn</code> property as follows:</p> <p> <code>{"RoleArn" : "arn:aws:iam::123456789012:role/LaunchRole"}</code> </p> <p>Specify the <code>LocalRoleName</code> property as follows:</p> <p> <code>{"LocalRoleName": "SCBasicLaunchRole"}</code> </p> <p>If you specify the <code>LocalRoleName</code> property, when an account uses the launch constraint, the IAM role with that name in the account will be used. This allows launch-role constraints to be account-agnostic so the administrator can create fewer resources per shared account.</p> <note> <p>The given role name must exist in the account used to create the launch constraint and the account of the user who launches a product with this launch constraint.</p> </note> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>LAUNCH</code> constraint on a product and portfolio.</p> </dd> <dt>NOTIFICATION</dt> <dd> <p>Specify the <code>NotificationArns</code> property as follows:</p> <p> <code>{"NotificationArns" : ["arn:aws:sns:us-east-1:123456789012:Topic"]}</code> </p> </dd> <dt>RESOURCE_UPDATE</dt> <dd> <p>Specify the <code>TagUpdatesOnProvisionedProduct</code> property as follows:</p> <p> <code>{"Version":"2.0","Properties":{"TagUpdateOnProvisionedProduct":"String"}}</code> </p> <p>The <code>TagUpdatesOnProvisionedProduct</code> property accepts a string value of <code>ALLOWED</code> or <code>NOT_ALLOWED</code>.</p> </dd> <dt>STACKSET</dt> <dd> <p>Specify the <code>Parameters</code> property as follows:</p> <p> <code>{"Version": "String", "Properties": {"AccountList": [ "String" ], "RegionList": [ "String" ], "AdminRole": "String", "ExecutionRole": "String"}}</code> </p> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>STACKSET</code> constraint on a product and portfolio.</p> <p>Products with a <code>STACKSET</code> constraint will launch an CloudFormation stack set.</p> </dd> <dt>TEMPLATE</dt> <dd> <p>Specify the <code>Rules</code> property. For more information, see <a href="http://docs.aws.amazon.com/servicecatalog/latest/adminguide/reference-template_constraint_rules.html">Template Constraint Rules</a>.</p> </dd> </dl>',
        }),
    ),
    Type: z.intersection(
      ConstraintTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of constraint.</p> <ul> <li> <p> <code>LAUNCH</code> </p> </li> <li> <p> <code>NOTIFICATION</code> </p> </li> <li> <p> <code>RESOURCE_UPDATE</code> </p> </li> <li> <p> <code>STACKSET</code> </p> </li> <li> <p> <code>TEMPLATE</code> </p> </li> </ul>',
        }),
    ),
    Description: z
      .intersection(
        ConstraintDescriptionSchema,
        z.any().meta({ description: 'The description of the constraint.' }),
      )
      .exactOptional(),
    IdempotencyToken: z.intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
        }),
    ),
  })
  .meta({ ref: 'CreateConstraintInput' })

export type CreateConstraintInput = z.infer<typeof CreateConstraintInputSchema>

export const ResourceARNSchema = z.string().min(1).max(150).meta({ ref: 'ResourceARN' })

export type ResourceARN = z.infer<typeof ResourceARNSchema>

export const PortfolioDisplayNameSchema = z
  .string()
  .min(1)
  .max(100)
  .meta({ ref: 'PortfolioDisplayName' })

export type PortfolioDisplayName = z.infer<typeof PortfolioDisplayNameSchema>

export const PortfolioDescriptionSchema = z.string().max(2000).meta({ ref: 'PortfolioDescription' })

export type PortfolioDescription = z.infer<typeof PortfolioDescriptionSchema>

export const CreationTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'CreationTime' })

export type CreationTime = z.infer<typeof CreationTimeSchema>

export const ProviderNameSchema = z.string().min(1).max(50).meta({ ref: 'ProviderName' })

export type ProviderName = z.infer<typeof ProviderNameSchema>

export const PortfolioDetailSchema = z
  .object({
    Id: z
      .intersection(IdSchema, z.any().meta({ description: 'The portfolio identifier.' }))
      .exactOptional(),
    ARN: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: 'The ARN assigned to the portfolio.' }),
      )
      .exactOptional(),
    DisplayName: z
      .intersection(
        PortfolioDisplayNameSchema,
        z.any().meta({ description: 'The name to use for display purposes.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        PortfolioDescriptionSchema,
        z.any().meta({ description: 'The description of the portfolio.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        CreationTimeSchema,
        z.any().meta({ description: 'The UTC time stamp of the creation time.' }),
      )
      .exactOptional(),
    ProviderName: z
      .intersection(
        ProviderNameSchema,
        z.any().meta({ description: 'The name of the portfolio provider.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a portfolio.' })
  .meta({ ref: 'PortfolioDetail' })

export type PortfolioDetail = z.infer<typeof PortfolioDetailSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(256)
  .meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: 'The tag key.' })),
    Value: z.intersection(TagValueSchema, z.any().meta({ description: 'The value for this key.' })),
  })
  .meta({
    description:
      'Information about a tag. A tag is a key-value pair. Tags are propagated to the resources created when provisioning a product.',
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagsSchema = z.array(TagSchema).max(50).meta({ ref: 'Tags' })

export type Tags = z.infer<typeof TagsSchema>

export const CreatePortfolioOutputSchema = z
  .object({
    PortfolioDetail: z
      .intersection(
        PortfolioDetailSchema,
        z.any().meta({ description: 'Information about the portfolio.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Information about the tags associated with the portfolio.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreatePortfolioOutput' })

export type CreatePortfolioOutput = z.infer<typeof CreatePortfolioOutputSchema>

export const AddTagsSchema = z.array(TagSchema).max(20).meta({ ref: 'AddTags' })

export type AddTags = z.infer<typeof AddTagsSchema>

export const CreatePortfolioInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DisplayName: z.intersection(
      PortfolioDisplayNameSchema,
      z.any().meta({ description: 'The name to use for display purposes.' }),
    ),
    Description: z
      .intersection(
        PortfolioDescriptionSchema,
        z.any().meta({ description: 'The description of the portfolio.' }),
      )
      .exactOptional(),
    ProviderName: z.intersection(
      ProviderNameSchema,
      z.any().meta({ description: 'The name of the portfolio provider.' }),
    ),
    Tags: z
      .intersection(AddTagsSchema, z.any().meta({ description: 'One or more tags.' }))
      .exactOptional(),
    IdempotencyToken: z.intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
        }),
    ),
  })
  .meta({ ref: 'CreatePortfolioInput' })

export type CreatePortfolioInput = z.infer<typeof CreatePortfolioInputSchema>

export const CreatePortfolioShareOutputSchema = z
  .object({
    PortfolioShareToken: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The portfolio shares a unique identifier that only returns if the portfolio is shared to an organization node.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreatePortfolioShareOutput' })

export type CreatePortfolioShareOutput = z.infer<typeof CreatePortfolioShareOutputSchema>

export const OrganizationNodeTypeSchema = z
  .enum(['ORGANIZATION', 'ORGANIZATIONAL_UNIT', 'ACCOUNT'])
  .meta({ ref: 'OrganizationNodeType' })

export type OrganizationNodeType = z.infer<typeof OrganizationNodeTypeSchema>

export const OrganizationNodeValueSchema = z
  .string()
  .regex(
    /(^[0-9]{12}$)|(^arn:aws:organizations::\d{12}:organization\/o-[a-z0-9]{10,32})|(^o-[a-z0-9]{10,32}$)|(^arn:aws:organizations::\d{12}:ou\/o-[a-z0-9]{10,32}\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}$)|(^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$)/,
  )
  .meta({ ref: 'OrganizationNodeValue' })

export type OrganizationNodeValue = z.infer<typeof OrganizationNodeValueSchema>

export const OrganizationNodeSchema = z
  .object({
    Type: z
      .intersection(
        OrganizationNodeTypeSchema,
        z.any().meta({ description: 'The organization node type.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        OrganizationNodeValueSchema,
        z.any().meta({ description: 'The identifier of the organization node.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the organization node.' })
  .meta({ ref: 'OrganizationNode' })

export type OrganizationNode = z.infer<typeof OrganizationNodeSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const CreatePortfolioShareInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PortfolioId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The portfolio identifier.' }),
    ),
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID. For example, <code>123456789012</code>.',
          }),
      )
      .exactOptional(),
    OrganizationNode: z
      .intersection(
        OrganizationNodeSchema,
        z
          .any()
          .meta({
            description:
              'The organization node to whom you are going to share. When you pass <code>OrganizationNode</code>, it creates <code>PortfolioShare</code> for all of the Amazon Web Services accounts that are associated to the <code>OrganizationNode</code>. The output returns a <code>PortfolioShareToken</code>, which enables the administrator to monitor the status of the <code>PortfolioShare</code> creation process.',
          }),
      )
      .exactOptional(),
    ShareTagOptions: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Enables or disables <code>TagOptions </code> sharing when creating the portfolio share. If this flag is not provided, TagOptions sharing is disabled.',
          }),
      )
      .exactOptional(),
    SharePrincipals: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Enables or disables <code>Principal</code> sharing when creating the portfolio share. If this flag is not provided, principal sharing is disabled. </p> <p>When you enable Principal Name Sharing for a portfolio share, the share recipient account end users with a principal that matches any of the associated IAM patterns can provision products from the portfolio. Once shared, the share recipient can view associations of <code>PrincipalType</code>: <code>IAM_PATTERN</code> on their portfolio. You can create the principals in the recipient account before or after creating the share. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreatePortfolioShareInput' })

export type CreatePortfolioShareInput = z.infer<typeof CreatePortfolioShareInputSchema>

export const OperationNotSupportedExceptionSchema = z
  .any()
  .meta({ ref: 'OperationNotSupportedException' })

export type OperationNotSupportedException = z.infer<typeof OperationNotSupportedExceptionSchema>

export const ProductViewOwnerSchema = z.string().max(8191).meta({ ref: 'ProductViewOwner' })

export type ProductViewOwner = z.infer<typeof ProductViewOwnerSchema>

export const ProductViewShortDescriptionSchema = z
  .string()
  .max(8191)
  .meta({ ref: 'ProductViewShortDescription' })

export type ProductViewShortDescription = z.infer<typeof ProductViewShortDescriptionSchema>

export const ProductTypeSchema = z
  .enum(['CLOUD_FORMATION_TEMPLATE', 'MARKETPLACE', 'TERRAFORM_OPEN_SOURCE'])
  .meta({ ref: 'ProductType' })

export type ProductType = z.infer<typeof ProductTypeSchema>

export const ProductViewDistributorSchema = z.string().meta({ ref: 'ProductViewDistributor' })

export type ProductViewDistributor = z.infer<typeof ProductViewDistributorSchema>

export const HasDefaultPathSchema = z.boolean().meta({ ref: 'HasDefaultPath' })

export type HasDefaultPath = z.infer<typeof HasDefaultPathSchema>

export const SupportEmailSchema = z.string().max(254).meta({ ref: 'SupportEmail' })

export type SupportEmail = z.infer<typeof SupportEmailSchema>

export const SupportDescriptionSchema = z.string().max(8191).meta({ ref: 'SupportDescription' })

export type SupportDescription = z.infer<typeof SupportDescriptionSchema>

export const SupportUrlSchema = z.string().max(2083).meta({ ref: 'SupportUrl' })

export type SupportUrl = z.infer<typeof SupportUrlSchema>

export const ProductViewSummarySchema = z
  .object({
    Id: z
      .intersection(IdSchema, z.any().meta({ description: 'The product view identifier.' }))
      .exactOptional(),
    ProductId: z
      .intersection(IdSchema, z.any().meta({ description: 'The product identifier.' }))
      .exactOptional(),
    Name: z
      .intersection(
        ProductViewNameSchema,
        z.any().meta({ description: 'The name of the product.' }),
      )
      .exactOptional(),
    Owner: z
      .intersection(
        ProductViewOwnerSchema,
        z
          .any()
          .meta({
            description:
              'The owner of the product. Contact the product administrator for the significance of this value.',
          }),
      )
      .exactOptional(),
    ShortDescription: z
      .intersection(
        ProductViewShortDescriptionSchema,
        z.any().meta({ description: 'Short description of the product.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ProductTypeSchema,
        z
          .any()
          .meta({
            description:
              'The product type. Contact the product administrator for the significance of this value. If this value is <code>MARKETPLACE</code>, the product was created by Amazon Web Services Marketplace.',
          }),
      )
      .exactOptional(),
    Distributor: z
      .intersection(
        ProductViewDistributorSchema,
        z
          .any()
          .meta({
            description:
              'The distributor of the product. Contact the product administrator for the significance of this value.',
          }),
      )
      .exactOptional(),
    HasDefaultPath: z
      .intersection(
        HasDefaultPathSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the product has a default path. If the product does not have a default path, call <a>ListLaunchPaths</a> to disambiguate between paths. Otherwise, <a>ListLaunchPaths</a> is not required, and the output of <a>ProductViewSummary</a> can be used directly with <a>DescribeProvisioningParameters</a>.',
          }),
      )
      .exactOptional(),
    SupportEmail: z
      .intersection(
        SupportEmailSchema,
        z
          .any()
          .meta({
            description: 'The email contact information to obtain support for this Product.',
          }),
      )
      .exactOptional(),
    SupportDescription: z
      .intersection(
        SupportDescriptionSchema,
        z.any().meta({ description: 'The description of the support for this Product.' }),
      )
      .exactOptional(),
    SupportUrl: z
      .intersection(
        SupportUrlSchema,
        z.any().meta({ description: 'The URL information to obtain support for this Product.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about a product view.' })
  .meta({ ref: 'ProductViewSummary' })

export type ProductViewSummary = z.infer<typeof ProductViewSummarySchema>

export const CreatedTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'CreatedTime' })

export type CreatedTime = z.infer<typeof CreatedTimeSchema>

export const SourceTypeSchema = z.literal('CODESTAR').meta({ ref: 'SourceType' })

export type SourceType = z.infer<typeof SourceTypeSchema>

export const CodeStarConnectionArnSchema = z
  .string()
  .regex(
    /arn:[a-z0-9][-.a-z0-9]{0,62}:codestar-connections:([a-z0-9][-.a-z0-9]{0,62})?:([a-z0-9][-.a-z0-9]{0,62})?:[^\/].{0,1023}$/,
  )
  .min(1)
  .max(1224)
  .meta({ ref: 'CodeStarConnectionArn' })

export type CodeStarConnectionArn = z.infer<typeof CodeStarConnectionArnSchema>

export const RepositorySchema = z.string().min(1).max(100).meta({ ref: 'Repository' })

export type Repository = z.infer<typeof RepositorySchema>

export const RepositoryBranchSchema = z.string().min(1).max(250).meta({ ref: 'RepositoryBranch' })

export type RepositoryBranch = z.infer<typeof RepositoryBranchSchema>

export const RepositoryArtifactPathSchema = z
  .string()
  .min(1)
  .max(4096)
  .meta({ ref: 'RepositoryArtifactPath' })

export type RepositoryArtifactPath = z.infer<typeof RepositoryArtifactPathSchema>

export const CodeStarParametersSchema = z
  .object({
    ConnectionArn: z.intersection(
      CodeStarConnectionArnSchema,
      z
        .any()
        .meta({
          description:
            'The CodeStar ARN, which is the connection between Service Catalog and the external repository.',
        }),
    ),
    Repository: z.intersection(
      RepositorySchema,
      z
        .any()
        .meta({
          description:
            'The specific repository where the product’s artifact-to-be-synced resides, formatted as "Account/Repo." ',
        }),
    ),
    Branch: z.intersection(
      RepositoryBranchSchema,
      z.any().meta({ description: 'The specific branch where the artifact resides. ' }),
    ),
    ArtifactPath: z.intersection(
      RepositoryArtifactPathSchema,
      z
        .any()
        .meta({
          description:
            'The absolute path wehre the artifact resides within the repo and branch, formatted as "folder/file.json." ',
        }),
    ),
  })
  .meta({
    description: 'The subtype containing details about the Codestar connection <code>Type</code>. ',
  })
  .meta({ ref: 'CodeStarParameters' })

export type CodeStarParameters = z.infer<typeof CodeStarParametersSchema>

export const SourceConnectionParametersSchema = z
  .object({
    CodeStar: z
      .intersection(
        CodeStarParametersSchema,
        z.any().meta({ description: 'Provides <code>ConnectionType</code> details.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides connection details.' })
  .meta({ ref: 'SourceConnectionParameters' })

export type SourceConnectionParameters = z.infer<typeof SourceConnectionParametersSchema>

export const LastSyncTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'LastSyncTime' })

export type LastSyncTime = z.infer<typeof LastSyncTimeSchema>

export const LastSyncStatusSchema = z.enum(['SUCCEEDED', 'FAILED']).meta({ ref: 'LastSyncStatus' })

export type LastSyncStatus = z.infer<typeof LastSyncStatusSchema>

export const LastSyncStatusMessageSchema = z.string().meta({ ref: 'LastSyncStatusMessage' })

export type LastSyncStatusMessage = z.infer<typeof LastSyncStatusMessageSchema>

export const LastSuccessfulSyncTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'LastSuccessfulSyncTime' })

export type LastSuccessfulSyncTime = z.infer<typeof LastSuccessfulSyncTimeSchema>

export const LastSyncSchema = z
  .object({
    LastSyncTime: z
      .intersection(
        LastSyncTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time of the last attempted sync from the repository to the Service Catalog product. ',
          }),
      )
      .exactOptional(),
    LastSyncStatus: z
      .intersection(
        LastSyncStatusSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the sync. Responses include <code>SUCCEEDED</code> or <code>FAILED</code>. ',
          }),
      )
      .exactOptional(),
    LastSyncStatusMessage: z
      .intersection(
        LastSyncStatusMessageSchema,
        z.any().meta({ description: "The sync's status message. " }),
      )
      .exactOptional(),
    LastSuccessfulSyncTime: z
      .intersection(
        LastSuccessfulSyncTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time of the latest successful sync from the source repo artifact to the Service Catalog product.',
          }),
      )
      .exactOptional(),
    LastSuccessfulSyncProvisioningArtifactId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The ProvisioningArtifactID of the ProvisioningArtifact created from the latest successful sync. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Provides details about the product's connection sync and contains the following sub-fields. </p> <ul> <li> <p> <code>LastSyncTime</code> </p> </li> <li> <p> <code>LastSyncStatus</code> </p> </li> <li> <p> <code>LastSyncStatusMessage</code> </p> </li> <li> <p> <code>LastSuccessfulSyncTime</code> </p> </li> <li> <p> <code>LastSuccessfulSyncProvisioningArtifactID</code> </p> </li> </ul>",
  })
  .meta({ ref: 'LastSync' })

export type LastSync = z.infer<typeof LastSyncSchema>

export const SourceConnectionDetailSchema = z
  .object({
    Type: z
      .intersection(
        SourceTypeSchema,
        z
          .any()
          .meta({
            description: 'The only supported <code>SourceConnection</code> type is Codestar.',
          }),
      )
      .exactOptional(),
    ConnectionParameters: z
      .intersection(
        SourceConnectionParametersSchema,
        z
          .any()
          .meta({
            description: 'The connection details based on the connection <code>Type</code>.',
          }),
      )
      .exactOptional(),
    LastSync: z
      .intersection(
        LastSyncSchema,
        z
          .any()
          .meta({
            description:
              "<p>Provides details about the product's connection sync and contains the following sub-fields. </p> <ul> <li> <p> <code>LastSyncTime</code> </p> </li> <li> <p> <code>LastSyncStatus</code> </p> </li> <li> <p> <code>LastSyncStatusMessage</code> </p> </li> <li> <p> <code>LastSuccessfulSyncTime</code> </p> </li> <li> <p> <code>LastSuccessfulSyncProvisioningArtifactID</code> </p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides details about the configured <code>SourceConnection</code>. ' })
  .meta({ ref: 'SourceConnectionDetail' })

export type SourceConnectionDetail = z.infer<typeof SourceConnectionDetailSchema>

export const ProductViewDetailSchema = z
  .object({
    ProductViewSummary: z
      .intersection(
        ProductViewSummarySchema,
        z.any().meta({ description: 'Summary information about the product view.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the product.</p> <ul> <li> <p> <code>AVAILABLE</code> - The product is ready for use.</p> </li> <li> <p> <code>CREATING</code> - Product creation has started; the product is not ready for use.</p> </li> <li> <p> <code>FAILED</code> - An action failed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProductARN: z
      .intersection(ResourceARNSchema, z.any().meta({ description: 'The ARN of the product.' }))
      .exactOptional(),
    CreatedTime: z
      .intersection(
        CreatedTimeSchema,
        z.any().meta({ description: 'The UTC time stamp of the creation time.' }),
      )
      .exactOptional(),
    SourceConnection: z
      .intersection(
        SourceConnectionDetailSchema,
        z
          .any()
          .meta({
            description:
              'A top level <code>ProductViewDetail</code> response containing details about the product’s connection. Service Catalog returns this field for the <code>CreateProduct</code>, <code>UpdateProduct</code>, <code>DescribeProductAsAdmin</code>, and <code>SearchProductAsAdmin</code> APIs. This response contains the same fields as the <code>ConnectionParameters</code> request, with the addition of the <code>LastSync</code> response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a product view.' })
  .meta({ ref: 'ProductViewDetail' })

export type ProductViewDetail = z.infer<typeof ProductViewDetailSchema>

export const ProvisioningArtifactNameSchema = z
  .string()
  .max(8192)
  .meta({ ref: 'ProvisioningArtifactName' })

export type ProvisioningArtifactName = z.infer<typeof ProvisioningArtifactNameSchema>

export const ProvisioningArtifactTypeSchema = z
  .enum(['CLOUD_FORMATION_TEMPLATE', 'MARKETPLACE_AMI', 'MARKETPLACE_CAR', 'TERRAFORM_OPEN_SOURCE'])
  .meta({ ref: 'ProvisioningArtifactType' })

export type ProvisioningArtifactType = z.infer<typeof ProvisioningArtifactTypeSchema>

export const ProvisioningArtifactActiveSchema = z
  .boolean()
  .meta({ ref: 'ProvisioningArtifactActive' })

export type ProvisioningArtifactActive = z.infer<typeof ProvisioningArtifactActiveSchema>

export const ProvisioningArtifactGuidanceSchema = z
  .enum(['DEFAULT', 'DEPRECATED'])
  .meta({ ref: 'ProvisioningArtifactGuidance' })

export type ProvisioningArtifactGuidance = z.infer<typeof ProvisioningArtifactGuidanceSchema>

export const SourceRevisionSchema = z.string().min(1).max(512).meta({ ref: 'SourceRevision' })

export type SourceRevision = z.infer<typeof SourceRevisionSchema>

export const ProvisioningArtifactDetailSchema = z
  .object({
    Id: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The identifier of the provisioning artifact.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ProvisioningArtifactNameSchema,
        z.any().meta({ description: 'The name of the provisioning artifact.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ProvisioningArtifactNameSchema,
        z.any().meta({ description: 'The description of the provisioning artifact.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ProvisioningArtifactTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of provisioning artifact.</p> <ul> <li> <p> <code>CLOUD_FORMATION_TEMPLATE</code> - CloudFormation template</p> </li> <li> <p> <code>MARKETPLACE_AMI</code> - Amazon Web Services Marketplace AMI</p> </li> <li> <p> <code>MARKETPLACE_CAR</code> - Amazon Web Services Marketplace Clusters and Amazon Web Services Resources</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        CreationTimeSchema,
        z.any().meta({ description: 'The UTC time stamp of the creation time.' }),
      )
      .exactOptional(),
    Active: z
      .intersection(
        ProvisioningArtifactActiveSchema,
        z.any().meta({ description: 'Indicates whether the product version is active.' }),
      )
      .exactOptional(),
    Guidance: z
      .intersection(
        ProvisioningArtifactGuidanceSchema,
        z
          .any()
          .meta({
            description:
              'Information set by the administrator to provide guidance to end users about which provisioning artifacts to use.',
          }),
      )
      .exactOptional(),
    SourceRevision: z
      .intersection(
        SourceRevisionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the revision of the external artifact that was used to automatically sync the Service Catalog product and create the provisioning artifact. Service Catalog includes this response parameter as a high level field to the existing <code>ProvisioningArtifactDetail</code> type, which is returned as part of the response for <code>CreateProduct</code>, <code>UpdateProduct</code>, <code>DescribeProductAsAdmin</code>, <code>DescribeProvisioningArtifact</code>, <code>ListProvisioningArtifact</code>, and <code>UpdateProvisioningArticat</code> APIs. </p> <p>This field only exists for Repo-Synced products. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a provisioning artifact (also known as a version) for a product.',
  })
  .meta({ ref: 'ProvisioningArtifactDetail' })

export type ProvisioningArtifactDetail = z.infer<typeof ProvisioningArtifactDetailSchema>

export const CreateProductOutputSchema = z
  .object({
    ProductViewDetail: z
      .intersection(
        ProductViewDetailSchema,
        z.any().meta({ description: 'Information about the product view.' }),
      )
      .exactOptional(),
    ProvisioningArtifactDetail: z
      .intersection(
        ProvisioningArtifactDetailSchema,
        z.any().meta({ description: 'Information about the provisioning artifact. ' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Information about the tags associated with the product.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateProductOutput' })

export type CreateProductOutput = z.infer<typeof CreateProductOutputSchema>

export const ProvisioningArtifactDescriptionSchema = z
  .string()
  .max(8192)
  .meta({ ref: 'ProvisioningArtifactDescription' })

export type ProvisioningArtifactDescription = z.infer<typeof ProvisioningArtifactDescriptionSchema>

export const ProvisioningArtifactInfoValueSchema = z
  .string()
  .meta({ ref: 'ProvisioningArtifactInfoValue' })

export type ProvisioningArtifactInfoValue = z.infer<typeof ProvisioningArtifactInfoValueSchema>

export const ProvisioningArtifactInfoSchema = z
  .record(z.string(), ProvisioningArtifactInfoValueSchema)
  .meta({ ref: 'ProvisioningArtifactInfo' })

export type ProvisioningArtifactInfo = z.infer<typeof ProvisioningArtifactInfoSchema>

export const DisableTemplateValidationSchema = z
  .boolean()
  .meta({ ref: 'DisableTemplateValidation' })

export type DisableTemplateValidation = z.infer<typeof DisableTemplateValidationSchema>

export const ProvisioningArtifactPropertiesSchema = z
  .object({
    Name: z
      .intersection(
        ProvisioningArtifactNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the provisioning artifact (for example, v1 v2beta). No spaces are allowed.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ProvisioningArtifactDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The description of the provisioning artifact, including how it differs from the previous provisioning artifact.',
          }),
      )
      .exactOptional(),
    Info: z
      .intersection(
        ProvisioningArtifactInfoSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify the template source with one of the following options, but not both. Keys accepted: [ <code>LoadTemplateFromURL</code>, <code>ImportFromPhysicalId</code> ]</p> <p>The URL of the CloudFormation template in Amazon S3 or GitHub in JSON format. Specify the URL in JSON format as follows:</p> <p> <code>"LoadTemplateFromURL": "https://s3.amazonaws.com/cf-templates-ozkq9d3hgiq2-us-east-1/..."</code> </p> <p> <code>ImportFromPhysicalId</code>: The physical id of the resource that contains the template. Currently only supports CloudFormation stack arn. Specify the physical id in JSON format as follows: <code>ImportFromPhysicalId: “arn:aws:cloudformation:[us-east-1]:[accountId]:stack/[StackName]/[resourceId]</code> </p>',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ProvisioningArtifactTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of provisioning artifact.</p> <ul> <li> <p> <code>CLOUD_FORMATION_TEMPLATE</code> - CloudFormation template</p> </li> <li> <p> <code>MARKETPLACE_AMI</code> - Amazon Web Services Marketplace AMI</p> </li> <li> <p> <code>MARKETPLACE_CAR</code> - Amazon Web Services Marketplace Clusters and Amazon Web Services Resources</p> </li> <li> <p> <code>TERRAFORM_OPEN_SOURCE</code> - Terraform open source configuration file</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DisableTemplateValidation: z
      .intersection(
        DisableTemplateValidationSchema,
        z
          .any()
          .meta({
            description:
              'If set to true, Service Catalog stops validating the specified provisioning artifact even if it is invalid.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a provisioning artifact (also known as a version) for a product.',
  })
  .meta({ ref: 'ProvisioningArtifactProperties' })

export type ProvisioningArtifactProperties = z.infer<typeof ProvisioningArtifactPropertiesSchema>

export const SourceConnectionSchema = z
  .object({
    Type: z
      .intersection(
        SourceTypeSchema,
        z
          .any()
          .meta({
            description: 'The only supported <code>SourceConnection</code> type is Codestar. ',
          }),
      )
      .exactOptional(),
    ConnectionParameters: z.intersection(
      SourceConnectionParametersSchema,
      z
        .any()
        .meta({
          description: 'The connection details based on the connection <code>Type</code>. ',
        }),
    ),
  })
  .meta({
    description:
      'A top level <code>ProductViewDetail</code> response containing details about the product’s connection. Service Catalog returns this field for the <code>CreateProduct</code>, <code>UpdateProduct</code>, <code>DescribeProductAsAdmin</code>, and <code>SearchProductAsAdmin</code> APIs. This response contains the same fields as the <code>ConnectionParameters</code> request, with the addition of the <code>LastSync</code> response.',
  })
  .meta({ ref: 'SourceConnection' })

export type SourceConnection = z.infer<typeof SourceConnectionSchema>

export const CreateProductInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      ProductViewNameSchema,
      z.any().meta({ description: 'The name of the product.' }),
    ),
    Owner: z.intersection(
      ProductViewOwnerSchema,
      z.any().meta({ description: 'The owner of the product.' }),
    ),
    Description: z
      .intersection(
        ProductViewShortDescriptionSchema,
        z.any().meta({ description: 'The description of the product.' }),
      )
      .exactOptional(),
    Distributor: z
      .intersection(
        ProductViewOwnerSchema,
        z.any().meta({ description: 'The distributor of the product.' }),
      )
      .exactOptional(),
    SupportDescription: z
      .intersection(
        SupportDescriptionSchema,
        z.any().meta({ description: 'The support information about the product.' }),
      )
      .exactOptional(),
    SupportEmail: z
      .intersection(
        SupportEmailSchema,
        z.any().meta({ description: 'The contact email for product support.' }),
      )
      .exactOptional(),
    SupportUrl: z
      .intersection(
        SupportUrlSchema,
        z
          .any()
          .meta({
            description:
              '<p>The contact URL for product support.</p> <p> <code>^https?:\\/\\// </code>/ is the pattern used to validate SupportUrl.</p>',
          }),
      )
      .exactOptional(),
    ProductType: z.intersection(
      ProductTypeSchema,
      z.any().meta({ description: 'The type of product.' }),
    ),
    Tags: z
      .intersection(AddTagsSchema, z.any().meta({ description: 'One or more tags.' }))
      .exactOptional(),
    ProvisioningArtifactParameters: z
      .intersection(
        ProvisioningArtifactPropertiesSchema,
        z.any().meta({ description: 'The configuration of the provisioning artifact. ' }),
      )
      .exactOptional(),
    IdempotencyToken: z.intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
        }),
    ),
    SourceConnection: z
      .intersection(
        SourceConnectionSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies connection details for the created product and syncs the product to the connection source artifact. This automatically manages the product's artifacts based on changes to the source. The <code>SourceConnection</code> parameter consists of the following sub-fields.</p> <ul> <li> <p> <code>Type</code> </p> </li> <li> <p> <code>ConnectionParamters</code> </p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateProductInput' })

export type CreateProductInput = z.infer<typeof CreateProductInputSchema>

export const ProvisionedProductPlanNameSchema = z
  .string()
  .meta({ ref: 'ProvisionedProductPlanName' })

export type ProvisionedProductPlanName = z.infer<typeof ProvisionedProductPlanNameSchema>

export const ProvisionedProductNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9._-]*/)
  .min(1)
  .max(128)
  .meta({ ref: 'ProvisionedProductName' })

export type ProvisionedProductName = z.infer<typeof ProvisionedProductNameSchema>

export const CreateProvisionedProductPlanOutputSchema = z
  .object({
    PlanName: z
      .intersection(
        ProvisionedProductPlanNameSchema,
        z.any().meta({ description: 'The name of the plan.' }),
      )
      .exactOptional(),
    PlanId: z
      .intersection(IdSchema, z.any().meta({ description: 'The plan identifier.' }))
      .exactOptional(),
    ProvisionProductId: z
      .intersection(IdSchema, z.any().meta({ description: 'The product identifier.' }))
      .exactOptional(),
    ProvisionedProductName: z
      .intersection(
        ProvisionedProductNameSchema,
        z.any().meta({ description: 'The user-friendly name of the provisioned product.' }),
      )
      .exactOptional(),
    ProvisioningArtifactId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The identifier of the provisioning artifact.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateProvisionedProductPlanOutput' })

export type CreateProvisionedProductPlanOutput = z.infer<
  typeof CreateProvisionedProductPlanOutputSchema
>

export const ProvisionedProductPlanTypeSchema = z
  .literal('CLOUDFORMATION')
  .meta({ ref: 'ProvisionedProductPlanType' })

export type ProvisionedProductPlanType = z.infer<typeof ProvisionedProductPlanTypeSchema>

export const NotificationArnSchema = z
  .string()
  .regex(
    /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
  )
  .min(1)
  .max(1224)
  .meta({ ref: 'NotificationArn' })

export type NotificationArn = z.infer<typeof NotificationArnSchema>

export const NotificationArnsSchema = z
  .array(NotificationArnSchema)
  .max(5)
  .meta({ ref: 'NotificationArns' })

export type NotificationArns = z.infer<typeof NotificationArnsSchema>

export const ParameterKeySchema = z.string().min(1).max(1000).meta({ ref: 'ParameterKey' })

export type ParameterKey = z.infer<typeof ParameterKeySchema>

export const ParameterValueSchema = z.string().max(4096).meta({ ref: 'ParameterValue' })

export type ParameterValue = z.infer<typeof ParameterValueSchema>

export const UsePreviousValueSchema = z.boolean().meta({ ref: 'UsePreviousValue' })

export type UsePreviousValue = z.infer<typeof UsePreviousValueSchema>

export const UpdateProvisioningParameterSchema = z
  .object({
    Key: z
      .intersection(ParameterKeySchema, z.any().meta({ description: 'The parameter key.' }))
      .exactOptional(),
    Value: z
      .intersection(ParameterValueSchema, z.any().meta({ description: 'The parameter value.' }))
      .exactOptional(),
    UsePreviousValue: z
      .intersection(
        UsePreviousValueSchema,
        z
          .any()
          .meta({
            description:
              'If set to true, <code>Value</code> is ignored and the previous parameter value is kept.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The parameter key-value pair used to update a provisioned product.' })
  .meta({ ref: 'UpdateProvisioningParameter' })

export type UpdateProvisioningParameter = z.infer<typeof UpdateProvisioningParameterSchema>

export const UpdateProvisioningParametersSchema = z
  .array(UpdateProvisioningParameterSchema)
  .meta({ ref: 'UpdateProvisioningParameters' })

export type UpdateProvisioningParameters = z.infer<typeof UpdateProvisioningParametersSchema>

export const CreateProvisionedProductPlanInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PlanName: z.intersection(
      ProvisionedProductPlanNameSchema,
      z.any().meta({ description: 'The name of the plan.' }),
    ),
    PlanType: z.intersection(
      ProvisionedProductPlanTypeSchema,
      z.any().meta({ description: 'The plan type.' }),
    ),
    NotificationArns: z
      .intersection(
        NotificationArnsSchema,
        z
          .any()
          .meta({
            description:
              'Passed to CloudFormation. The SNS topic ARNs to which to publish stack-related events.',
          }),
      )
      .exactOptional(),
    PathId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>.',
          }),
      )
      .exactOptional(),
    ProductId: z.intersection(IdSchema, z.any().meta({ description: 'The product identifier.' })),
    ProvisionedProductName: z.intersection(
      ProvisionedProductNameSchema,
      z
        .any()
        .meta({
          description:
            'A user-friendly name for the provisioned product. This value must be unique for the Amazon Web Services account and cannot be updated after the product is provisioned.',
        }),
    ),
    ProvisioningArtifactId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the provisioning artifact.' }),
    ),
    ProvisioningParameters: z
      .intersection(
        UpdateProvisioningParametersSchema,
        z
          .any()
          .meta({
            description:
              'Parameters specified by the administrator that are required for provisioning the product.',
          }),
      )
      .exactOptional(),
    IdempotencyToken: z.intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
        }),
    ),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more tags.</p> <p>If the plan is for an existing provisioned product, the product must have a <code>RESOURCE_UPDATE</code> constraint with <code>TagUpdatesOnProvisionedProduct</code> set to <code>ALLOWED</code> to allow tag updates.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateProvisionedProductPlanInput' })

export type CreateProvisionedProductPlanInput = z.infer<
  typeof CreateProvisionedProductPlanInputSchema
>

export const CreateProvisioningArtifactOutputSchema = z
  .object({
    ProvisioningArtifactDetail: z
      .intersection(
        ProvisioningArtifactDetailSchema,
        z.any().meta({ description: 'Information about the provisioning artifact.' }),
      )
      .exactOptional(),
    Info: z
      .intersection(
        ProvisioningArtifactInfoSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specify the template source with one of the following options, but not both. Keys accepted: [ <code>LoadTemplateFromURL</code>, <code>ImportFromPhysicalId</code> ].</p> <p>Use the URL of the CloudFormation template in Amazon S3 or GitHub in JSON format. </p> <p> <code>LoadTemplateFromURL</code> </p> <p>Use the URL of the CloudFormation template in Amazon S3 or GitHub in JSON format.</p> <p> <code>ImportFromPhysicalId</code> </p> <p>Use the physical id of the resource that contains the template; currently supports CloudFormation stack ARN.</p>',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z.any().meta({ description: 'The status of the current request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateProvisioningArtifactOutput' })

export type CreateProvisioningArtifactOutput = z.infer<
  typeof CreateProvisioningArtifactOutputSchema
>

export const CreateProvisioningArtifactInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProductId: z.intersection(IdSchema, z.any().meta({ description: 'The product identifier.' })),
    Parameters: z.intersection(
      ProvisioningArtifactPropertiesSchema,
      z.any().meta({ description: 'The configuration for the provisioning artifact.' }),
    ),
    IdempotencyToken: z.intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
        }),
    ),
  })
  .meta({ ref: 'CreateProvisioningArtifactInput' })

export type CreateProvisioningArtifactInput = z.infer<typeof CreateProvisioningArtifactInputSchema>

export const ServiceActionNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\-.]*/)
  .min(1)
  .max(256)
  .meta({ ref: 'ServiceActionName' })

export type ServiceActionName = z.infer<typeof ServiceActionNameSchema>

export const ServiceActionDescriptionSchema = z
  .string()
  .max(1024)
  .meta({ ref: 'ServiceActionDescription' })

export type ServiceActionDescription = z.infer<typeof ServiceActionDescriptionSchema>

export const ServiceActionDefinitionTypeSchema = z
  .literal('SSM_AUTOMATION')
  .meta({ ref: 'ServiceActionDefinitionType' })

export type ServiceActionDefinitionType = z.infer<typeof ServiceActionDefinitionTypeSchema>

export const ServiceActionSummarySchema = z
  .object({
    Id: z
      .intersection(IdSchema, z.any().meta({ description: 'The self-service action identifier.' }))
      .exactOptional(),
    Name: z
      .intersection(
        ServiceActionNameSchema,
        z.any().meta({ description: 'The self-service action name.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ServiceActionDescriptionSchema,
        z.any().meta({ description: 'The self-service action description.' }),
      )
      .exactOptional(),
    DefinitionType: z
      .intersection(
        ServiceActionDefinitionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The self-service action definition type. For example, <code>SSM_AUTOMATION</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Detailed information about the self-service action.' })
  .meta({ ref: 'ServiceActionSummary' })

export type ServiceActionSummary = z.infer<typeof ServiceActionSummarySchema>

export const ServiceActionDefinitionValueSchema = z
  .string()
  .min(1)
  .max(1024)
  .meta({ ref: 'ServiceActionDefinitionValue' })

export type ServiceActionDefinitionValue = z.infer<typeof ServiceActionDefinitionValueSchema>

export const ServiceActionDefinitionMapSchema = z
  .record(z.string(), ServiceActionDefinitionValueSchema)
  .meta({ ref: 'ServiceActionDefinitionMap' })

export type ServiceActionDefinitionMap = z.infer<typeof ServiceActionDefinitionMapSchema>

export const ServiceActionDetailSchema = z
  .object({
    ServiceActionSummary: z
      .intersection(
        ServiceActionSummarySchema,
        z.any().meta({ description: 'Summary information about the self-service action.' }),
      )
      .exactOptional(),
    Definition: z
      .intersection(
        ServiceActionDefinitionMapSchema,
        z.any().meta({ description: 'A map that defines the self-service action.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object containing detailed information about the self-service action.' })
  .meta({ ref: 'ServiceActionDetail' })

export type ServiceActionDetail = z.infer<typeof ServiceActionDetailSchema>

export const CreateServiceActionOutputSchema = z
  .object({
    ServiceActionDetail: z
      .intersection(
        ServiceActionDetailSchema,
        z
          .any()
          .meta({ description: 'An object containing information about the self-service action.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateServiceActionOutput' })

export type CreateServiceActionOutput = z.infer<typeof CreateServiceActionOutputSchema>

export const CreateServiceActionInputSchema = z
  .object({
    Name: z.intersection(
      ServiceActionNameSchema,
      z.any().meta({ description: 'The self-service action name.' }),
    ),
    DefinitionType: z.intersection(
      ServiceActionDefinitionTypeSchema,
      z
        .any()
        .meta({
          description:
            'The service action definition type. For example, <code>SSM_AUTOMATION</code>.',
        }),
    ),
    Definition: z.intersection(
      ServiceActionDefinitionMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>The self-service action definition. Can be one of the following:</p> <dl> <dt>Name</dt> <dd> <p>The name of the Amazon Web Services Systems Manager document (SSM document). For example, <code>AWS-RestartEC2Instance</code>.</p> <p>If you are using a shared SSM document, you must provide the ARN instead of the name.</p> </dd> <dt>Version</dt> <dd> <p>The Amazon Web Services Systems Manager automation document version. For example, <code>"Version": "1"</code> </p> </dd> <dt>AssumeRole</dt> <dd> <p>The Amazon Resource Name (ARN) of the role that performs the self-service actions on your behalf. For example, <code>"AssumeRole": "arn:aws:iam::12345678910:role/ActionRole"</code>.</p> <p>To reuse the provisioned product launch role, set to <code>"AssumeRole": "LAUNCH_ROLE"</code>.</p> </dd> <dt>Parameters</dt> <dd> <p>The list of parameters in JSON format.</p> <p>For example: <code>[{\\"Name\\":\\"InstanceId\\",\\"Type\\":\\"TARGET\\"}]</code> or <code>[{\\"Name\\":\\"InstanceId\\",\\"Type\\":\\"TEXT_VALUE\\"}]</code>.</p> </dd> </dl>',
        }),
    ),
    Description: z
      .intersection(
        ServiceActionDescriptionSchema,
        z.any().meta({ description: 'The self-service action description.' }),
      )
      .exactOptional(),
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    IdempotencyToken: z.intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
        }),
    ),
  })
  .meta({ ref: 'CreateServiceActionInput' })

export type CreateServiceActionInput = z.infer<typeof CreateServiceActionInputSchema>

export const TagOptionKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)
  .meta({ ref: 'TagOptionKey' })

export type TagOptionKey = z.infer<typeof TagOptionKeySchema>

export const TagOptionValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(256)
  .meta({ ref: 'TagOptionValue' })

export type TagOptionValue = z.infer<typeof TagOptionValueSchema>

export const TagOptionActiveSchema = z.boolean().meta({ ref: 'TagOptionActive' })

export type TagOptionActive = z.infer<typeof TagOptionActiveSchema>

export const OwnerSchema = z.string().meta({ ref: 'Owner' })

export type Owner = z.infer<typeof OwnerSchema>

export const TagOptionDetailSchema = z
  .object({
    Key: z
      .intersection(TagOptionKeySchema, z.any().meta({ description: 'The TagOption key.' }))
      .exactOptional(),
    Value: z
      .intersection(TagOptionValueSchema, z.any().meta({ description: 'The TagOption value.' }))
      .exactOptional(),
    Active: z
      .intersection(
        TagOptionActiveSchema,
        z.any().meta({ description: 'The TagOption active state.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(TagOptionIdSchema, z.any().meta({ description: 'The TagOption identifier.' }))
      .exactOptional(),
    Owner: z
      .intersection(
        OwnerSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account Id of the owner account that created the TagOption.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a TagOption.' })
  .meta({ ref: 'TagOptionDetail' })

export type TagOptionDetail = z.infer<typeof TagOptionDetailSchema>

export const CreateTagOptionOutputSchema = z
  .object({
    TagOptionDetail: z
      .intersection(
        TagOptionDetailSchema,
        z.any().meta({ description: 'Information about the TagOption.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateTagOptionOutput' })

export type CreateTagOptionOutput = z.infer<typeof CreateTagOptionOutputSchema>

export const CreateTagOptionInputSchema = z
  .object({
    Key: z.intersection(TagOptionKeySchema, z.any().meta({ description: 'The TagOption key.' })),
    Value: z.intersection(
      TagOptionValueSchema,
      z.any().meta({ description: 'The TagOption value.' }),
    ),
  })
  .meta({ ref: 'CreateTagOptionInput' })

export type CreateTagOptionInput = z.infer<typeof CreateTagOptionInputSchema>

export const DeleteConstraintOutputSchema = z.object({}).meta({ ref: 'DeleteConstraintOutput' })

export type DeleteConstraintOutput = z.infer<typeof DeleteConstraintOutputSchema>

export const DeleteConstraintInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Id: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the constraint.' }),
    ),
  })
  .meta({ ref: 'DeleteConstraintInput' })

export type DeleteConstraintInput = z.infer<typeof DeleteConstraintInputSchema>

export const DeletePortfolioOutputSchema = z.object({}).meta({ ref: 'DeletePortfolioOutput' })

export type DeletePortfolioOutput = z.infer<typeof DeletePortfolioOutputSchema>

export const DeletePortfolioInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Id: z.intersection(IdSchema, z.any().meta({ description: 'The portfolio identifier.' })),
  })
  .meta({ ref: 'DeletePortfolioInput' })

export type DeletePortfolioInput = z.infer<typeof DeletePortfolioInputSchema>

export const ResourceInUseExceptionSchema = z.any().meta({ ref: 'ResourceInUseException' })

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const DeletePortfolioShareOutputSchema = z
  .object({
    PortfolioShareToken: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The portfolio share unique identifier. This will only be returned if delete is made to an organization node.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeletePortfolioShareOutput' })

export type DeletePortfolioShareOutput = z.infer<typeof DeletePortfolioShareOutputSchema>

export const DeletePortfolioShareInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PortfolioId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The portfolio identifier.' }),
    ),
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The Amazon Web Services account ID.' }),
      )
      .exactOptional(),
    OrganizationNode: z
      .intersection(
        OrganizationNodeSchema,
        z
          .any()
          .meta({ description: 'The organization node to whom you are going to stop sharing.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeletePortfolioShareInput' })

export type DeletePortfolioShareInput = z.infer<typeof DeletePortfolioShareInputSchema>

export const DeleteProductOutputSchema = z.object({}).meta({ ref: 'DeleteProductOutput' })

export type DeleteProductOutput = z.infer<typeof DeleteProductOutputSchema>

export const DeleteProductInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Id: z.intersection(IdSchema, z.any().meta({ description: 'The product identifier.' })),
  })
  .meta({ ref: 'DeleteProductInput' })

export type DeleteProductInput = z.infer<typeof DeleteProductInputSchema>

export const DeleteProvisionedProductPlanOutputSchema = z
  .object({})
  .meta({ ref: 'DeleteProvisionedProductPlanOutput' })

export type DeleteProvisionedProductPlanOutput = z.infer<
  typeof DeleteProvisionedProductPlanOutputSchema
>

export const IgnoreErrorsSchema = z.boolean().meta({ ref: 'IgnoreErrors' })

export type IgnoreErrors = z.infer<typeof IgnoreErrorsSchema>

export const DeleteProvisionedProductPlanInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PlanId: z.intersection(IdSchema, z.any().meta({ description: 'The plan identifier.' })),
    IgnoreErrors: z
      .intersection(
        IgnoreErrorsSchema,
        z
          .any()
          .meta({
            description:
              'If set to true, Service Catalog stops managing the specified provisioned product even if it cannot delete the underlying resources.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteProvisionedProductPlanInput' })

export type DeleteProvisionedProductPlanInput = z.infer<
  typeof DeleteProvisionedProductPlanInputSchema
>

export const DeleteProvisioningArtifactOutputSchema = z
  .object({})
  .meta({ ref: 'DeleteProvisioningArtifactOutput' })

export type DeleteProvisioningArtifactOutput = z.infer<
  typeof DeleteProvisioningArtifactOutputSchema
>

export const DeleteProvisioningArtifactInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProductId: z.intersection(IdSchema, z.any().meta({ description: 'The product identifier.' })),
    ProvisioningArtifactId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the provisioning artifact.' }),
    ),
  })
  .meta({ ref: 'DeleteProvisioningArtifactInput' })

export type DeleteProvisioningArtifactInput = z.infer<typeof DeleteProvisioningArtifactInputSchema>

export const DeleteServiceActionOutputSchema = z
  .object({})
  .meta({ ref: 'DeleteServiceActionOutput' })

export type DeleteServiceActionOutput = z.infer<typeof DeleteServiceActionOutputSchema>

export const DeleteServiceActionInputSchema = z
  .object({
    Id: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
        }),
    ),
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteServiceActionInput' })

export type DeleteServiceActionInput = z.infer<typeof DeleteServiceActionInputSchema>

export const DeleteTagOptionOutputSchema = z.object({}).meta({ ref: 'DeleteTagOptionOutput' })

export type DeleteTagOptionOutput = z.infer<typeof DeleteTagOptionOutputSchema>

export const DeleteTagOptionInputSchema = z
  .object({
    Id: z.intersection(
      TagOptionIdSchema,
      z.any().meta({ description: 'The TagOption identifier.' }),
    ),
  })
  .meta({ ref: 'DeleteTagOptionInput' })

export type DeleteTagOptionInput = z.infer<typeof DeleteTagOptionInputSchema>

export const DescribeConstraintOutputSchema = z
  .object({
    ConstraintDetail: z
      .intersection(
        ConstraintDetailSchema,
        z.any().meta({ description: 'Information about the constraint.' }),
      )
      .exactOptional(),
    ConstraintParameters: z
      .intersection(
        ConstraintParametersSchema,
        z.any().meta({ description: 'The constraint parameters.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z.any().meta({ description: 'The status of the current request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeConstraintOutput' })

export type DescribeConstraintOutput = z.infer<typeof DescribeConstraintOutputSchema>

export const DescribeConstraintInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Id: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the constraint.' }),
    ),
  })
  .meta({ ref: 'DescribeConstraintInput' })

export type DescribeConstraintInput = z.infer<typeof DescribeConstraintInputSchema>

export const CopyProductStatusSchema = z
  .enum(['SUCCEEDED', 'IN_PROGRESS', 'FAILED'])
  .meta({ ref: 'CopyProductStatus' })

export type CopyProductStatus = z.infer<typeof CopyProductStatusSchema>

export const StatusDetailSchema = z.string().meta({ ref: 'StatusDetail' })

export type StatusDetail = z.infer<typeof StatusDetailSchema>

export const DescribeCopyProductStatusOutputSchema = z
  .object({
    CopyProductStatus: z
      .intersection(
        CopyProductStatusSchema,
        z.any().meta({ description: 'The status of the copy product operation.' }),
      )
      .exactOptional(),
    TargetProductId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The identifier of the copied product.' }),
      )
      .exactOptional(),
    StatusDetail: z
      .intersection(StatusDetailSchema, z.any().meta({ description: 'The status message.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DescribeCopyProductStatusOutput' })

export type DescribeCopyProductStatusOutput = z.infer<typeof DescribeCopyProductStatusOutputSchema>

export const DescribeCopyProductStatusInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CopyProductToken: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The token for the copy product operation. This token is returned by <a>CopyProduct</a>.',
        }),
    ),
  })
  .meta({ ref: 'DescribeCopyProductStatusInput' })

export type DescribeCopyProductStatusInput = z.infer<typeof DescribeCopyProductStatusInputSchema>

export const TagOptionDetailsSchema = z
  .array(TagOptionDetailSchema)
  .meta({ ref: 'TagOptionDetails' })

export type TagOptionDetails = z.infer<typeof TagOptionDetailsSchema>

export const BudgetDetailSchema = z
  .object({
    BudgetName: z
      .intersection(
        BudgetNameSchema,
        z.any().meta({ description: 'Name of the associated budget.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a budget.' })
  .meta({ ref: 'BudgetDetail' })

export type BudgetDetail = z.infer<typeof BudgetDetailSchema>

export const BudgetsSchema = z.array(BudgetDetailSchema).meta({ ref: 'Budgets' })

export type Budgets = z.infer<typeof BudgetsSchema>

export const DescribePortfolioOutputSchema = z
  .object({
    PortfolioDetail: z
      .intersection(
        PortfolioDetailSchema,
        z.any().meta({ description: 'Information about the portfolio.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Information about the tags associated with the portfolio.' }),
      )
      .exactOptional(),
    TagOptions: z
      .intersection(
        TagOptionDetailsSchema,
        z
          .any()
          .meta({ description: 'Information about the TagOptions associated with the portfolio.' }),
      )
      .exactOptional(),
    Budgets: z
      .intersection(
        BudgetsSchema,
        z.any().meta({ description: 'Information about the associated budgets.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribePortfolioOutput' })

export type DescribePortfolioOutput = z.infer<typeof DescribePortfolioOutputSchema>

export const DescribePortfolioInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Id: z.intersection(IdSchema, z.any().meta({ description: 'The portfolio identifier.' })),
  })
  .meta({ ref: 'DescribePortfolioInput' })

export type DescribePortfolioInput = z.infer<typeof DescribePortfolioInputSchema>

export const ShareStatusSchema = z
  .enum(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED', 'COMPLETED_WITH_ERRORS', 'ERROR'])
  .meta({ ref: 'ShareStatus' })

export type ShareStatus = z.infer<typeof ShareStatusSchema>

export const SuccessfulSharesSchema = z.array(AccountIdSchema).meta({ ref: 'SuccessfulShares' })

export type SuccessfulShares = z.infer<typeof SuccessfulSharesSchema>

export const NamespacesSchema = z.array(AccountIdSchema).meta({ ref: 'Namespaces' })

export type Namespaces = z.infer<typeof NamespacesSchema>

export const MessageSchema = z.string().meta({ ref: 'Message' })

export type Message = z.infer<typeof MessageSchema>

export const ErrorSchema = z.string().meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const ShareErrorSchema = z
  .object({
    Accounts: z
      .intersection(
        NamespacesSchema,
        z.any().meta({ description: 'List of accounts impacted by the error.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(MessageSchema, z.any().meta({ description: 'Information about the error.' }))
      .exactOptional(),
    Error: z
      .intersection(
        ErrorSchema,
        z.any().meta({ description: 'Error type that happened when processing the operation.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Errors that occurred during the portfolio share operation.' })
  .meta({ ref: 'ShareError' })

export type ShareError = z.infer<typeof ShareErrorSchema>

export const ShareErrorsSchema = z.array(ShareErrorSchema).meta({ ref: 'ShareErrors' })

export type ShareErrors = z.infer<typeof ShareErrorsSchema>

export const ShareDetailsSchema = z
  .object({
    SuccessfulShares: z
      .intersection(
        SuccessfulSharesSchema,
        z.any().meta({ description: 'List of accounts for whom the operation succeeded.' }),
      )
      .exactOptional(),
    ShareErrors: z
      .intersection(ShareErrorsSchema, z.any().meta({ description: 'List of errors.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about the portfolio share operation.' })
  .meta({ ref: 'ShareDetails' })

export type ShareDetails = z.infer<typeof ShareDetailsSchema>

export const DescribePortfolioShareStatusOutputSchema = z
  .object({
    PortfolioShareToken: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The token for the portfolio share operation. For example, <code>share-6v24abcdefghi</code>.',
          }),
      )
      .exactOptional(),
    PortfolioId: z
      .intersection(IdSchema, z.any().meta({ description: 'The portfolio identifier.' }))
      .exactOptional(),
    OrganizationNodeValue: z
      .intersection(
        OrganizationNodeValueSchema,
        z
          .any()
          .meta({
            description:
              'Organization node identifier. It can be either account id, organizational unit id or organization id.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ShareStatusSchema,
        z.any().meta({ description: 'Status of the portfolio share operation.' }),
      )
      .exactOptional(),
    ShareDetails: z
      .intersection(
        ShareDetailsSchema,
        z.any().meta({ description: 'Information about the portfolio share operation.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribePortfolioShareStatusOutput' })

export type DescribePortfolioShareStatusOutput = z.infer<
  typeof DescribePortfolioShareStatusOutputSchema
>

export const DescribePortfolioShareStatusInputSchema = z
  .object({
    PortfolioShareToken: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The token for the portfolio share operation. This token is returned either by CreatePortfolioShare or by DeletePortfolioShare.',
        }),
    ),
  })
  .meta({ ref: 'DescribePortfolioShareStatusInput' })

export type DescribePortfolioShareStatusInput = z.infer<
  typeof DescribePortfolioShareStatusInputSchema
>

export const PageTokenSchema = z
  .string()
  .regex(/[\u0009\u000a\u000d\u0020-\uD7FF\uE000-\uFFFD]*/)
  .max(2024)
  .meta({ ref: 'PageToken' })

export type PageToken = z.infer<typeof PageTokenSchema>

export const DescribePortfolioShareTypeSchema = z
  .enum(['ACCOUNT', 'ORGANIZATION', 'ORGANIZATIONAL_UNIT', 'ORGANIZATION_MEMBER_ACCOUNT'])
  .meta({ ref: 'DescribePortfolioShareType' })

export type DescribePortfolioShareType = z.infer<typeof DescribePortfolioShareTypeSchema>

export const PortfolioShareDetailSchema = z
  .object({
    PrincipalId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identifier of the recipient entity that received the portfolio share. The recipient entity can be one of the following:</p> <p>1. An external account.</p> <p>2. An organziation member account.</p> <p>3. An organzational unit (OU).</p> <p>4. The organization itself. (This shares with every account in the organization).</p>',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        DescribePortfolioShareTypeSchema,
        z.any().meta({ description: 'The type of the portfolio share.' }),
      )
      .exactOptional(),
    Accepted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the shared portfolio is imported by the recipient account. If the recipient is in an organization node, the share is automatically imported, and the field is always set to true.',
          }),
      )
      .exactOptional(),
    ShareTagOptions: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether TagOptions sharing is enabled or disabled for the portfolio share.',
          }),
      )
      .exactOptional(),
    SharePrincipals: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates if <code>Principal</code> sharing is enabled or disabled for the portfolio share. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the portfolio share.' })
  .meta({ ref: 'PortfolioShareDetail' })

export type PortfolioShareDetail = z.infer<typeof PortfolioShareDetailSchema>

export const PortfolioShareDetailsSchema = z
  .array(PortfolioShareDetailSchema)
  .meta({ ref: 'PortfolioShareDetails' })

export type PortfolioShareDetails = z.infer<typeof PortfolioShareDetailsSchema>

export const DescribePortfolioSharesOutputSchema = z
  .object({
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
    PortfolioShareDetails: z
      .intersection(
        PortfolioShareDetailsSchema,
        z.any().meta({ description: 'Summaries about each of the portfolio shares.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribePortfolioSharesOutput' })

export type DescribePortfolioSharesOutput = z.infer<typeof DescribePortfolioSharesOutputSchema>

export const PageSizeMax100Schema = z.int().min(0).max(100).meta({ ref: 'PageSizeMax100' })

export type PageSizeMax100 = z.infer<typeof PageSizeMax100Schema>

export const DescribePortfolioSharesInputSchema = z
  .object({
    PortfolioId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier of the portfolio for which shares will be retrieved.',
        }),
    ),
    Type: z.intersection(
      DescribePortfolioShareTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of portfolio share to summarize. This field acts as a filter on the type of portfolio share, which can be one of the following:</p> <p>1. <code>ACCOUNT</code> - Represents an external account to account share.</p> <p>2. <code>ORGANIZATION</code> - Represents a share to an organization. This share is available to every account in the organization.</p> <p>3. <code>ORGANIZATIONAL_UNIT</code> - Represents a share to an organizational unit.</p> <p>4. <code>ORGANIZATION_MEMBER_ACCOUNT</code> - Represents a share to an account in the organization.</p>',
        }),
    ),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeMax100Schema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribePortfolioSharesInput' })

export type DescribePortfolioSharesInput = z.infer<typeof DescribePortfolioSharesInputSchema>

export const ProvisioningArtifactCreatedTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'ProvisioningArtifactCreatedTime' })

export type ProvisioningArtifactCreatedTime = z.infer<typeof ProvisioningArtifactCreatedTimeSchema>

export const ProvisioningArtifactSchema = z
  .object({
    Id: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The identifier of the provisioning artifact.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ProvisioningArtifactNameSchema,
        z.any().meta({ description: 'The name of the provisioning artifact.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ProvisioningArtifactDescriptionSchema,
        z.any().meta({ description: 'The description of the provisioning artifact.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        ProvisioningArtifactCreatedTimeSchema,
        z.any().meta({ description: 'The UTC time stamp of the creation time.' }),
      )
      .exactOptional(),
    Guidance: z
      .intersection(
        ProvisioningArtifactGuidanceSchema,
        z
          .any()
          .meta({
            description:
              'Information set by the administrator to provide guidance to end users about which provisioning artifacts to use.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a provisioning artifact. A provisioning artifact is also known as a product version.',
  })
  .meta({ ref: 'ProvisioningArtifact' })

export type ProvisioningArtifact = z.infer<typeof ProvisioningArtifactSchema>

export const ProvisioningArtifactsSchema = z
  .array(ProvisioningArtifactSchema)
  .meta({ ref: 'ProvisioningArtifacts' })

export type ProvisioningArtifacts = z.infer<typeof ProvisioningArtifactsSchema>

export const PortfolioNameSchema = z.string().meta({ ref: 'PortfolioName' })

export type PortfolioName = z.infer<typeof PortfolioNameSchema>

export const LaunchPathSchema = z
  .object({
    Id: z
      .intersection(IdSchema, z.any().meta({ description: 'The identifier of the launch path.' }))
      .exactOptional(),
    Name: z
      .intersection(
        PortfolioNameSchema,
        z.any().meta({ description: 'The name of the launch path.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A launch path object.' })
  .meta({ ref: 'LaunchPath' })

export type LaunchPath = z.infer<typeof LaunchPathSchema>

export const LaunchPathsSchema = z.array(LaunchPathSchema).meta({ ref: 'LaunchPaths' })

export type LaunchPaths = z.infer<typeof LaunchPathsSchema>

export const DescribeProductOutputSchema = z
  .object({
    ProductViewSummary: z
      .intersection(
        ProductViewSummarySchema,
        z.any().meta({ description: 'Summary information about the product view.' }),
      )
      .exactOptional(),
    ProvisioningArtifacts: z
      .intersection(
        ProvisioningArtifactsSchema,
        z
          .any()
          .meta({
            description: 'Information about the provisioning artifacts for the specified product.',
          }),
      )
      .exactOptional(),
    Budgets: z
      .intersection(
        BudgetsSchema,
        z.any().meta({ description: 'Information about the associated budgets.' }),
      )
      .exactOptional(),
    LaunchPaths: z
      .intersection(
        LaunchPathsSchema,
        z.any().meta({ description: 'Information about the associated launch paths.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeProductOutput' })

export type DescribeProductOutput = z.infer<typeof DescribeProductOutputSchema>

export const DescribeProductInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(IdSchema, z.any().meta({ description: 'The product identifier.' }))
      .exactOptional(),
    Name: z
      .intersection(ProductViewNameSchema, z.any().meta({ description: 'The product name.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DescribeProductInput' })

export type DescribeProductInput = z.infer<typeof DescribeProductInputSchema>

export const ProvisioningArtifactSummarySchema = z
  .object({
    Id: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The identifier of the provisioning artifact.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ProvisioningArtifactNameSchema,
        z.any().meta({ description: 'The name of the provisioning artifact.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ProvisioningArtifactDescriptionSchema,
        z.any().meta({ description: 'The description of the provisioning artifact.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        ProvisioningArtifactCreatedTimeSchema,
        z.any().meta({ description: 'The UTC time stamp of the creation time.' }),
      )
      .exactOptional(),
    ProvisioningArtifactMetadata: z
      .intersection(
        ProvisioningArtifactInfoSchema,
        z
          .any()
          .meta({
            description:
              'The metadata for the provisioning artifact. This is used with Amazon Web Services Marketplace products.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Summary information about a provisioning artifact (also known as a version) for a product.',
  })
  .meta({ ref: 'ProvisioningArtifactSummary' })

export type ProvisioningArtifactSummary = z.infer<typeof ProvisioningArtifactSummarySchema>

export const ProvisioningArtifactSummariesSchema = z
  .array(ProvisioningArtifactSummarySchema)
  .meta({ ref: 'ProvisioningArtifactSummaries' })

export type ProvisioningArtifactSummaries = z.infer<typeof ProvisioningArtifactSummariesSchema>

export const DescribeProductAsAdminOutputSchema = z
  .object({
    ProductViewDetail: z
      .intersection(
        ProductViewDetailSchema,
        z.any().meta({ description: 'Information about the product view.' }),
      )
      .exactOptional(),
    ProvisioningArtifactSummaries: z
      .intersection(
        ProvisioningArtifactSummariesSchema,
        z
          .any()
          .meta({
            description:
              'Information about the provisioning artifacts (also known as versions) for the specified product.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Information about the tags associated with the product.' }),
      )
      .exactOptional(),
    TagOptions: z
      .intersection(
        TagOptionDetailsSchema,
        z
          .any()
          .meta({ description: 'Information about the TagOptions associated with the product.' }),
      )
      .exactOptional(),
    Budgets: z
      .intersection(
        BudgetsSchema,
        z.any().meta({ description: 'Information about the associated budgets.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeProductAsAdminOutput' })

export type DescribeProductAsAdminOutput = z.infer<typeof DescribeProductAsAdminOutputSchema>

export const DescribeProductAsAdminInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(IdSchema, z.any().meta({ description: 'The product identifier.' }))
      .exactOptional(),
    Name: z
      .intersection(ProductViewNameSchema, z.any().meta({ description: 'The product name.' }))
      .exactOptional(),
    SourcePortfolioId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier of the shared portfolio that the specified product is associated with.</p> <p>You can provide this parameter to retrieve the shared TagOptions associated with the product. If this parameter is provided and if TagOptions sharing is enabled in the portfolio share, the API returns both local and shared TagOptions associated with the product. Otherwise only local TagOptions will be returned. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeProductAsAdminInput' })

export type DescribeProductAsAdminInput = z.infer<typeof DescribeProductAsAdminInputSchema>

export const DescribeProductViewOutputSchema = z
  .object({
    ProductViewSummary: z
      .intersection(
        ProductViewSummarySchema,
        z.any().meta({ description: 'Summary information about the product.' }),
      )
      .exactOptional(),
    ProvisioningArtifacts: z
      .intersection(
        ProvisioningArtifactsSchema,
        z
          .any()
          .meta({ description: 'Information about the provisioning artifacts for the product.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeProductViewOutput' })

export type DescribeProductViewOutput = z.infer<typeof DescribeProductViewOutputSchema>

export const DescribeProductViewInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Id: z.intersection(IdSchema, z.any().meta({ description: 'The product view identifier.' })),
  })
  .meta({ ref: 'DescribeProductViewInput' })

export type DescribeProductViewInput = z.infer<typeof DescribeProductViewInputSchema>

export const ProvisionedProductNameOrArnSchema = z
  .string()
  .regex(
    /[a-zA-Z0-9][a-zA-Z0-9._-]{0,127}|arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
  )
  .min(1)
  .max(1224)
  .meta({ ref: 'ProvisionedProductNameOrArn' })

export type ProvisionedProductNameOrArn = z.infer<typeof ProvisionedProductNameOrArnSchema>

export const ProvisionedProductTypeSchema = z.string().meta({ ref: 'ProvisionedProductType' })

export type ProvisionedProductType = z.infer<typeof ProvisionedProductTypeSchema>

export const ProvisionedProductIdSchema = z.string().meta({ ref: 'ProvisionedProductId' })

export type ProvisionedProductId = z.infer<typeof ProvisionedProductIdSchema>

export const ProvisionedProductStatusSchema = z
  .enum(['AVAILABLE', 'UNDER_CHANGE', 'TAINTED', 'ERROR', 'PLAN_IN_PROGRESS'])
  .meta({ ref: 'ProvisionedProductStatus' })

export type ProvisionedProductStatus = z.infer<typeof ProvisionedProductStatusSchema>

export const ProvisionedProductStatusMessageSchema = z
  .string()
  .meta({ ref: 'ProvisionedProductStatusMessage' })

export type ProvisionedProductStatusMessage = z.infer<typeof ProvisionedProductStatusMessageSchema>

export const LastRequestIdSchema = z.string().meta({ ref: 'LastRequestId' })

export type LastRequestId = z.infer<typeof LastRequestIdSchema>

export const RoleArnSchema = z
  .string()
  .regex(/arn:[a-z0-9-\.]{1,63}:iam::[a-z0-9-\.]{0,63}:role\/.{0,1023}/)
  .min(1)
  .max(1224)
  .meta({ ref: 'RoleArn' })

export type RoleArn = z.infer<typeof RoleArnSchema>

export const ProvisionedProductDetailSchema = z
  .object({
    Name: z
      .intersection(
        ProvisionedProductNameOrArnSchema,
        z.any().meta({ description: 'The user-friendly name of the provisioned product.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ProvisionedProductNameOrArnSchema,
        z.any().meta({ description: 'The ARN of the provisioned product.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ProvisionedProductTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of provisioned product. The supported values are <code>CFN_STACK</code> and <code>CFN_STACKSET</code>.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        ProvisionedProductIdSchema,
        z.any().meta({ description: 'The identifier of the provisioned product.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ProvisionedProductStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current status of the provisioned product.</p> <ul> <li> <p> <code>AVAILABLE</code> - Stable state, ready to perform any operation. The most recent operation succeeded and completed.</p> </li> <li> <p> <code>UNDER_CHANGE</code> - Transitive state. Operations performed might not have valid results. Wait for an <code>AVAILABLE</code> status before performing operations.</p> </li> <li> <p> <code>TAINTED</code> - Stable state, ready to perform any operation. The stack has completed the requested operation but is not exactly what was requested. For example, a request to update to a new version failed and the stack rolled back to the current version.</p> </li> <li> <p> <code>ERROR</code> - An unexpected error occurred. The provisioned product exists but the stack is not running. For example, CloudFormation received a parameter value that was not valid and could not launch the stack.</p> </li> <li> <p> <code>PLAN_IN_PROGRESS</code> - Transitive state. The plan operations were performed to provision a new product, but resources have not yet been created. After reviewing the list of resources to be created, execute the plan. Wait for an <code>AVAILABLE</code> status before performing operations.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        ProvisionedProductStatusMessageSchema,
        z.any().meta({ description: 'The current status message of the provisioned product.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        CreatedTimeSchema,
        z.any().meta({ description: 'The UTC time stamp of the creation time.' }),
      )
      .exactOptional(),
    IdempotencyToken: z
      .intersection(
        IdempotencyTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
          }),
      )
      .exactOptional(),
    LastRecordId: z
      .intersection(
        LastRequestIdSchema,
        z
          .any()
          .meta({
            description:
              'The record identifier of the last request performed on this provisioned product.',
          }),
      )
      .exactOptional(),
    LastProvisioningRecordId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The record identifier of the last request performed on this provisioned product of the following types:</p> <ul> <li> <p> ProvisionedProduct </p> </li> <li> <p> UpdateProvisionedProduct </p> </li> <li> <p> ExecuteProvisionedProductPlan </p> </li> <li> <p> TerminateProvisionedProduct </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    LastSuccessfulProvisioningRecordId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The record identifier of the last successful request performed on this provisioned product of the following types:</p> <ul> <li> <p> ProvisionedProduct </p> </li> <li> <p> UpdateProvisionedProduct </p> </li> <li> <p> ExecuteProvisionedProductPlan </p> </li> <li> <p> TerminateProvisionedProduct </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProductId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description: 'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
          }),
      )
      .exactOptional(),
    ProvisioningArtifactId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
          }),
      )
      .exactOptional(),
    LaunchRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the launch role associated with the provisioned product.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a provisioned product.' })
  .meta({ ref: 'ProvisionedProductDetail' })

export type ProvisionedProductDetail = z.infer<typeof ProvisionedProductDetailSchema>

export const CloudWatchDashboardNameSchema = z.string().meta({ ref: 'CloudWatchDashboardName' })

export type CloudWatchDashboardName = z.infer<typeof CloudWatchDashboardNameSchema>

export const CloudWatchDashboardSchema = z
  .object({
    Name: z
      .intersection(
        CloudWatchDashboardNameSchema,
        z.any().meta({ description: 'The name of the CloudWatch dashboard.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a CloudWatch dashboard.' })
  .meta({ ref: 'CloudWatchDashboard' })

export type CloudWatchDashboard = z.infer<typeof CloudWatchDashboardSchema>

export const CloudWatchDashboardsSchema = z
  .array(CloudWatchDashboardSchema)
  .meta({ ref: 'CloudWatchDashboards' })

export type CloudWatchDashboards = z.infer<typeof CloudWatchDashboardsSchema>

export const DescribeProvisionedProductOutputSchema = z
  .object({
    ProvisionedProductDetail: z
      .intersection(
        ProvisionedProductDetailSchema,
        z.any().meta({ description: 'Information about the provisioned product.' }),
      )
      .exactOptional(),
    CloudWatchDashboards: z
      .intersection(
        CloudWatchDashboardsSchema,
        z
          .any()
          .meta({
            description:
              'Any CloudWatch dashboards that were created when provisioning the product.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeProvisionedProductOutput' })

export type DescribeProvisionedProductOutput = z.infer<
  typeof DescribeProvisionedProductOutputSchema
>

export const DescribeProvisionedProductInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The provisioned product identifier. You must provide the name or ID, but not both.</p> <p>If you do not provide a name or ID, or you provide both name and ID, an <code>InvalidParametersException</code> will occur.</p>',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ProvisionedProductNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the provisioned product. You must provide the name or ID, but not both.</p> <p>If you do not provide a name or ID, or you provide both name and ID, an <code>InvalidParametersException</code> will occur.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'DescribeProvisionedProductAPI input structure. AcceptLanguage - [Optional] The language code for localization. Id - [Optional] The provisioned product identifier. Name - [Optional] Another provisioned product identifier. Customers must provide either Id or Name.',
  })
  .meta({ ref: 'DescribeProvisionedProductInput' })

export type DescribeProvisionedProductInput = z.infer<typeof DescribeProvisionedProductInputSchema>

export const ProvisionedProductPlanStatusSchema = z
  .enum([
    'CREATE_IN_PROGRESS',
    'CREATE_SUCCESS',
    'CREATE_FAILED',
    'EXECUTE_IN_PROGRESS',
    'EXECUTE_SUCCESS',
    'EXECUTE_FAILED',
  ])
  .meta({ ref: 'ProvisionedProductPlanStatus' })

export type ProvisionedProductPlanStatus = z.infer<typeof ProvisionedProductPlanStatusSchema>

export const UpdatedTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'UpdatedTime' })

export type UpdatedTime = z.infer<typeof UpdatedTimeSchema>

export const StatusMessageSchema = z
  .string()
  .regex(/[\u0009\u000a\u000d\u0020-\uD7FF\uE000-\uFFFD]*/)
  .meta({ ref: 'StatusMessage' })

export type StatusMessage = z.infer<typeof StatusMessageSchema>

export const ProvisionedProductPlanDetailsSchema = z
  .object({
    CreatedTime: z
      .intersection(
        CreatedTimeSchema,
        z.any().meta({ description: 'The UTC time stamp of the creation time.' }),
      )
      .exactOptional(),
    PathId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>.',
          }),
      )
      .exactOptional(),
    ProductId: z
      .intersection(IdSchema, z.any().meta({ description: 'The product identifier.' }))
      .exactOptional(),
    PlanName: z
      .intersection(
        ProvisionedProductPlanNameSchema,
        z.any().meta({ description: 'The name of the plan.' }),
      )
      .exactOptional(),
    PlanId: z
      .intersection(IdSchema, z.any().meta({ description: 'The plan identifier.' }))
      .exactOptional(),
    ProvisionProductId: z
      .intersection(IdSchema, z.any().meta({ description: 'The product identifier.' }))
      .exactOptional(),
    ProvisionProductName: z
      .intersection(
        ProvisionedProductNameSchema,
        z.any().meta({ description: 'The user-friendly name of the provisioned product.' }),
      )
      .exactOptional(),
    PlanType: z
      .intersection(
        ProvisionedProductPlanTypeSchema,
        z.any().meta({ description: 'The plan type.' }),
      )
      .exactOptional(),
    ProvisioningArtifactId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The identifier of the provisioning artifact.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ProvisionedProductPlanStatusSchema,
        z.any().meta({ description: 'The status.' }),
      )
      .exactOptional(),
    UpdatedTime: z
      .intersection(
        UpdatedTimeSchema,
        z.any().meta({ description: 'The UTC time stamp when the plan was last updated.' }),
      )
      .exactOptional(),
    NotificationArns: z
      .intersection(
        NotificationArnsSchema,
        z
          .any()
          .meta({
            description:
              'Passed to CloudFormation. The SNS topic ARNs to which to publish stack-related events.',
          }),
      )
      .exactOptional(),
    ProvisioningParameters: z
      .intersection(
        UpdateProvisioningParametersSchema,
        z
          .any()
          .meta({
            description:
              'Parameters specified by the administrator that are required for provisioning the product.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'One or more tags.' }))
      .exactOptional(),
    StatusMessage: z
      .intersection(StatusMessageSchema, z.any().meta({ description: 'The status message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a plan.' })
  .meta({ ref: 'ProvisionedProductPlanDetails' })

export type ProvisionedProductPlanDetails = z.infer<typeof ProvisionedProductPlanDetailsSchema>

export const ChangeActionSchema = z.enum(['ADD', 'MODIFY', 'REMOVE']).meta({ ref: 'ChangeAction' })

export type ChangeAction = z.infer<typeof ChangeActionSchema>

export const LogicalResourceIdSchema = z.string().meta({ ref: 'LogicalResourceId' })

export type LogicalResourceId = z.infer<typeof LogicalResourceIdSchema>

export const PhysicalResourceIdSchema = z.string().meta({ ref: 'PhysicalResourceId' })

export type PhysicalResourceId = z.infer<typeof PhysicalResourceIdSchema>

export const PlanResourceTypeSchema = z.string().min(1).max(256).meta({ ref: 'PlanResourceType' })

export type PlanResourceType = z.infer<typeof PlanResourceTypeSchema>

export const ReplacementSchema = z
  .enum(['TRUE', 'FALSE', 'CONDITIONAL'])
  .meta({ ref: 'Replacement' })

export type Replacement = z.infer<typeof ReplacementSchema>

export const ResourceAttributeSchema = z
  .enum(['PROPERTIES', 'METADATA', 'CREATIONPOLICY', 'UPDATEPOLICY', 'DELETIONPOLICY', 'TAGS'])
  .meta({ ref: 'ResourceAttribute' })

export type ResourceAttribute = z.infer<typeof ResourceAttributeSchema>

export const ScopeSchema = z.array(ResourceAttributeSchema).meta({ ref: 'Scope' })

export type Scope = z.infer<typeof ScopeSchema>

export const PropertyNameSchema = z.string().meta({ ref: 'PropertyName' })

export type PropertyName = z.infer<typeof PropertyNameSchema>

export const RequiresRecreationSchema = z
  .enum(['NEVER', 'CONDITIONALLY', 'ALWAYS'])
  .meta({ ref: 'RequiresRecreation' })

export type RequiresRecreation = z.infer<typeof RequiresRecreationSchema>

export const ResourceTargetDefinitionSchema = z
  .object({
    Attribute: z
      .intersection(
        ResourceAttributeSchema,
        z.any().meta({ description: 'The attribute to be changed.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        PropertyNameSchema,
        z
          .any()
          .meta({
            description:
              'If the attribute is <code>Properties</code>, the value is the name of the property. Otherwise, the value is null.',
          }),
      )
      .exactOptional(),
    RequiresRecreation: z
      .intersection(
        RequiresRecreationSchema,
        z
          .any()
          .meta({
            description:
              'If the attribute is <code>Properties</code>, indicates whether a change to this property causes the resource to be re-created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a change to a resource attribute.' })
  .meta({ ref: 'ResourceTargetDefinition' })

export type ResourceTargetDefinition = z.infer<typeof ResourceTargetDefinitionSchema>

export const EvaluationTypeSchema = z.enum(['STATIC', 'DYNAMIC']).meta({ ref: 'EvaluationType' })

export type EvaluationType = z.infer<typeof EvaluationTypeSchema>

export const CausingEntitySchema = z.string().meta({ ref: 'CausingEntity' })

export type CausingEntity = z.infer<typeof CausingEntitySchema>

export const ResourceChangeDetailSchema = z
  .object({
    Target: z
      .intersection(
        ResourceTargetDefinitionSchema,
        z.any().meta({ description: 'Information about the resource attribute to be modified.' }),
      )
      .exactOptional(),
    Evaluation: z
      .intersection(
        EvaluationTypeSchema,
        z
          .any()
          .meta({
            description:
              'For static evaluations, the value of the resource attribute will change and the new value is known. For dynamic evaluations, the value might change, and any new value will be determined when the plan is updated.',
          }),
      )
      .exactOptional(),
    CausingEntity: z
      .intersection(
        CausingEntitySchema,
        z.any().meta({ description: 'The ID of the entity that caused the change.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a change to a resource attribute.' })
  .meta({ ref: 'ResourceChangeDetail' })

export type ResourceChangeDetail = z.infer<typeof ResourceChangeDetailSchema>

export const ResourceChangeDetailsSchema = z
  .array(ResourceChangeDetailSchema)
  .meta({ ref: 'ResourceChangeDetails' })

export type ResourceChangeDetails = z.infer<typeof ResourceChangeDetailsSchema>

export const ResourceChangeSchema = z
  .object({
    Action: z
      .intersection(ChangeActionSchema, z.any().meta({ description: 'The change action.' }))
      .exactOptional(),
    LogicalResourceId: z
      .intersection(
        LogicalResourceIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the resource, as defined in the CloudFormation template.',
          }),
      )
      .exactOptional(),
    PhysicalResourceId: z
      .intersection(
        PhysicalResourceIdSchema,
        z.any().meta({ description: 'The ID of the resource, if it was already created.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(PlanResourceTypeSchema, z.any().meta({ description: 'The type of resource.' }))
      .exactOptional(),
    Replacement: z
      .intersection(
        ReplacementSchema,
        z
          .any()
          .meta({
            description:
              'If the change type is <code>Modify</code>, indicates whether the existing resource is deleted and replaced with a new one.',
          }),
      )
      .exactOptional(),
    Scope: z
      .intersection(ScopeSchema, z.any().meta({ description: 'The change scope.' }))
      .exactOptional(),
    Details: z
      .intersection(
        ResourceChangeDetailsSchema,
        z.any().meta({ description: 'Information about the resource changes.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about a resource change that will occur when a plan is executed.',
  })
  .meta({ ref: 'ResourceChange' })

export type ResourceChange = z.infer<typeof ResourceChangeSchema>

export const ResourceChangesSchema = z.array(ResourceChangeSchema).meta({ ref: 'ResourceChanges' })

export type ResourceChanges = z.infer<typeof ResourceChangesSchema>

export const DescribeProvisionedProductPlanOutputSchema = z
  .object({
    ProvisionedProductPlanDetails: z
      .intersection(
        ProvisionedProductPlanDetailsSchema,
        z.any().meta({ description: 'Information about the plan.' }),
      )
      .exactOptional(),
    ResourceChanges: z
      .intersection(
        ResourceChangesSchema,
        z
          .any()
          .meta({
            description:
              'Information about the resource changes that will occur when the plan is executed.',
          }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeProvisionedProductPlanOutput' })

export type DescribeProvisionedProductPlanOutput = z.infer<
  typeof DescribeProvisionedProductPlanOutputSchema
>

export const PageSizeSchema = z.int().min(0).max(20).meta({ ref: 'PageSize' })

export type PageSize = z.infer<typeof PageSizeSchema>

export const DescribeProvisionedProductPlanInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PlanId: z.intersection(IdSchema, z.any().meta({ description: 'The plan identifier.' })),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeProvisionedProductPlanInput' })

export type DescribeProvisionedProductPlanInput = z.infer<
  typeof DescribeProvisionedProductPlanInputSchema
>

export const DescribeProvisioningArtifactOutputSchema = z
  .object({
    ProvisioningArtifactDetail: z
      .intersection(
        ProvisioningArtifactDetailSchema,
        z.any().meta({ description: 'Information about the provisioning artifact.' }),
      )
      .exactOptional(),
    Info: z
      .intersection(
        ProvisioningArtifactInfoSchema,
        z
          .any()
          .meta({
            description:
              'The URL of the CloudFormation template in Amazon S3 or GitHub in JSON format.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z.any().meta({ description: 'The status of the current request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeProvisioningArtifactOutput' })

export type DescribeProvisioningArtifactOutput = z.infer<
  typeof DescribeProvisioningArtifactOutputSchema
>

export const VerboseSchema = z.boolean().meta({ ref: 'Verbose' })

export type Verbose = z.infer<typeof VerboseSchema>

export const DescribeProvisioningArtifactInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProvisioningArtifactId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The identifier of the provisioning artifact.' }),
      )
      .exactOptional(),
    ProductId: z
      .intersection(IdSchema, z.any().meta({ description: 'The product identifier.' }))
      .exactOptional(),
    ProvisioningArtifactName: z
      .intersection(
        ProvisioningArtifactNameSchema,
        z.any().meta({ description: 'The provisioning artifact name.' }),
      )
      .exactOptional(),
    ProductName: z
      .intersection(ProductViewNameSchema, z.any().meta({ description: 'The product name.' }))
      .exactOptional(),
    Verbose: z
      .intersection(
        VerboseSchema,
        z.any().meta({ description: 'Indicates whether a verbose level of detail is enabled.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeProvisioningArtifactInput' })

export type DescribeProvisioningArtifactInput = z.infer<
  typeof DescribeProvisioningArtifactInputSchema
>

export const DefaultValueSchema = z.string().meta({ ref: 'DefaultValue' })

export type DefaultValue = z.infer<typeof DefaultValueSchema>

export const ParameterTypeSchema = z.string().meta({ ref: 'ParameterType' })

export type ParameterType = z.infer<typeof ParameterTypeSchema>

export const NoEchoSchema = z.boolean().meta({ ref: 'NoEcho' })

export type NoEcho = z.infer<typeof NoEchoSchema>

export const DescriptionSchema = z.string().meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const AllowedValuesSchema = z.array(StringSchema).meta({ ref: 'AllowedValues' })

export type AllowedValues = z.infer<typeof AllowedValuesSchema>

export const ParameterConstraintsSchema = z
  .object({
    AllowedValues: z
      .intersection(
        AllowedValuesSchema,
        z
          .any()
          .meta({
            description: 'The values that the administrator has allowed for the parameter.',
          }),
      )
      .exactOptional(),
    AllowedPattern: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A regular expression that represents the patterns that allow for <code>String</code> types. The pattern must match the entire parameter value provided.',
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
              '<p>A string that explains a constraint when the constraint is violated. For example, without a constraint description, a parameter that has an allowed pattern of <code>[A-Za-z0-9]+</code> displays the following error message when the user specifies an invalid value:</p> <p> <code>Malformed input-Parameter MyParameter must match pattern [A-Za-z0-9]+</code> </p> <p>By adding a constraint description, such as must only contain letters (uppercase and lowercase) and numbers, you can display the following customized error message:</p> <p> <code>Malformed input-Parameter MyParameter must only contain uppercase and lowercase letters and numbers.</code> </p>',
          }),
      )
      .exactOptional(),
    MaxLength: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An integer value that determines the largest number of characters you want to allow for <code>String</code> types. ',
          }),
      )
      .exactOptional(),
    MinLength: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An integer value that determines the smallest number of characters you want to allow for <code>String</code> types.',
          }),
      )
      .exactOptional(),
    MaxValue: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A numeric value that determines the largest numeric value you want to allow for <code>Number</code> types.',
          }),
      )
      .exactOptional(),
    MinValue: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A numeric value that determines the smallest numeric value you want to allow for <code>Number</code> types. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The constraints that the administrator has put on the parameter.' })
  .meta({ ref: 'ParameterConstraints' })

export type ParameterConstraints = z.infer<typeof ParameterConstraintsSchema>

export const ProvisioningArtifactParameterSchema = z
  .object({
    ParameterKey: z
      .intersection(ParameterKeySchema, z.any().meta({ description: 'The parameter key.' }))
      .exactOptional(),
    DefaultValue: z
      .intersection(DefaultValueSchema, z.any().meta({ description: 'The default value.' }))
      .exactOptional(),
    ParameterType: z
      .intersection(ParameterTypeSchema, z.any().meta({ description: 'The parameter type.' }))
      .exactOptional(),
    IsNoEcho: z
      .intersection(
        NoEchoSchema,
        z
          .any()
          .meta({
            description:
              'If this value is true, the value for this parameter is obfuscated from view when the parameter is retrieved. This parameter is used to hide sensitive information.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the parameter.' }),
      )
      .exactOptional(),
    ParameterConstraints: z
      .intersection(
        ParameterConstraintsSchema,
        z.any().meta({ description: 'Constraints that the administrator has put on a parameter.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a parameter used to provision a product.' })
  .meta({ ref: 'ProvisioningArtifactParameter' })

export type ProvisioningArtifactParameter = z.infer<typeof ProvisioningArtifactParameterSchema>

export const ProvisioningArtifactParametersSchema = z
  .array(ProvisioningArtifactParameterSchema)
  .meta({ ref: 'ProvisioningArtifactParameters' })

export type ProvisioningArtifactParameters = z.infer<typeof ProvisioningArtifactParametersSchema>

export const ConstraintSummarySchema = z
  .object({
    Type: z
      .intersection(
        ConstraintTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of constraint.</p> <ul> <li> <p> <code>LAUNCH</code> </p> </li> <li> <p> <code>NOTIFICATION</code> </p> </li> <li> <p>STACKSET</p> </li> <li> <p> <code>TEMPLATE</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ConstraintDescriptionSchema,
        z.any().meta({ description: 'The description of the constraint.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about a constraint.' })
  .meta({ ref: 'ConstraintSummary' })

export type ConstraintSummary = z.infer<typeof ConstraintSummarySchema>

export const ConstraintSummariesSchema = z
  .array(ConstraintSummarySchema)
  .meta({ ref: 'ConstraintSummaries' })

export type ConstraintSummaries = z.infer<typeof ConstraintSummariesSchema>

export const InstructionTypeSchema = z.string().meta({ ref: 'InstructionType' })

export type InstructionType = z.infer<typeof InstructionTypeSchema>

export const InstructionValueSchema = z.string().meta({ ref: 'InstructionValue' })

export type InstructionValue = z.infer<typeof InstructionValueSchema>

export const UsageInstructionSchema = z
  .object({
    Type: z
      .intersection(
        InstructionTypeSchema,
        z.any().meta({ description: 'The usage instruction type for the value.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        InstructionValueSchema,
        z.any().meta({ description: 'The usage instruction value for this type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Additional information provided by the administrator.' })
  .meta({ ref: 'UsageInstruction' })

export type UsageInstruction = z.infer<typeof UsageInstructionSchema>

export const UsageInstructionsSchema = z
  .array(UsageInstructionSchema)
  .meta({ ref: 'UsageInstructions' })

export type UsageInstructions = z.infer<typeof UsageInstructionsSchema>

export const TagOptionValuesSchema = z.array(TagOptionValueSchema).meta({ ref: 'TagOptionValues' })

export type TagOptionValues = z.infer<typeof TagOptionValuesSchema>

export const TagOptionSummarySchema = z
  .object({
    Key: z
      .intersection(TagOptionKeySchema, z.any().meta({ description: 'The TagOption key.' }))
      .exactOptional(),
    Values: z
      .intersection(TagOptionValuesSchema, z.any().meta({ description: 'The TagOption value.' }))
      .exactOptional(),
  })
  .meta({ description: 'Summary information about a TagOption.' })
  .meta({ ref: 'TagOptionSummary' })

export type TagOptionSummary = z.infer<typeof TagOptionSummarySchema>

export const TagOptionSummariesSchema = z
  .array(TagOptionSummarySchema)
  .meta({ ref: 'TagOptionSummaries' })

export type TagOptionSummaries = z.infer<typeof TagOptionSummariesSchema>

export const StackSetAccountsSchema = z.array(AccountIdSchema).meta({ ref: 'StackSetAccounts' })

export type StackSetAccounts = z.infer<typeof StackSetAccountsSchema>

export const RegionSchema = z.string().meta({ ref: 'Region' })

export type Region = z.infer<typeof RegionSchema>

export const StackSetRegionsSchema = z.array(RegionSchema).meta({ ref: 'StackSetRegions' })

export type StackSetRegions = z.infer<typeof StackSetRegionsSchema>

export const ProvisioningArtifactPreferencesSchema = z
  .object({
    StackSetAccounts: z
      .intersection(
        StackSetAccountsSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more Amazon Web Services accounts where stack instances are deployed from the stack set. These accounts can be scoped in <code>ProvisioningPreferences$StackSetAccounts</code> and <code>UpdateProvisioningPreferences$StackSetAccounts</code>.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p>',
          }),
      )
      .exactOptional(),
    StackSetRegions: z
      .intersection(
        StackSetRegionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more Amazon Web Services Regions where stack instances are deployed from the stack set. These Regions can be scoped in <code>ProvisioningPreferences$StackSetRegions</code> and <code>UpdateProvisioningPreferences$StackSetRegions</code>.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The user-defined preferences that will be applied during product provisioning, unless overridden by <code>ProvisioningPreferences</code> or <code>UpdateProvisioningPreferences</code>.</p> <p>For more information on maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a> in the <i>CloudFormation User Guide</i>.</p>',
  })
  .meta({ ref: 'ProvisioningArtifactPreferences' })

export type ProvisioningArtifactPreferences = z.infer<typeof ProvisioningArtifactPreferencesSchema>

export const ProvisioningArtifactOutputKeySchema = z
  .string()
  .regex(/[a-zA-Z0-9]*/)
  .min(1)
  .max(255)
  .meta({ ref: 'ProvisioningArtifactOutputKey' })

export type ProvisioningArtifactOutputKey = z.infer<typeof ProvisioningArtifactOutputKeySchema>

export const OutputDescriptionSchema = z.string().max(1024).meta({ ref: 'OutputDescription' })

export type OutputDescription = z.infer<typeof OutputDescriptionSchema>

export const ProvisioningArtifactOutputSchema = z
  .object({
    Key: z
      .intersection(
        ProvisioningArtifactOutputKeySchema,
        z.any().meta({ description: 'The provisioning artifact output key.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        OutputDescriptionSchema,
        z.any().meta({ description: 'Description of the provisioning artifact output key.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provisioning artifact output.' })
  .meta({ ref: 'ProvisioningArtifactOutput' })

export type ProvisioningArtifactOutput = z.infer<typeof ProvisioningArtifactOutputSchema>

export const ProvisioningArtifactOutputsSchema = z
  .array(ProvisioningArtifactOutputSchema)
  .max(60)
  .meta({ ref: 'ProvisioningArtifactOutputs' })

export type ProvisioningArtifactOutputs = z.infer<typeof ProvisioningArtifactOutputsSchema>

export const DescribeProvisioningParametersOutputSchema = z
  .object({
    ProvisioningArtifactParameters: z
      .intersection(
        ProvisioningArtifactParametersSchema,
        z
          .any()
          .meta({ description: 'Information about the parameters used to provision the product.' }),
      )
      .exactOptional(),
    ConstraintSummaries: z
      .intersection(
        ConstraintSummariesSchema,
        z
          .any()
          .meta({
            description: 'Information about the constraints used to provision the product.',
          }),
      )
      .exactOptional(),
    UsageInstructions: z
      .intersection(
        UsageInstructionsSchema,
        z
          .any()
          .meta({
            description:
              'Any additional metadata specifically related to the provisioning of the product. For example, see the <code>Version</code> field of the CloudFormation template.',
          }),
      )
      .exactOptional(),
    TagOptions: z
      .intersection(
        TagOptionSummariesSchema,
        z
          .any()
          .meta({ description: 'Information about the TagOptions associated with the resource.' }),
      )
      .exactOptional(),
    ProvisioningArtifactPreferences: z
      .intersection(
        ProvisioningArtifactPreferencesSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about preferences, such as Regions and accounts, for the provisioning artifact.',
          }),
      )
      .exactOptional(),
    ProvisioningArtifactOutputs: z
      .intersection(
        ProvisioningArtifactOutputsSchema,
        z
          .any()
          .meta({
            description:
              'The output of the provisioning artifact.This property is deprecated and returns the Id and Description of the Provisioning Artifact. Use ProvisioningArtifactOutputKeys instead to get the Keys and Descriptions of the outputs.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    ProvisioningArtifactOutputKeys: z
      .intersection(
        ProvisioningArtifactOutputsSchema,
        z
          .any()
          .meta({
            description:
              'A list of the keys and descriptions of the outputs. These outputs can be referenced from a provisioned product launched from this provisioning artifact.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeProvisioningParametersOutput' })

export type DescribeProvisioningParametersOutput = z.infer<
  typeof DescribeProvisioningParametersOutputSchema
>

export const DescribeProvisioningParametersInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProductId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The product identifier. You must provide the product name or ID, but not both.',
          }),
      )
      .exactOptional(),
    ProductName: z
      .intersection(
        ProductViewNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the product. You must provide the name or ID, but not both.',
          }),
      )
      .exactOptional(),
    ProvisioningArtifactId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the provisioning artifact. You must provide the name or ID, but not both.',
          }),
      )
      .exactOptional(),
    ProvisioningArtifactName: z
      .intersection(
        ProvisioningArtifactNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the provisioning artifact. You must provide the name or ID, but not both.',
          }),
      )
      .exactOptional(),
    PathId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>. You must provide the name or ID, but not both.',
          }),
      )
      .exactOptional(),
    PathName: z
      .intersection(
        PortfolioDisplayNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the path. You must provide the name or ID, but not both.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeProvisioningParametersInput' })

export type DescribeProvisioningParametersInput = z.infer<
  typeof DescribeProvisioningParametersInputSchema
>

export const RecordStatusSchema = z
  .enum(['CREATED', 'IN_PROGRESS', 'IN_PROGRESS_IN_ERROR', 'SUCCEEDED', 'FAILED'])
  .meta({ ref: 'RecordStatus' })

export type RecordStatus = z.infer<typeof RecordStatusSchema>

export const RecordTypeSchema = z.string().meta({ ref: 'RecordType' })

export type RecordType = z.infer<typeof RecordTypeSchema>

export const ErrorCodeSchema = z.string().meta({ ref: 'ErrorCode' })

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorDescriptionSchema = z.string().meta({ ref: 'ErrorDescription' })

export type ErrorDescription = z.infer<typeof ErrorDescriptionSchema>

export const RecordErrorSchema = z
  .object({
    Code: z
      .intersection(
        ErrorCodeSchema,
        z.any().meta({ description: 'The numeric value of the error.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ErrorDescriptionSchema,
        z.any().meta({ description: 'The description of the error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The error code and description resulting from an operation.' })
  .meta({ ref: 'RecordError' })

export type RecordError = z.infer<typeof RecordErrorSchema>

export const RecordErrorsSchema = z.array(RecordErrorSchema).meta({ ref: 'RecordErrors' })

export type RecordErrors = z.infer<typeof RecordErrorsSchema>

export const RecordTagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .min(1)
  .max(128)
  .meta({ ref: 'RecordTagKey' })

export type RecordTagKey = z.infer<typeof RecordTagKeySchema>

export const RecordTagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .min(1)
  .max(256)
  .meta({ ref: 'RecordTagValue' })

export type RecordTagValue = z.infer<typeof RecordTagValueSchema>

export const RecordTagSchema = z
  .object({
    Key: z
      .intersection(RecordTagKeySchema, z.any().meta({ description: 'The key for this tag.' }))
      .exactOptional(),
    Value: z
      .intersection(RecordTagValueSchema, z.any().meta({ description: 'The value for this tag.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a tag, which is a key-value pair.' })
  .meta({ ref: 'RecordTag' })

export type RecordTag = z.infer<typeof RecordTagSchema>

export const RecordTagsSchema = z.array(RecordTagSchema).max(50).meta({ ref: 'RecordTags' })

export type RecordTags = z.infer<typeof RecordTagsSchema>

export const RecordDetailSchema = z
  .object({
    RecordId: z
      .intersection(IdSchema, z.any().meta({ description: 'The identifier of the record.' }))
      .exactOptional(),
    ProvisionedProductName: z
      .intersection(
        ProvisionedProductNameSchema,
        z.any().meta({ description: 'The user-friendly name of the provisioned product.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        RecordStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the provisioned product.</p> <ul> <li> <p> <code>CREATED</code> - The request was created but the operation has not started.</p> </li> <li> <p> <code>IN_PROGRESS</code> - The requested operation is in progress.</p> </li> <li> <p> <code>IN_PROGRESS_IN_ERROR</code> - The provisioned product is under change but the requested operation failed and some remediation is occurring. For example, a rollback.</p> </li> <li> <p> <code>SUCCEEDED</code> - The requested operation has successfully completed.</p> </li> <li> <p> <code>FAILED</code> - The requested operation has unsuccessfully completed. Investigate using the error messages returned.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        CreatedTimeSchema,
        z.any().meta({ description: 'The UTC time stamp of the creation time.' }),
      )
      .exactOptional(),
    UpdatedTime: z
      .intersection(
        UpdatedTimeSchema,
        z.any().meta({ description: 'The time when the record was last updated.' }),
      )
      .exactOptional(),
    ProvisionedProductType: z
      .intersection(
        ProvisionedProductTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of provisioned product. The supported values are <code>CFN_STACK</code> and <code>CFN_STACKSET</code>.',
          }),
      )
      .exactOptional(),
    RecordType: z
      .intersection(
        RecordTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The record type.</p> <ul> <li> <p> <code>PROVISION_PRODUCT</code> </p> </li> <li> <p> <code>UPDATE_PROVISIONED_PRODUCT</code> </p> </li> <li> <p> <code>TERMINATE_PROVISIONED_PRODUCT</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProvisionedProductId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The identifier of the provisioned product.' }),
      )
      .exactOptional(),
    ProductId: z
      .intersection(IdSchema, z.any().meta({ description: 'The product identifier.' }))
      .exactOptional(),
    ProvisioningArtifactId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The identifier of the provisioning artifact.' }),
      )
      .exactOptional(),
    PathId: z
      .intersection(IdSchema, z.any().meta({ description: 'The path identifier.' }))
      .exactOptional(),
    RecordErrors: z
      .intersection(RecordErrorsSchema, z.any().meta({ description: 'The errors that occurred.' }))
      .exactOptional(),
    RecordTags: z
      .intersection(RecordTagsSchema, z.any().meta({ description: 'One or more tags.' }))
      .exactOptional(),
    LaunchRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the launch role associated with the provisioned product.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a request operation.' })
  .meta({ ref: 'RecordDetail' })

export type RecordDetail = z.infer<typeof RecordDetailSchema>

export const OutputKeySchema = z.string().meta({ ref: 'OutputKey' })

export type OutputKey = z.infer<typeof OutputKeySchema>

export const OutputValueSchema = z.string().meta({ ref: 'OutputValue' })

export type OutputValue = z.infer<typeof OutputValueSchema>

export const RecordOutputSchema = z
  .object({
    OutputKey: z
      .intersection(OutputKeySchema, z.any().meta({ description: 'The output key.' }))
      .exactOptional(),
    OutputValue: z
      .intersection(OutputValueSchema, z.any().meta({ description: 'The output value.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the output.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The output for the product created as the result of a request. For example, the output for a CloudFormation-backed product that creates an S3 bucket would include the S3 bucket URL.',
  })
  .meta({ ref: 'RecordOutput' })

export type RecordOutput = z.infer<typeof RecordOutputSchema>

export const RecordOutputsSchema = z.array(RecordOutputSchema).meta({ ref: 'RecordOutputs' })

export type RecordOutputs = z.infer<typeof RecordOutputsSchema>

export const DescribeRecordOutputSchema = z
  .object({
    RecordDetail: z
      .intersection(
        RecordDetailSchema,
        z.any().meta({ description: 'Information about the product.' }),
      )
      .exactOptional(),
    RecordOutputs: z
      .intersection(
        RecordOutputsSchema,
        z
          .any()
          .meta({
            description:
              'Information about the product created as the result of a request. For example, the output for a CloudFormation-backed product that creates an S3 bucket would include the S3 bucket URL.',
          }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeRecordOutput' })

export type DescribeRecordOutput = z.infer<typeof DescribeRecordOutputSchema>

export const DescribeRecordInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Id: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The record identifier of the provisioned product. This identifier is returned by the request operation.',
        }),
    ),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeRecordInput' })

export type DescribeRecordInput = z.infer<typeof DescribeRecordInputSchema>

export const DescribeServiceActionOutputSchema = z
  .object({
    ServiceActionDetail: z
      .intersection(
        ServiceActionDetailSchema,
        z.any().meta({ description: 'Detailed information about the self-service action.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeServiceActionOutput' })

export type DescribeServiceActionOutput = z.infer<typeof DescribeServiceActionOutputSchema>

export const DescribeServiceActionInputSchema = z
  .object({
    Id: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The self-service action identifier.' }),
    ),
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeServiceActionInput' })

export type DescribeServiceActionInput = z.infer<typeof DescribeServiceActionInputSchema>

export const ExecutionParameterKeySchema = z
  .string()
  .min(1)
  .max(50)
  .meta({ ref: 'ExecutionParameterKey' })

export type ExecutionParameterKey = z.infer<typeof ExecutionParameterKeySchema>

export const ExecutionParameterTypeSchema = z
  .string()
  .min(1)
  .max(1024)
  .meta({ ref: 'ExecutionParameterType' })

export type ExecutionParameterType = z.infer<typeof ExecutionParameterTypeSchema>

export const ExecutionParameterValueSchema = z
  .string()
  .min(0)
  .max(512)
  .meta({ ref: 'ExecutionParameterValue' })

export type ExecutionParameterValue = z.infer<typeof ExecutionParameterValueSchema>

export const ExecutionParameterValueListSchema = z
  .array(ExecutionParameterValueSchema)
  .min(0)
  .max(25)
  .meta({ ref: 'ExecutionParameterValueList' })

export type ExecutionParameterValueList = z.infer<typeof ExecutionParameterValueListSchema>

export const ExecutionParameterSchema = z
  .object({
    Name: z
      .intersection(
        ExecutionParameterKeySchema,
        z.any().meta({ description: 'The name of the execution parameter.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ExecutionParameterTypeSchema,
        z.any().meta({ description: 'The execution parameter type.' }),
      )
      .exactOptional(),
    DefaultValues: z
      .intersection(
        ExecutionParameterValueListSchema,
        z.any().meta({ description: 'The default values for the execution parameter.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details of an execution parameter value that is passed to a self-service action when executed on a provisioned product.',
  })
  .meta({ ref: 'ExecutionParameter' })

export type ExecutionParameter = z.infer<typeof ExecutionParameterSchema>

export const ExecutionParametersSchema = z
  .array(ExecutionParameterSchema)
  .meta({ ref: 'ExecutionParameters' })

export type ExecutionParameters = z.infer<typeof ExecutionParametersSchema>

export const DescribeServiceActionExecutionParametersOutputSchema = z
  .object({
    ServiceActionParameters: z
      .intersection(
        ExecutionParametersSchema,
        z.any().meta({ description: 'The parameters of the self-service action.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeServiceActionExecutionParametersOutput' })

export type DescribeServiceActionExecutionParametersOutput = z.infer<
  typeof DescribeServiceActionExecutionParametersOutputSchema
>

export const DescribeServiceActionExecutionParametersInputSchema = z
  .object({
    ProvisionedProductId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the provisioned product.' }),
    ),
    ServiceActionId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The self-service action identifier.' }),
    ),
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeServiceActionExecutionParametersInput' })

export type DescribeServiceActionExecutionParametersInput = z.infer<
  typeof DescribeServiceActionExecutionParametersInputSchema
>

export const DescribeTagOptionOutputSchema = z
  .object({
    TagOptionDetail: z
      .intersection(
        TagOptionDetailSchema,
        z.any().meta({ description: 'Information about the TagOption.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeTagOptionOutput' })

export type DescribeTagOptionOutput = z.infer<typeof DescribeTagOptionOutputSchema>

export const DescribeTagOptionInputSchema = z
  .object({
    Id: z.intersection(
      TagOptionIdSchema,
      z.any().meta({ description: 'The TagOption identifier.' }),
    ),
  })
  .meta({ ref: 'DescribeTagOptionInput' })

export type DescribeTagOptionInput = z.infer<typeof DescribeTagOptionInputSchema>

export const DisableAWSOrganizationsAccessOutputSchema = z
  .object({})
  .meta({ ref: 'DisableAWSOrganizationsAccessOutput' })

export type DisableAWSOrganizationsAccessOutput = z.infer<
  typeof DisableAWSOrganizationsAccessOutputSchema
>

export const DisableAWSOrganizationsAccessInputSchema = z
  .object({})
  .meta({ ref: 'DisableAWSOrganizationsAccessInput' })

export type DisableAWSOrganizationsAccessInput = z.infer<
  typeof DisableAWSOrganizationsAccessInputSchema
>

export const DisassociateBudgetFromResourceOutputSchema = z
  .object({})
  .meta({ ref: 'DisassociateBudgetFromResourceOutput' })

export type DisassociateBudgetFromResourceOutput = z.infer<
  typeof DisassociateBudgetFromResourceOutputSchema
>

export const DisassociateBudgetFromResourceInputSchema = z
  .object({
    BudgetName: z.intersection(
      BudgetNameSchema,
      z.any().meta({ description: 'The name of the budget you want to disassociate.' }),
    ),
    ResourceId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The resource identifier you want to disassociate from. Either a portfolio-id or a product-id.',
        }),
    ),
  })
  .meta({ ref: 'DisassociateBudgetFromResourceInput' })

export type DisassociateBudgetFromResourceInput = z.infer<
  typeof DisassociateBudgetFromResourceInputSchema
>

export const DisassociatePrincipalFromPortfolioOutputSchema = z
  .object({})
  .meta({ ref: 'DisassociatePrincipalFromPortfolioOutput' })

export type DisassociatePrincipalFromPortfolioOutput = z.infer<
  typeof DisassociatePrincipalFromPortfolioOutputSchema
>

export const DisassociatePrincipalFromPortfolioInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PortfolioId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The portfolio identifier.' }),
    ),
    PrincipalARN: z.intersection(
      PrincipalARNSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the principal (user, role, or group). This field allows an ARN with no <code>accountID</code> if <code>PrincipalType</code> is <code>IAM_PATTERN</code>.',
        }),
    ),
    PrincipalType: z
      .intersection(
        PrincipalTypeSchema,
        z
          .any()
          .meta({
            description:
              'The supported value is <code>IAM</code> if you use a fully defined ARN, or <code>IAM_PATTERN</code> if you use no <code>accountID</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DisassociatePrincipalFromPortfolioInput' })

export type DisassociatePrincipalFromPortfolioInput = z.infer<
  typeof DisassociatePrincipalFromPortfolioInputSchema
>

export const DisassociateProductFromPortfolioOutputSchema = z
  .object({})
  .meta({ ref: 'DisassociateProductFromPortfolioOutput' })

export type DisassociateProductFromPortfolioOutput = z.infer<
  typeof DisassociateProductFromPortfolioOutputSchema
>

export const DisassociateProductFromPortfolioInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProductId: z.intersection(IdSchema, z.any().meta({ description: 'The product identifier.' })),
    PortfolioId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The portfolio identifier.' }),
    ),
  })
  .meta({ ref: 'DisassociateProductFromPortfolioInput' })

export type DisassociateProductFromPortfolioInput = z.infer<
  typeof DisassociateProductFromPortfolioInputSchema
>

export const DisassociateServiceActionFromProvisioningArtifactOutputSchema = z
  .object({})
  .meta({ ref: 'DisassociateServiceActionFromProvisioningArtifactOutput' })

export type DisassociateServiceActionFromProvisioningArtifactOutput = z.infer<
  typeof DisassociateServiceActionFromProvisioningArtifactOutputSchema
>

export const DisassociateServiceActionFromProvisioningArtifactInputSchema = z
  .object({
    ProductId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
        }),
    ),
    ProvisioningArtifactId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
        }),
    ),
    ServiceActionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
        }),
    ),
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DisassociateServiceActionFromProvisioningArtifactInput' })

export type DisassociateServiceActionFromProvisioningArtifactInput = z.infer<
  typeof DisassociateServiceActionFromProvisioningArtifactInputSchema
>

export const DisassociateTagOptionFromResourceOutputSchema = z
  .object({})
  .meta({ ref: 'DisassociateTagOptionFromResourceOutput' })

export type DisassociateTagOptionFromResourceOutput = z.infer<
  typeof DisassociateTagOptionFromResourceOutputSchema
>

export const DisassociateTagOptionFromResourceInputSchema = z
  .object({
    ResourceId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The resource identifier.' }),
    ),
    TagOptionId: z.intersection(
      TagOptionIdSchema,
      z.any().meta({ description: 'The TagOption identifier.' }),
    ),
  })
  .meta({ ref: 'DisassociateTagOptionFromResourceInput' })

export type DisassociateTagOptionFromResourceInput = z.infer<
  typeof DisassociateTagOptionFromResourceInputSchema
>

export const EnableAWSOrganizationsAccessOutputSchema = z
  .object({})
  .meta({ ref: 'EnableAWSOrganizationsAccessOutput' })

export type EnableAWSOrganizationsAccessOutput = z.infer<
  typeof EnableAWSOrganizationsAccessOutputSchema
>

export const EnableAWSOrganizationsAccessInputSchema = z
  .object({})
  .meta({ ref: 'EnableAWSOrganizationsAccessInput' })

export type EnableAWSOrganizationsAccessInput = z.infer<
  typeof EnableAWSOrganizationsAccessInputSchema
>

export const ExecuteProvisionedProductPlanOutputSchema = z
  .object({
    RecordDetail: z
      .intersection(
        RecordDetailSchema,
        z.any().meta({ description: 'Information about the result of provisioning the product.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ExecuteProvisionedProductPlanOutput' })

export type ExecuteProvisionedProductPlanOutput = z.infer<
  typeof ExecuteProvisionedProductPlanOutputSchema
>

export const ExecuteProvisionedProductPlanInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PlanId: z.intersection(IdSchema, z.any().meta({ description: 'The plan identifier.' })),
    IdempotencyToken: z.intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
        }),
    ),
  })
  .meta({ ref: 'ExecuteProvisionedProductPlanInput' })

export type ExecuteProvisionedProductPlanInput = z.infer<
  typeof ExecuteProvisionedProductPlanInputSchema
>

export const ExecuteProvisionedProductServiceActionOutputSchema = z
  .object({
    RecordDetail: z
      .intersection(
        RecordDetailSchema,
        z
          .any()
          .meta({
            description:
              'An object containing detailed information about the result of provisioning the product.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ExecuteProvisionedProductServiceActionOutput' })

export type ExecuteProvisionedProductServiceActionOutput = z.infer<
  typeof ExecuteProvisionedProductServiceActionOutputSchema
>

export const ExecutionParameterMapSchema = z
  .record(z.string(), ExecutionParameterValueListSchema)
  .meta({ ref: 'ExecutionParameterMap' })

export type ExecutionParameterMap = z.infer<typeof ExecutionParameterMapSchema>

export const ExecuteProvisionedProductServiceActionInputSchema = z
  .object({
    ProvisionedProductId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the provisioned product.' }),
    ),
    ServiceActionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
        }),
    ),
    ExecuteToken: z.intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description: 'An idempotency token that uniquely identifies the execute request.',
        }),
    ),
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ExecutionParameterMapSchema,
        z
          .any()
          .meta({
            description:
              'A map of all self-service action parameters and their values. If a provided parameter is of a special type, such as <code>TARGET</code>, the provided value will override the default value generated by Service Catalog. If the parameters field is not provided, no additional parameters are passed and default values will be used for any special parameters such as <code>TARGET</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ExecuteProvisionedProductServiceActionInput' })

export type ExecuteProvisionedProductServiceActionInput = z.infer<
  typeof ExecuteProvisionedProductServiceActionInputSchema
>

export const AccessStatusSchema = z
  .enum(['ENABLED', 'UNDER_CHANGE', 'DISABLED'])
  .meta({ ref: 'AccessStatus' })

export type AccessStatus = z.infer<typeof AccessStatusSchema>

export const GetAWSOrganizationsAccessStatusOutputSchema = z
  .object({
    AccessStatus: z
      .intersection(
        AccessStatusSchema,
        z.any().meta({ description: 'The status of the portfolio share feature.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetAWSOrganizationsAccessStatusOutput' })

export type GetAWSOrganizationsAccessStatusOutput = z.infer<
  typeof GetAWSOrganizationsAccessStatusOutputSchema
>

export const GetAWSOrganizationsAccessStatusInputSchema = z
  .object({})
  .meta({ ref: 'GetAWSOrganizationsAccessStatusInput' })

export type GetAWSOrganizationsAccessStatusInput = z.infer<
  typeof GetAWSOrganizationsAccessStatusInputSchema
>

export const GetProvisionedProductOutputsOutputSchema = z
  .object({
    Outputs: z
      .intersection(
        RecordOutputsSchema,
        z
          .any()
          .meta({
            description:
              'Information about the product created as the result of a request. For example, the output for a CloudFormation-backed product that creates an S3 bucket would include the S3 bucket URL. ',
          }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetProvisionedProductOutputsOutput' })

export type GetProvisionedProductOutputsOutput = z.infer<
  typeof GetProvisionedProductOutputsOutputSchema
>

export const OutputKeysSchema = z.array(OutputKeySchema).max(60).meta({ ref: 'OutputKeys' })

export type OutputKeys = z.infer<typeof OutputKeysSchema>

export const GetProvisionedProductOutputsInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProvisionedProductId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the provisioned product that you want the outputs from.',
          }),
      )
      .exactOptional(),
    ProvisionedProductName: z
      .intersection(
        ProvisionedProductNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the provisioned product that you want the outputs from.',
          }),
      )
      .exactOptional(),
    OutputKeys: z
      .intersection(
        OutputKeysSchema,
        z
          .any()
          .meta({
            description:
              'The list of keys that the API should return with their values. If none are provided, the API will return all outputs of the provisioned product.',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetProvisionedProductOutputsInput' })

export type GetProvisionedProductOutputsInput = z.infer<
  typeof GetProvisionedProductOutputsInputSchema
>

export const ImportAsProvisionedProductOutputSchema = z
  .object({ RecordDetail: RecordDetailSchema.exactOptional() })
  .meta({ ref: 'ImportAsProvisionedProductOutput' })

export type ImportAsProvisionedProductOutput = z.infer<
  typeof ImportAsProvisionedProductOutputSchema
>

export const PhysicalIdSchema = z.string().meta({ ref: 'PhysicalId' })

export type PhysicalId = z.infer<typeof PhysicalIdSchema>

export const ImportAsProvisionedProductInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProductId: z.intersection(IdSchema, z.any().meta({ description: 'The product identifier.' })),
    ProvisioningArtifactId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the provisioning artifact.' }),
    ),
    ProvisionedProductName: z.intersection(
      ProvisionedProductNameSchema,
      z
        .any()
        .meta({
          description:
            'The user-friendly name of the provisioned product. The value must be unique for the Amazon Web Services account. The name cannot be updated after the product is provisioned. ',
        }),
    ),
    PhysicalId: z.intersection(
      PhysicalIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of the resource to be imported. It only currently supports CloudFormation stack IDs.',
        }),
    ),
    IdempotencyToken: z.intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
        }),
    ),
  })
  .meta({ ref: 'ImportAsProvisionedProductInput' })

export type ImportAsProvisionedProductInput = z.infer<typeof ImportAsProvisionedProductInputSchema>

export const PortfolioDetailsSchema = z
  .array(PortfolioDetailSchema)
  .meta({ ref: 'PortfolioDetails' })

export type PortfolioDetails = z.infer<typeof PortfolioDetailsSchema>

export const ListAcceptedPortfolioSharesOutputSchema = z
  .object({
    PortfolioDetails: z
      .intersection(
        PortfolioDetailsSchema,
        z.any().meta({ description: 'Information about the portfolios.' }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAcceptedPortfolioSharesOutput' })

export type ListAcceptedPortfolioSharesOutput = z.infer<
  typeof ListAcceptedPortfolioSharesOutputSchema
>

export const ListAcceptedPortfolioSharesInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeMax100Schema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
    PortfolioShareType: z
      .intersection(
        PortfolioShareTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of shared portfolios to list. The default is to list imported portfolios.</p> <ul> <li> <p> <code>AWS_ORGANIZATIONS</code> - List portfolios accepted and shared via organizational sharing by the management account or delegated administrator of your organization.</p> </li> <li> <p> <code>AWS_SERVICECATALOG</code> - Deprecated type.</p> </li> <li> <p> <code>IMPORTED</code> - List imported portfolios that have been accepted and shared through account-to-account sharing.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAcceptedPortfolioSharesInput' })

export type ListAcceptedPortfolioSharesInput = z.infer<
  typeof ListAcceptedPortfolioSharesInputSchema
>

export const ListBudgetsForResourceOutputSchema = z
  .object({
    Budgets: z
      .intersection(
        BudgetsSchema,
        z.any().meta({ description: 'Information about the associated budgets.' }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListBudgetsForResourceOutput' })

export type ListBudgetsForResourceOutput = z.infer<typeof ListBudgetsForResourceOutputSchema>

export const ListBudgetsForResourceInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ResourceId: z.intersection(IdSchema, z.any().meta({ description: 'The resource identifier.' })),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListBudgetsForResourceInput' })

export type ListBudgetsForResourceInput = z.infer<typeof ListBudgetsForResourceInputSchema>

export const ConstraintDetailsSchema = z
  .array(ConstraintDetailSchema)
  .meta({ ref: 'ConstraintDetails' })

export type ConstraintDetails = z.infer<typeof ConstraintDetailsSchema>

export const ListConstraintsForPortfolioOutputSchema = z
  .object({
    ConstraintDetails: z
      .intersection(
        ConstraintDetailsSchema,
        z.any().meta({ description: 'Information about the constraints.' }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListConstraintsForPortfolioOutput' })

export type ListConstraintsForPortfolioOutput = z.infer<
  typeof ListConstraintsForPortfolioOutputSchema
>

export const ListConstraintsForPortfolioInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PortfolioId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The portfolio identifier.' }),
    ),
    ProductId: z
      .intersection(IdSchema, z.any().meta({ description: 'The product identifier.' }))
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListConstraintsForPortfolioInput' })

export type ListConstraintsForPortfolioInput = z.infer<
  typeof ListConstraintsForPortfolioInputSchema
>

export const LaunchPathSummarySchema = z
  .object({
    Id: z
      .intersection(IdSchema, z.any().meta({ description: 'The identifier of the product path.' }))
      .exactOptional(),
    ConstraintSummaries: z
      .intersection(
        ConstraintSummariesSchema,
        z.any().meta({ description: 'The constraints on the portfolio-product relationship.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'The tags associated with this product path.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        PortfolioNameSchema,
        z.any().meta({ description: 'The name of the portfolio that contains the product. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about a product path for a user.' })
  .meta({ ref: 'LaunchPathSummary' })

export type LaunchPathSummary = z.infer<typeof LaunchPathSummarySchema>

export const LaunchPathSummariesSchema = z
  .array(LaunchPathSummarySchema)
  .meta({ ref: 'LaunchPathSummaries' })

export type LaunchPathSummaries = z.infer<typeof LaunchPathSummariesSchema>

export const ListLaunchPathsOutputSchema = z
  .object({
    LaunchPathSummaries: z
      .intersection(
        LaunchPathSummariesSchema,
        z.any().meta({ description: 'Information about the launch path.' }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLaunchPathsOutput' })

export type ListLaunchPathsOutput = z.infer<typeof ListLaunchPathsOutputSchema>

export const ListLaunchPathsInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProductId: z.intersection(IdSchema, z.any().meta({ description: 'The product identifier.' })),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLaunchPathsInput' })

export type ListLaunchPathsInput = z.infer<typeof ListLaunchPathsInputSchema>

export const OrganizationNodesSchema = z
  .array(OrganizationNodeSchema)
  .meta({ ref: 'OrganizationNodes' })

export type OrganizationNodes = z.infer<typeof OrganizationNodesSchema>

export const ListOrganizationPortfolioAccessOutputSchema = z
  .object({
    OrganizationNodes: z
      .intersection(
        OrganizationNodesSchema,
        z.any().meta({ description: 'Displays information about the organization nodes.' }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListOrganizationPortfolioAccessOutput' })

export type ListOrganizationPortfolioAccessOutput = z.infer<
  typeof ListOrganizationPortfolioAccessOutputSchema
>

export const ListOrganizationPortfolioAccessInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PortfolioId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The portfolio identifier. For example, <code>port-2abcdext3y5fk</code>.',
        }),
    ),
    OrganizationNodeType: z.intersection(
      OrganizationNodeTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The organization node type that will be returned in the output.</p> <ul> <li> <p> <code>ORGANIZATION</code> - Organization that has access to the portfolio. </p> </li> <li> <p> <code>ORGANIZATIONAL_UNIT</code> - Organizational unit that has access to the portfolio within your organization.</p> </li> <li> <p> <code>ACCOUNT</code> - Account that has access to the portfolio within your organization.</p> </li> </ul>',
        }),
    ),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListOrganizationPortfolioAccessInput' })

export type ListOrganizationPortfolioAccessInput = z.infer<
  typeof ListOrganizationPortfolioAccessInputSchema
>

export const AccountIdsSchema = z.array(AccountIdSchema).meta({ ref: 'AccountIds' })

export type AccountIds = z.infer<typeof AccountIdsSchema>

export const ListPortfolioAccessOutputSchema = z
  .object({
    AccountIds: z
      .intersection(
        AccountIdsSchema,
        z
          .any()
          .meta({
            description:
              'Information about the Amazon Web Services accounts with access to the portfolio.',
          }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPortfolioAccessOutput' })

export type ListPortfolioAccessOutput = z.infer<typeof ListPortfolioAccessOutputSchema>

export const ListPortfolioAccessInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PortfolioId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The portfolio identifier.' }),
    ),
    OrganizationParentId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of an organization node the portfolio is shared with. All children of this node with an inherited portfolio share will be returned.',
          }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeMax100Schema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPortfolioAccessInput' })

export type ListPortfolioAccessInput = z.infer<typeof ListPortfolioAccessInputSchema>

export const ListPortfoliosOutputSchema = z
  .object({
    PortfolioDetails: z
      .intersection(
        PortfolioDetailsSchema,
        z.any().meta({ description: 'Information about the portfolios.' }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPortfoliosOutput' })

export type ListPortfoliosOutput = z.infer<typeof ListPortfoliosOutputSchema>

export const ListPortfoliosInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeMax100Schema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPortfoliosInput' })

export type ListPortfoliosInput = z.infer<typeof ListPortfoliosInputSchema>

export const ListPortfoliosForProductOutputSchema = z
  .object({
    PortfolioDetails: z
      .intersection(
        PortfolioDetailsSchema,
        z.any().meta({ description: 'Information about the portfolios.' }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPortfoliosForProductOutput' })

export type ListPortfoliosForProductOutput = z.infer<typeof ListPortfoliosForProductOutputSchema>

export const ListPortfoliosForProductInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProductId: z.intersection(IdSchema, z.any().meta({ description: 'The product identifier.' })),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeMax100Schema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPortfoliosForProductInput' })

export type ListPortfoliosForProductInput = z.infer<typeof ListPortfoliosForProductInputSchema>

export const PrincipalSchema = z
  .object({
    PrincipalARN: z
      .intersection(
        PrincipalARNSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the principal (user, role, or group). This field allows for an ARN with no <code>accountID</code> if the <code>PrincipalType</code> is an <code>IAM_PATTERN</code>. ',
          }),
      )
      .exactOptional(),
    PrincipalType: z
      .intersection(
        PrincipalTypeSchema,
        z
          .any()
          .meta({
            description:
              'The principal type. The supported value is <code>IAM</code> if you use a fully defined ARN, or <code>IAM_PATTERN</code> if you use an ARN with no <code>accountID</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a principal.' })
  .meta({ ref: 'Principal' })

export type Principal = z.infer<typeof PrincipalSchema>

export const PrincipalsSchema = z.array(PrincipalSchema).meta({ ref: 'Principals' })

export type Principals = z.infer<typeof PrincipalsSchema>

export const ListPrincipalsForPortfolioOutputSchema = z
  .object({
    Principals: z
      .intersection(
        PrincipalsSchema,
        z
          .any()
          .meta({
            description:
              'The <code>PrincipalARN</code>s and corresponding <code>PrincipalType</code>s associated with the portfolio.',
          }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPrincipalsForPortfolioOutput' })

export type ListPrincipalsForPortfolioOutput = z.infer<
  typeof ListPrincipalsForPortfolioOutputSchema
>

export const ListPrincipalsForPortfolioInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PortfolioId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The portfolio identifier.' }),
    ),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPrincipalsForPortfolioInput' })

export type ListPrincipalsForPortfolioInput = z.infer<typeof ListPrincipalsForPortfolioInputSchema>

export const ProvisionedProductPlanSummarySchema = z
  .object({
    PlanName: z
      .intersection(
        ProvisionedProductPlanNameSchema,
        z.any().meta({ description: 'The name of the plan.' }),
      )
      .exactOptional(),
    PlanId: z
      .intersection(IdSchema, z.any().meta({ description: 'The plan identifier.' }))
      .exactOptional(),
    ProvisionProductId: z
      .intersection(IdSchema, z.any().meta({ description: 'The product identifier.' }))
      .exactOptional(),
    ProvisionProductName: z
      .intersection(
        ProvisionedProductNameSchema,
        z.any().meta({ description: 'The user-friendly name of the provisioned product.' }),
      )
      .exactOptional(),
    PlanType: z
      .intersection(
        ProvisionedProductPlanTypeSchema,
        z.any().meta({ description: 'The plan type.' }),
      )
      .exactOptional(),
    ProvisioningArtifactId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The identifier of the provisioning artifact.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about a plan.' })
  .meta({ ref: 'ProvisionedProductPlanSummary' })

export type ProvisionedProductPlanSummary = z.infer<typeof ProvisionedProductPlanSummarySchema>

export const ProvisionedProductPlansSchema = z
  .array(ProvisionedProductPlanSummarySchema)
  .meta({ ref: 'ProvisionedProductPlans' })

export type ProvisionedProductPlans = z.infer<typeof ProvisionedProductPlansSchema>

export const ListProvisionedProductPlansOutputSchema = z
  .object({
    ProvisionedProductPlans: z
      .intersection(
        ProvisionedProductPlansSchema,
        z.any().meta({ description: 'Information about the plans.' }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListProvisionedProductPlansOutput' })

export type ListProvisionedProductPlansOutput = z.infer<
  typeof ListProvisionedProductPlansOutputSchema
>

export const AccessLevelFilterKeySchema = z
  .enum(['Account', 'Role', 'User'])
  .meta({ ref: 'AccessLevelFilterKey' })

export type AccessLevelFilterKey = z.infer<typeof AccessLevelFilterKeySchema>

export const AccessLevelFilterValueSchema = z.string().meta({ ref: 'AccessLevelFilterValue' })

export type AccessLevelFilterValue = z.infer<typeof AccessLevelFilterValueSchema>

export const AccessLevelFilterSchema = z
  .object({
    Key: z
      .intersection(
        AccessLevelFilterKeySchema,
        z
          .any()
          .meta({
            description:
              '<p>The access level.</p> <ul> <li> <p> <code>Account</code> - Filter results based on the account.</p> </li> <li> <p> <code>Role</code> - Filter results based on the federated role of the specified user.</p> </li> <li> <p> <code>User</code> - Filter results based on the specified user.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        AccessLevelFilterValueSchema,
        z
          .any()
          .meta({
            description:
              'The user to which the access level applies. The only supported value is <code>Self</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The access level to use to filter results.' })
  .meta({ ref: 'AccessLevelFilter' })

export type AccessLevelFilter = z.infer<typeof AccessLevelFilterSchema>

export const ListProvisionedProductPlansInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProvisionProductId: z
      .intersection(IdSchema, z.any().meta({ description: 'The product identifier.' }))
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
    AccessLevelFilter: z
      .intersection(
        AccessLevelFilterSchema,
        z
          .any()
          .meta({
            description:
              'The access level to use to obtain results. The default is <code>User</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListProvisionedProductPlansInput' })

export type ListProvisionedProductPlansInput = z.infer<
  typeof ListProvisionedProductPlansInputSchema
>

export const ProvisioningArtifactDetailsSchema = z
  .array(ProvisioningArtifactDetailSchema)
  .meta({ ref: 'ProvisioningArtifactDetails' })

export type ProvisioningArtifactDetails = z.infer<typeof ProvisioningArtifactDetailsSchema>

export const ListProvisioningArtifactsOutputSchema = z
  .object({
    ProvisioningArtifactDetails: z
      .intersection(
        ProvisioningArtifactDetailsSchema,
        z.any().meta({ description: 'Information about the provisioning artifacts.' }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListProvisioningArtifactsOutput' })

export type ListProvisioningArtifactsOutput = z.infer<typeof ListProvisioningArtifactsOutputSchema>

export const ListProvisioningArtifactsInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProductId: z.intersection(IdSchema, z.any().meta({ description: 'The product identifier.' })),
  })
  .meta({ ref: 'ListProvisioningArtifactsInput' })

export type ListProvisioningArtifactsInput = z.infer<typeof ListProvisioningArtifactsInputSchema>

export const ProvisioningArtifactViewSchema = z
  .object({
    ProductViewSummary: z
      .intersection(
        ProductViewSummarySchema,
        z.any().meta({ description: 'Summary information about a product view.' }),
      )
      .exactOptional(),
    ProvisioningArtifact: z
      .intersection(
        ProvisioningArtifactSchema,
        z
          .any()
          .meta({
            description:
              'Information about a provisioning artifact. A provisioning artifact is also known as a product version.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains summary information about a product view and a provisioning artifact.',
  })
  .meta({ ref: 'ProvisioningArtifactView' })

export type ProvisioningArtifactView = z.infer<typeof ProvisioningArtifactViewSchema>

export const ProvisioningArtifactViewsSchema = z
  .array(ProvisioningArtifactViewSchema)
  .meta({ ref: 'ProvisioningArtifactViews' })

export type ProvisioningArtifactViews = z.infer<typeof ProvisioningArtifactViewsSchema>

export const ListProvisioningArtifactsForServiceActionOutputSchema = z
  .object({
    ProvisioningArtifactViews: z
      .intersection(
        ProvisioningArtifactViewsSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects with information about product views and provisioning artifacts.',
          }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListProvisioningArtifactsForServiceActionOutput' })

export type ListProvisioningArtifactsForServiceActionOutput = z.infer<
  typeof ListProvisioningArtifactsForServiceActionOutputSchema
>

export const ListProvisioningArtifactsForServiceActionInputSchema = z
  .object({
    ServiceActionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
        }),
    ),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListProvisioningArtifactsForServiceActionInput' })

export type ListProvisioningArtifactsForServiceActionInput = z.infer<
  typeof ListProvisioningArtifactsForServiceActionInputSchema
>

export const RecordDetailsSchema = z.array(RecordDetailSchema).meta({ ref: 'RecordDetails' })

export type RecordDetails = z.infer<typeof RecordDetailsSchema>

export const ListRecordHistoryOutputSchema = z
  .object({
    RecordDetails: z
      .intersection(
        RecordDetailsSchema,
        z.any().meta({ description: 'The records, in reverse chronological order.' }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRecordHistoryOutput' })

export type ListRecordHistoryOutput = z.infer<typeof ListRecordHistoryOutputSchema>

export const SearchFilterKeySchema = z.string().meta({ ref: 'SearchFilterKey' })

export type SearchFilterKey = z.infer<typeof SearchFilterKeySchema>

export const SearchFilterValueSchema = z.string().meta({ ref: 'SearchFilterValue' })

export type SearchFilterValue = z.infer<typeof SearchFilterValueSchema>

export const ListRecordHistorySearchFilterSchema = z
  .object({
    Key: z
      .intersection(
        SearchFilterKeySchema,
        z
          .any()
          .meta({
            description:
              '<p>The filter key.</p> <ul> <li> <p> <code>product</code> - Filter results based on the specified product identifier.</p> </li> <li> <p> <code>provisionedproduct</code> - Filter results based on the provisioned product identifier.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(SearchFilterValueSchema, z.any().meta({ description: 'The filter value.' }))
      .exactOptional(),
  })
  .meta({ description: 'The search filter to use when listing history records.' })
  .meta({ ref: 'ListRecordHistorySearchFilter' })

export type ListRecordHistorySearchFilter = z.infer<typeof ListRecordHistorySearchFilterSchema>

export const ListRecordHistoryInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    AccessLevelFilter: z
      .intersection(
        AccessLevelFilterSchema,
        z
          .any()
          .meta({
            description:
              'The access level to use to obtain results. The default is <code>User</code>.',
          }),
      )
      .exactOptional(),
    SearchFilter: z
      .intersection(
        ListRecordHistorySearchFilterSchema,
        z.any().meta({ description: 'The search filter to scope the results.' }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRecordHistoryInput' })

export type ListRecordHistoryInput = z.infer<typeof ListRecordHistoryInputSchema>

export const ResourceDetailIdSchema = z.string().meta({ ref: 'ResourceDetailId' })

export type ResourceDetailId = z.infer<typeof ResourceDetailIdSchema>

export const ResourceDetailARNSchema = z.string().meta({ ref: 'ResourceDetailARN' })

export type ResourceDetailARN = z.infer<typeof ResourceDetailARNSchema>

export const ResourceDetailNameSchema = z.string().meta({ ref: 'ResourceDetailName' })

export type ResourceDetailName = z.infer<typeof ResourceDetailNameSchema>

export const ResourceDetailDescriptionSchema = z.string().meta({ ref: 'ResourceDetailDescription' })

export type ResourceDetailDescription = z.infer<typeof ResourceDetailDescriptionSchema>

export const ResourceDetailCreatedTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'ResourceDetailCreatedTime' })

export type ResourceDetailCreatedTime = z.infer<typeof ResourceDetailCreatedTimeSchema>

export const ResourceDetailSchema = z
  .object({
    Id: z
      .intersection(
        ResourceDetailIdSchema,
        z.any().meta({ description: 'The identifier of the resource.' }),
      )
      .exactOptional(),
    ARN: z
      .intersection(
        ResourceDetailARNSchema,
        z.any().meta({ description: 'The ARN of the resource.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ResourceDetailNameSchema,
        z.any().meta({ description: 'The name of the resource.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ResourceDetailDescriptionSchema,
        z.any().meta({ description: 'The description of the resource.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        ResourceDetailCreatedTimeSchema,
        z.any().meta({ description: 'The creation time of the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a resource.' })
  .meta({ ref: 'ResourceDetail' })

export type ResourceDetail = z.infer<typeof ResourceDetailSchema>

export const ResourceDetailsSchema = z.array(ResourceDetailSchema).meta({ ref: 'ResourceDetails' })

export type ResourceDetails = z.infer<typeof ResourceDetailsSchema>

export const ListResourcesForTagOptionOutputSchema = z
  .object({
    ResourceDetails: z
      .intersection(
        ResourceDetailsSchema,
        z.any().meta({ description: 'Information about the resources.' }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListResourcesForTagOptionOutput' })

export type ListResourcesForTagOptionOutput = z.infer<typeof ListResourcesForTagOptionOutputSchema>

export const ResourceTypeSchema = z.string().meta({ ref: 'ResourceType' })

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const ListResourcesForTagOptionInputSchema = z
  .object({
    TagOptionId: z.intersection(
      TagOptionIdSchema,
      z.any().meta({ description: 'The TagOption identifier.' }),
    ),
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The resource type.</p> <ul> <li> <p> <code>Portfolio</code> </p> </li> <li> <p> <code>Product</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListResourcesForTagOptionInput' })

export type ListResourcesForTagOptionInput = z.infer<typeof ListResourcesForTagOptionInputSchema>

export const ServiceActionSummariesSchema = z
  .array(ServiceActionSummarySchema)
  .meta({ ref: 'ServiceActionSummaries' })

export type ServiceActionSummaries = z.infer<typeof ServiceActionSummariesSchema>

export const ListServiceActionsOutputSchema = z
  .object({
    ServiceActionSummaries: z
      .intersection(
        ServiceActionSummariesSchema,
        z
          .any()
          .meta({
            description:
              'An object containing information about the service actions associated with the provisioning artifact.',
          }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListServiceActionsOutput' })

export type ListServiceActionsOutput = z.infer<typeof ListServiceActionsOutputSchema>

export const ListServiceActionsInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListServiceActionsInput' })

export type ListServiceActionsInput = z.infer<typeof ListServiceActionsInputSchema>

export const ListServiceActionsForProvisioningArtifactOutputSchema = z
  .object({
    ServiceActionSummaries: z
      .intersection(
        ServiceActionSummariesSchema,
        z
          .any()
          .meta({
            description:
              'An object containing information about the self-service actions associated with the provisioning artifact.',
          }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListServiceActionsForProvisioningArtifactOutput' })

export type ListServiceActionsForProvisioningArtifactOutput = z.infer<
  typeof ListServiceActionsForProvisioningArtifactOutputSchema
>

export const ListServiceActionsForProvisioningArtifactInputSchema = z
  .object({
    ProductId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
        }),
    ),
    ProvisioningArtifactId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
        }),
    ),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListServiceActionsForProvisioningArtifactInput' })

export type ListServiceActionsForProvisioningArtifactInput = z.infer<
  typeof ListServiceActionsForProvisioningArtifactInputSchema
>

export const StackInstanceStatusSchema = z
  .enum(['CURRENT', 'OUTDATED', 'INOPERABLE'])
  .meta({ ref: 'StackInstanceStatus' })

export type StackInstanceStatus = z.infer<typeof StackInstanceStatusSchema>

export const StackInstanceSchema = z
  .object({
    Account: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon Web Services account that the stack instance is associated with.',
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        RegionSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon Web Services Region that the stack instance is associated with.',
          }),
      )
      .exactOptional(),
    StackInstanceStatus: z
      .intersection(
        StackInstanceStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the stack instance, in terms of its synchronization with its associated stack set. </p> <ul> <li> <p> <code>INOPERABLE</code>: A <code>DeleteStackInstances</code> operation has failed and left the stack in an unstable state. Stacks in this state are excluded from further <code>UpdateStackSet</code> operations. You might need to perform a <code>DeleteStackInstances</code> operation, with <code>RetainStacks</code> set to true, to delete the stack instance, and then delete the stack manually. </p> </li> <li> <p> <code>OUTDATED</code>: The stack isn't currently up to date with the stack set because either the associated stack failed during a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation, or the stack was part of a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation that failed or was stopped before the stack was created or updated.</p> </li> <li> <p> <code>CURRENT</code>: The stack is currently up to date with the stack set.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "An CloudFormation stack, in a specific account and Region, that's part of a stack set operation. A stack instance is a reference to an attempted or actual stack in a given account within a given Region. A stack instance can exist without a stack—for example, if the stack couldn't be created for some reason. A stack instance is associated with only one stack set. Each stack instance contains the ID of its associated stack set, as well as the ID of the actual stack and the stack status. ",
  })
  .meta({ ref: 'StackInstance' })

export type StackInstance = z.infer<typeof StackInstanceSchema>

export const StackInstancesSchema = z.array(StackInstanceSchema).meta({ ref: 'StackInstances' })

export type StackInstances = z.infer<typeof StackInstancesSchema>

export const ListStackInstancesForProvisionedProductOutputSchema = z
  .object({
    StackInstances: z
      .intersection(StackInstancesSchema, z.any().meta({ description: 'List of stack instances.' }))
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListStackInstancesForProvisionedProductOutput' })

export type ListStackInstancesForProvisionedProductOutput = z.infer<
  typeof ListStackInstancesForProvisionedProductOutputSchema
>

export const ListStackInstancesForProvisionedProductInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProvisionedProductId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the provisioned product.' }),
    ),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListStackInstancesForProvisionedProductInput' })

export type ListStackInstancesForProvisionedProductInput = z.infer<
  typeof ListStackInstancesForProvisionedProductInputSchema
>

export const ListTagOptionsOutputSchema = z
  .object({
    TagOptionDetails: z
      .intersection(
        TagOptionDetailsSchema,
        z.any().meta({ description: 'Information about the TagOptions.' }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagOptionsOutput' })

export type ListTagOptionsOutput = z.infer<typeof ListTagOptionsOutputSchema>

export const ListTagOptionsFiltersSchema = z
  .object({
    Key: z
      .intersection(TagOptionKeySchema, z.any().meta({ description: 'The TagOption key.' }))
      .exactOptional(),
    Value: z
      .intersection(TagOptionValueSchema, z.any().meta({ description: 'The TagOption value.' }))
      .exactOptional(),
    Active: z
      .intersection(TagOptionActiveSchema, z.any().meta({ description: 'The active state.' }))
      .exactOptional(),
  })
  .meta({ description: 'Filters to use when listing TagOptions.' })
  .meta({ ref: 'ListTagOptionsFilters' })

export type ListTagOptionsFilters = z.infer<typeof ListTagOptionsFiltersSchema>

export const ListTagOptionsInputSchema = z
  .object({
    Filters: z
      .intersection(
        ListTagOptionsFiltersSchema,
        z
          .any()
          .meta({
            description:
              'The search filters. If no search filters are specified, the output includes all TagOptions.',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagOptionsInput' })

export type ListTagOptionsInput = z.infer<typeof ListTagOptionsInputSchema>

export const NotifyProvisionProductEngineWorkflowResultOutputSchema = z
  .object({})
  .meta({ ref: 'NotifyProvisionProductEngineWorkflowResultOutput' })

export type NotifyProvisionProductEngineWorkflowResultOutput = z.infer<
  typeof NotifyProvisionProductEngineWorkflowResultOutputSchema
>

export const EngineWorkflowTokenSchema = z
  .string()
  .regex(/[0-9A-Za-z+\/=]+/)
  .min(1)
  .max(20000)
  .meta({ ref: 'EngineWorkflowToken' })

export type EngineWorkflowToken = z.infer<typeof EngineWorkflowTokenSchema>

export const EngineWorkflowStatusSchema = z
  .enum(['SUCCEEDED', 'FAILED'])
  .meta({ ref: 'EngineWorkflowStatus' })

export type EngineWorkflowStatus = z.infer<typeof EngineWorkflowStatusSchema>

export const EngineWorkflowFailureReasonSchema = z
  .string()
  .regex(/[\u0009\u000a\u000d\u0020-\uD7FF\uE000-\uFFFD]*/)
  .min(1)
  .max(2048)
  .meta({ ref: 'EngineWorkflowFailureReason' })

export type EngineWorkflowFailureReason = z.infer<typeof EngineWorkflowFailureReasonSchema>

export const UniqueTagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)
  .meta({ ref: 'UniqueTagKey' })

export type UniqueTagKey = z.infer<typeof UniqueTagKeySchema>

export const UniqueTagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(256)
  .meta({ ref: 'UniqueTagValue' })

export type UniqueTagValue = z.infer<typeof UniqueTagValueSchema>

export const UniqueTagResourceIdentifierSchema = z
  .object({
    Key: z
      .intersection(
        UniqueTagKeySchema,
        z.any().meta({ description: " A unique key that's attached to a resource. " }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        UniqueTagValueSchema,
        z.any().meta({ description: " A unique value that's attached to a resource. " }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The unique key-value pair for a tag that identifies provisioned product resources. ',
  })
  .meta({ ref: 'UniqueTagResourceIdentifier' })

export type UniqueTagResourceIdentifier = z.infer<typeof UniqueTagResourceIdentifierSchema>

export const EngineWorkflowResourceIdentifierSchema = z
  .object({
    UniqueTag: z
      .intersection(
        UniqueTagResourceIdentifierSchema,
        z
          .any()
          .meta({
            description:
              ' The unique key-value pair for a tag that identifies provisioned product resources. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The ID for the provisioned product resources that are part of a resource group. ',
  })
  .meta({ ref: 'EngineWorkflowResourceIdentifier' })

export type EngineWorkflowResourceIdentifier = z.infer<
  typeof EngineWorkflowResourceIdentifierSchema
>

export const NotifyProvisionProductEngineWorkflowResultInputSchema = z
  .object({
    WorkflowToken: z.intersection(
      EngineWorkflowTokenSchema,
      z
        .any()
        .meta({
          description:
            ' The encrypted contents of the provisioning engine execution payload that Service Catalog sends after the Terraform product provisioning workflow starts. ',
        }),
    ),
    RecordId: z.intersection(
      IdSchema,
      z.any().meta({ description: ' The identifier of the record. ' }),
    ),
    Status: z.intersection(
      EngineWorkflowStatusSchema,
      z.any().meta({ description: ' The status of the provisioning engine execution. ' }),
    ),
    FailureReason: z
      .intersection(
        EngineWorkflowFailureReasonSchema,
        z.any().meta({ description: ' The reason why the provisioning engine execution failed. ' }),
      )
      .exactOptional(),
    ResourceIdentifier: z
      .intersection(
        EngineWorkflowResourceIdentifierSchema,
        z
          .any()
          .meta({
            description:
              ' The ID for the provisioned product resources that are part of a resource group. ',
          }),
      )
      .exactOptional(),
    Outputs: z
      .intersection(
        RecordOutputsSchema,
        z.any().meta({ description: ' The output of the provisioning engine execution. ' }),
      )
      .exactOptional(),
    IdempotencyToken: z.intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description: ' The idempotency token that identifies the provisioning engine execution. ',
        }),
    ),
  })
  .meta({ ref: 'NotifyProvisionProductEngineWorkflowResultInput' })

export type NotifyProvisionProductEngineWorkflowResultInput = z.infer<
  typeof NotifyProvisionProductEngineWorkflowResultInputSchema
>

export const NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema = z
  .object({})
  .meta({ ref: 'NotifyTerminateProvisionedProductEngineWorkflowResultOutput' })

export type NotifyTerminateProvisionedProductEngineWorkflowResultOutput = z.infer<
  typeof NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema
>

export const NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema = z
  .object({
    WorkflowToken: z.intersection(
      EngineWorkflowTokenSchema,
      z
        .any()
        .meta({
          description:
            ' The encrypted contents of the terminate engine execution payload that Service Catalog sends after the Terraform product terminate workflow starts. ',
        }),
    ),
    RecordId: z.intersection(
      IdSchema,
      z.any().meta({ description: ' The identifier of the record. ' }),
    ),
    Status: z.intersection(
      EngineWorkflowStatusSchema,
      z.any().meta({ description: ' The status of the terminate engine execution. ' }),
    ),
    FailureReason: z
      .intersection(
        EngineWorkflowFailureReasonSchema,
        z.any().meta({ description: ' The reason why the terminate engine execution failed. ' }),
      )
      .exactOptional(),
    IdempotencyToken: z.intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description: ' The idempotency token that identifies the terminate engine execution. ',
        }),
    ),
  })
  .meta({ ref: 'NotifyTerminateProvisionedProductEngineWorkflowResultInput' })

export type NotifyTerminateProvisionedProductEngineWorkflowResultInput = z.infer<
  typeof NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema
>

export const NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema = z
  .object({})
  .meta({ ref: 'NotifyUpdateProvisionedProductEngineWorkflowResultOutput' })

export type NotifyUpdateProvisionedProductEngineWorkflowResultOutput = z.infer<
  typeof NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema
>

export const NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema = z
  .object({
    WorkflowToken: z.intersection(
      EngineWorkflowTokenSchema,
      z
        .any()
        .meta({
          description:
            ' The encrypted contents of the update engine execution payload that Service Catalog sends after the Terraform product update workflow starts. ',
        }),
    ),
    RecordId: z.intersection(
      IdSchema,
      z.any().meta({ description: ' The identifier of the record. ' }),
    ),
    Status: z.intersection(
      EngineWorkflowStatusSchema,
      z.any().meta({ description: ' The status of the update engine execution. ' }),
    ),
    FailureReason: z
      .intersection(
        EngineWorkflowFailureReasonSchema,
        z.any().meta({ description: ' The reason why the update engine execution failed. ' }),
      )
      .exactOptional(),
    Outputs: z
      .intersection(
        RecordOutputsSchema,
        z.any().meta({ description: ' The output of the update engine execution. ' }),
      )
      .exactOptional(),
    IdempotencyToken: z.intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description: ' The idempotency token that identifies the update engine execution. ',
        }),
    ),
  })
  .meta({ ref: 'NotifyUpdateProvisionedProductEngineWorkflowResultInput' })

export type NotifyUpdateProvisionedProductEngineWorkflowResultInput = z.infer<
  typeof NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema
>

export const ProvisionProductOutputSchema = z
  .object({
    RecordDetail: z
      .intersection(
        RecordDetailSchema,
        z.any().meta({ description: 'Information about the result of provisioning the product.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ProvisionProductOutput' })

export type ProvisionProductOutput = z.infer<typeof ProvisionProductOutputSchema>

export const ProvisioningParameterSchema = z
  .object({
    Key: z
      .intersection(ParameterKeySchema, z.any().meta({ description: 'The parameter key.' }))
      .exactOptional(),
    Value: z
      .intersection(ParameterValueSchema, z.any().meta({ description: 'The parameter value.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a parameter used to provision a product.' })
  .meta({ ref: 'ProvisioningParameter' })

export type ProvisioningParameter = z.infer<typeof ProvisioningParameterSchema>

export const ProvisioningParametersSchema = z
  .array(ProvisioningParameterSchema)
  .meta({ ref: 'ProvisioningParameters' })

export type ProvisioningParameters = z.infer<typeof ProvisioningParametersSchema>

export const StackSetFailureToleranceCountSchema = z
  .int()
  .min(0)
  .meta({ ref: 'StackSetFailureToleranceCount' })

export type StackSetFailureToleranceCount = z.infer<typeof StackSetFailureToleranceCountSchema>

export const StackSetFailureTolerancePercentageSchema = z
  .int()
  .min(0)
  .max(100)
  .meta({ ref: 'StackSetFailureTolerancePercentage' })

export type StackSetFailureTolerancePercentage = z.infer<
  typeof StackSetFailureTolerancePercentageSchema
>

export const StackSetMaxConcurrencyCountSchema = z
  .int()
  .min(1)
  .meta({ ref: 'StackSetMaxConcurrencyCount' })

export type StackSetMaxConcurrencyCount = z.infer<typeof StackSetMaxConcurrencyCountSchema>

export const StackSetMaxConcurrencyPercentageSchema = z
  .int()
  .min(1)
  .max(100)
  .meta({ ref: 'StackSetMaxConcurrencyPercentage' })

export type StackSetMaxConcurrencyPercentage = z.infer<
  typeof StackSetMaxConcurrencyPercentageSchema
>

export const ProvisioningPreferencesSchema = z
  .object({
    StackSetAccounts: z
      .intersection(
        StackSetAccountsSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more Amazon Web Services accounts where the provisioned product will be available.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The specified accounts should be within the list of accounts from the <code>STACKSET</code> constraint. To get the list of accounts in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all acounts from the <code>STACKSET</code> constraint.</p>',
          }),
      )
      .exactOptional(),
    StackSetRegions: z
      .intersection(
        StackSetRegionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more Amazon Web Services Regions where the provisioned product will be available.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The specified Regions should be within the list of Regions from the <code>STACKSET</code> constraint. To get the list of Regions in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all Regions from the <code>STACKSET</code> constraint.</p>',
          }),
      )
      .exactOptional(),
    StackSetFailureToleranceCount: z
      .intersection(
        StackSetFailureToleranceCountSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of accounts, per Region, for which this operation can fail before Service Catalog stops the operation in that Region. If the operation is stopped in a Region, Service Catalog doesn't attempt the operation in any subsequent Regions.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetFailureToleranceCount</code> or <code>StackSetFailureTolerancePercentage</code>, but not both.</p> <p>The default value is <code>0</code> if no value is specified.</p>",
          }),
      )
      .exactOptional(),
    StackSetFailureTolerancePercentage: z
      .intersection(
        StackSetFailureTolerancePercentageSchema,
        z
          .any()
          .meta({
            description:
              "<p>The percentage of accounts, per Region, for which this stack operation can fail before Service Catalog stops the operation in that Region. If the operation is stopped in a Region, Service Catalog doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, Service Catalog rounds down to the next whole number.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetFailureToleranceCount</code> or <code>StackSetFailureTolerancePercentage</code>, but not both.</p>",
          }),
      )
      .exactOptional(),
    StackSetMaxConcurrencyCount: z
      .intersection(
        StackSetMaxConcurrencyCountSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>StackSetFailureToleranceCount</code>. <code>StackSetMaxConcurrentCount</code> is at most one more than the <code>StackSetFailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the maximum for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetMaxConcurrentCount</code> or <code>StackSetMaxConcurrentPercentage</code>, but not both.</p>',
          }),
      )
      .exactOptional(),
    StackSetMaxConcurrencyPercentage: z
      .intersection(
        StackSetMaxConcurrencyPercentageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, Service Catalog rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, Service Catalog sets the number as <code>1</code> instead.</p> <p>Note that this setting lets you specify the maximum for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetMaxConcurrentCount</code> or <code>StackSetMaxConcurrentPercentage</code>, but not both.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The user-defined preferences that will be applied when updating a provisioned product. Not all preferences are applicable to all provisioned product type</p> <p>One or more Amazon Web Services accounts that will have access to the provisioned product.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The Amazon Web Services accounts specified should be within the list of accounts in the <code>STACKSET</code> constraint. To get the list of accounts in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all accounts from the <code>STACKSET</code> constraint.</p>',
  })
  .meta({ ref: 'ProvisioningPreferences' })

export type ProvisioningPreferences = z.infer<typeof ProvisioningPreferencesSchema>

export const ProvisionProductInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProductId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description: 'The product identifier. You must provide the name or ID, but not both.',
          }),
      )
      .exactOptional(),
    ProductName: z
      .intersection(
        ProductViewNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the product. You must provide the name or ID, but not both.',
          }),
      )
      .exactOptional(),
    ProvisioningArtifactId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the provisioning artifact. You must provide the name or ID, but not both.',
          }),
      )
      .exactOptional(),
    ProvisioningArtifactName: z
      .intersection(
        ProvisioningArtifactNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the provisioning artifact. You must provide the name or ID, but not both.',
          }),
      )
      .exactOptional(),
    PathId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>. You must provide the name or ID, but not both.',
          }),
      )
      .exactOptional(),
    PathName: z
      .intersection(
        PortfolioDisplayNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the path. You must provide the name or ID, but not both.',
          }),
      )
      .exactOptional(),
    ProvisionedProductName: z.intersection(
      ProvisionedProductNameSchema,
      z
        .any()
        .meta({
          description:
            'A user-friendly name for the provisioned product. This value must be unique for the Amazon Web Services account and cannot be updated after the product is provisioned.',
        }),
    ),
    ProvisioningParameters: z
      .intersection(
        ProvisioningParametersSchema,
        z
          .any()
          .meta({
            description:
              'Parameters specified by the administrator that are required for provisioning the product.',
          }),
      )
      .exactOptional(),
    ProvisioningPreferences: z
      .intersection(
        ProvisioningPreferencesSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about the provisioning preferences for a stack set.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'One or more tags.' }))
      .exactOptional(),
    NotificationArns: z
      .intersection(
        NotificationArnsSchema,
        z
          .any()
          .meta({
            description:
              'Passed to CloudFormation. The SNS topic ARNs to which to publish stack-related events.',
          }),
      )
      .exactOptional(),
    ProvisionToken: z.intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description: 'An idempotency token that uniquely identifies the provisioning request.',
        }),
    ),
  })
  .meta({ ref: 'ProvisionProductInput' })

export type ProvisionProductInput = z.infer<typeof ProvisionProductInputSchema>

export const RejectPortfolioShareOutputSchema = z
  .object({})
  .meta({ ref: 'RejectPortfolioShareOutput' })

export type RejectPortfolioShareOutput = z.infer<typeof RejectPortfolioShareOutputSchema>

export const RejectPortfolioShareInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PortfolioId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The portfolio identifier.' }),
    ),
    PortfolioShareType: z
      .intersection(
        PortfolioShareTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of shared portfolios to reject. The default is to reject imported portfolios.</p> <ul> <li> <p> <code>AWS_ORGANIZATIONS</code> - Reject portfolios shared by the management account of your organization.</p> </li> <li> <p> <code>IMPORTED</code> - Reject imported portfolios.</p> </li> <li> <p> <code>AWS_SERVICECATALOG</code> - Not supported. (Throws ResourceNotFoundException.)</p> </li> </ul> <p>For example, <code>aws servicecatalog reject-portfolio-share --portfolio-id "port-2qwzkwxt3y5fk" --portfolio-share-type AWS_ORGANIZATIONS</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'RejectPortfolioShareInput' })

export type RejectPortfolioShareInput = z.infer<typeof RejectPortfolioShareInputSchema>

export const ProvisionedProductDetailsSchema = z
  .array(ProvisionedProductDetailSchema)
  .meta({ ref: 'ProvisionedProductDetails' })

export type ProvisionedProductDetails = z.infer<typeof ProvisionedProductDetailsSchema>

export const ScanProvisionedProductsOutputSchema = z
  .object({
    ProvisionedProducts: z
      .intersection(
        ProvisionedProductDetailsSchema,
        z.any().meta({ description: 'Information about the provisioned products.' }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ScanProvisionedProductsOutput' })

export type ScanProvisionedProductsOutput = z.infer<typeof ScanProvisionedProductsOutputSchema>

export const ScanProvisionedProductsInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    AccessLevelFilter: z
      .intersection(
        AccessLevelFilterSchema,
        z
          .any()
          .meta({
            description:
              'The access level to use to obtain results. The default is <code>User</code>.',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ScanProvisionedProductsInput' })

export type ScanProvisionedProductsInput = z.infer<typeof ScanProvisionedProductsInputSchema>

export const ProductViewSummariesSchema = z
  .array(ProductViewSummarySchema)
  .meta({ ref: 'ProductViewSummaries' })

export type ProductViewSummaries = z.infer<typeof ProductViewSummariesSchema>

export const AttributeValueSchema = z.string().meta({ ref: 'AttributeValue' })

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const ApproximateCountSchema = z.int().meta({ ref: 'ApproximateCount' })

export type ApproximateCount = z.infer<typeof ApproximateCountSchema>

export const ProductViewAggregationValueSchema = z
  .object({
    Value: z
      .intersection(
        AttributeValueSchema,
        z.any().meta({ description: 'The value of the product view aggregation.' }),
      )
      .exactOptional(),
    ApproximateCount: z
      .intersection(
        ApproximateCountSchema,
        z.any().meta({ description: 'An approximate count of the products that match the value.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A single product view aggregation value/count pair, containing metadata about each product to which the calling user has access.',
  })
  .meta({ ref: 'ProductViewAggregationValue' })

export type ProductViewAggregationValue = z.infer<typeof ProductViewAggregationValueSchema>

export const ProductViewAggregationValuesSchema = z
  .array(ProductViewAggregationValueSchema)
  .meta({ ref: 'ProductViewAggregationValues' })

export type ProductViewAggregationValues = z.infer<typeof ProductViewAggregationValuesSchema>

export const ProductViewAggregationsSchema = z
  .record(z.string(), ProductViewAggregationValuesSchema)
  .meta({ ref: 'ProductViewAggregations' })

export type ProductViewAggregations = z.infer<typeof ProductViewAggregationsSchema>

export const SearchProductsOutputSchema = z
  .object({
    ProductViewSummaries: z
      .intersection(
        ProductViewSummariesSchema,
        z.any().meta({ description: 'Information about the product views.' }),
      )
      .exactOptional(),
    ProductViewAggregations: z
      .intersection(
        ProductViewAggregationsSchema,
        z.any().meta({ description: 'The product view aggregations.' }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchProductsOutput' })

export type SearchProductsOutput = z.infer<typeof SearchProductsOutputSchema>

export const ProductViewFilterValueSchema = z.string().meta({ ref: 'ProductViewFilterValue' })

export type ProductViewFilterValue = z.infer<typeof ProductViewFilterValueSchema>

export const ProductViewFilterValuesSchema = z
  .array(ProductViewFilterValueSchema)
  .meta({ ref: 'ProductViewFilterValues' })

export type ProductViewFilterValues = z.infer<typeof ProductViewFilterValuesSchema>

export const ProductViewFiltersSchema = z
  .record(z.string(), ProductViewFilterValuesSchema)
  .meta({ ref: 'ProductViewFilters' })

export type ProductViewFilters = z.infer<typeof ProductViewFiltersSchema>

export const ProductViewSortBySchema = z
  .enum(['Title', 'VersionCount', 'CreationDate'])
  .meta({ ref: 'ProductViewSortBy' })

export type ProductViewSortBy = z.infer<typeof ProductViewSortBySchema>

export const SortOrderSchema = z.enum(['ASCENDING', 'DESCENDING']).meta({ ref: 'SortOrder' })

export type SortOrder = z.infer<typeof SortOrderSchema>

export const SearchProductsInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        ProductViewFiltersSchema,
        z
          .any()
          .meta({
            description:
              'The search filters. If no search filters are specified, the output includes all products to which the caller has access.',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeMax100Schema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
    SortBy: z
      .intersection(
        ProductViewSortBySchema,
        z
          .any()
          .meta({
            description: 'The sort field. If no value is specified, the results are not sorted.',
          }),
      )
      .exactOptional(),
    SortOrder: z
      .intersection(
        SortOrderSchema,
        z
          .any()
          .meta({
            description: 'The sort order. If no value is specified, the results are not sorted.',
          }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchProductsInput' })

export type SearchProductsInput = z.infer<typeof SearchProductsInputSchema>

export const ProductViewDetailsSchema = z
  .array(ProductViewDetailSchema)
  .meta({ ref: 'ProductViewDetails' })

export type ProductViewDetails = z.infer<typeof ProductViewDetailsSchema>

export const SearchProductsAsAdminOutputSchema = z
  .object({
    ProductViewDetails: z
      .intersection(
        ProductViewDetailsSchema,
        z.any().meta({ description: 'Information about the product views.' }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchProductsAsAdminOutput' })

export type SearchProductsAsAdminOutput = z.infer<typeof SearchProductsAsAdminOutputSchema>

export const ProductSourceSchema = z.literal('ACCOUNT').meta({ ref: 'ProductSource' })

export type ProductSource = z.infer<typeof ProductSourceSchema>

export const SearchProductsAsAdminInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PortfolioId: z
      .intersection(IdSchema, z.any().meta({ description: 'The portfolio identifier.' }))
      .exactOptional(),
    Filters: z
      .intersection(
        ProductViewFiltersSchema,
        z
          .any()
          .meta({
            description:
              'The search filters. If no search filters are specified, the output includes all products to which the administrator has access.',
          }),
      )
      .exactOptional(),
    SortBy: z
      .intersection(
        ProductViewSortBySchema,
        z
          .any()
          .meta({
            description: 'The sort field. If no value is specified, the results are not sorted.',
          }),
      )
      .exactOptional(),
    SortOrder: z
      .intersection(
        SortOrderSchema,
        z
          .any()
          .meta({
            description: 'The sort order. If no value is specified, the results are not sorted.',
          }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        PageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
    ProductSource: z
      .intersection(
        ProductSourceSchema,
        z.any().meta({ description: 'Access level of the source of the product.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchProductsAsAdminInput' })

export type SearchProductsAsAdminInput = z.infer<typeof SearchProductsAsAdminInputSchema>

export const UserArnSchema = z.string().meta({ ref: 'UserArn' })

export type UserArn = z.infer<typeof UserArnSchema>

export const UserArnSessionSchema = z.string().meta({ ref: 'UserArnSession' })

export type UserArnSession = z.infer<typeof UserArnSessionSchema>

export const ProvisionedProductAttributeSchema = z
  .object({
    Name: z
      .intersection(
        ProvisionedProductNameOrArnSchema,
        z.any().meta({ description: 'The user-friendly name of the provisioned product.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ProvisionedProductNameOrArnSchema,
        z.any().meta({ description: 'The ARN of the provisioned product.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ProvisionedProductTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of provisioned product. The supported values are <code>CFN_STACK</code> and <code>CFN_STACKSET</code>.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The identifier of the provisioned product.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ProvisionedProductStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current status of the provisioned product.</p> <ul> <li> <p> <code>AVAILABLE</code> - Stable state, ready to perform any operation. The most recent operation succeeded and completed.</p> </li> <li> <p> <code>UNDER_CHANGE</code> - Transitive state. Operations performed might not have valid results. Wait for an <code>AVAILABLE</code> status before performing operations.</p> </li> <li> <p> <code>TAINTED</code> - Stable state, ready to perform any operation. The stack has completed the requested operation but is not exactly what was requested. For example, a request to update to a new version failed and the stack rolled back to the current version.</p> </li> <li> <p> <code>ERROR</code> - An unexpected error occurred. The provisioned product exists but the stack is not running. For example, CloudFormation received a parameter value that was not valid and could not launch the stack.</p> </li> <li> <p> <code>PLAN_IN_PROGRESS</code> - Transitive state. The plan operations were performed to provision a new product, but resources have not yet been created. After reviewing the list of resources to be created, execute the plan. Wait for an <code>AVAILABLE</code> status before performing operations.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        ProvisionedProductStatusMessageSchema,
        z.any().meta({ description: 'The current status message of the provisioned product.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        CreatedTimeSchema,
        z.any().meta({ description: 'The UTC time stamp of the creation time.' }),
      )
      .exactOptional(),
    IdempotencyToken: z
      .intersection(
        IdempotencyTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
          }),
      )
      .exactOptional(),
    LastRecordId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The record identifier of the last request performed on this provisioned product.',
          }),
      )
      .exactOptional(),
    LastProvisioningRecordId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The record identifier of the last request performed on this provisioned product of the following types:</p> <ul> <li> <p> ProvisionedProduct </p> </li> <li> <p> UpdateProvisionedProduct </p> </li> <li> <p> ExecuteProvisionedProductPlan </p> </li> <li> <p> TerminateProvisionedProduct </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    LastSuccessfulProvisioningRecordId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The record identifier of the last successful request performed on this provisioned product of the following types:</p> <ul> <li> <p> ProvisionedProduct </p> </li> <li> <p> UpdateProvisionedProduct </p> </li> <li> <p> ExecuteProvisionedProductPlan </p> </li> <li> <p> TerminateProvisionedProduct </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'One or more tags.' }))
      .exactOptional(),
    PhysicalId: z
      .intersection(
        PhysicalIdSchema,
        z
          .any()
          .meta({
            description:
              'The assigned identifier for the resource, such as an EC2 instance ID or an S3 bucket name.',
          }),
      )
      .exactOptional(),
    ProductId: z
      .intersection(IdSchema, z.any().meta({ description: 'The product identifier.' }))
      .exactOptional(),
    ProductName: z
      .intersection(
        ProductViewNameSchema,
        z.any().meta({ description: 'The name of the product.' }),
      )
      .exactOptional(),
    ProvisioningArtifactId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The identifier of the provisioning artifact.' }),
      )
      .exactOptional(),
    ProvisioningArtifactName: z
      .intersection(
        ProvisioningArtifactNameSchema,
        z.any().meta({ description: 'The name of the provisioning artifact.' }),
      )
      .exactOptional(),
    UserArn: z
      .intersection(
        UserArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the user.' }),
      )
      .exactOptional(),
    UserArnSession: z
      .intersection(
        UserArnSessionSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the user in the session. This ARN might contain a session ID.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a provisioned product.' })
  .meta({ ref: 'ProvisionedProductAttribute' })

export type ProvisionedProductAttribute = z.infer<typeof ProvisionedProductAttributeSchema>

export const ProvisionedProductAttributesSchema = z
  .array(ProvisionedProductAttributeSchema)
  .meta({ ref: 'ProvisionedProductAttributes' })

export type ProvisionedProductAttributes = z.infer<typeof ProvisionedProductAttributesSchema>

export const TotalResultsCountSchema = z.int().meta({ ref: 'TotalResultsCount' })

export type TotalResultsCount = z.infer<typeof TotalResultsCountSchema>

export const SearchProvisionedProductsOutputSchema = z
  .object({
    ProvisionedProducts: z
      .intersection(
        ProvisionedProductAttributesSchema,
        z.any().meta({ description: 'Information about the provisioned products.' }),
      )
      .exactOptional(),
    TotalResultsCount: z
      .intersection(
        TotalResultsCountSchema,
        z.any().meta({ description: 'The number of provisioned products found.' }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchProvisionedProductsOutput' })

export type SearchProvisionedProductsOutput = z.infer<typeof SearchProvisionedProductsOutputSchema>

export const ProvisionedProductViewFilterValueSchema = z
  .string()
  .meta({ ref: 'ProvisionedProductViewFilterValue' })

export type ProvisionedProductViewFilterValue = z.infer<
  typeof ProvisionedProductViewFilterValueSchema
>

export const ProvisionedProductViewFilterValuesSchema = z
  .array(ProvisionedProductViewFilterValueSchema)
  .meta({ ref: 'ProvisionedProductViewFilterValues' })

export type ProvisionedProductViewFilterValues = z.infer<
  typeof ProvisionedProductViewFilterValuesSchema
>

export const ProvisionedProductFiltersSchema = z
  .record(z.string(), ProvisionedProductViewFilterValuesSchema)
  .meta({ ref: 'ProvisionedProductFilters' })

export type ProvisionedProductFilters = z.infer<typeof ProvisionedProductFiltersSchema>

export const SortFieldSchema = z.string().meta({ ref: 'SortField' })

export type SortField = z.infer<typeof SortFieldSchema>

export const SearchProvisionedProductsPageSizeSchema = z
  .int()
  .min(0)
  .max(100)
  .meta({ ref: 'SearchProvisionedProductsPageSize' })

export type SearchProvisionedProductsPageSize = z.infer<
  typeof SearchProvisionedProductsPageSizeSchema
>

export const SearchProvisionedProductsInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    AccessLevelFilter: z
      .intersection(
        AccessLevelFilterSchema,
        z
          .any()
          .meta({
            description:
              'The access level to use to obtain results. The default is <code>User</code>.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        ProvisionedProductFiltersSchema,
        z
          .any()
          .meta({
            description:
              '<p>The search filters.</p> <p>When the key is <code>SearchQuery</code>, the searchable fields are <code>arn</code>, <code>createdTime</code>, <code>id</code>, <code>lastRecordId</code>, <code>idempotencyToken</code>, <code>name</code>, <code>physicalId</code>, <code>productId</code>, <code>provisioningArtifact</code>, <code>type</code>, <code>status</code>, <code>tags</code>, <code>userArn</code>, <code>userArnSession</code>, <code>lastProvisioningRecordId</code>, <code>lastSuccessfulProvisioningRecordId</code>, <code>productName</code>, and <code>provisioningArtifactName</code>.</p> <p>Example: <code>"SearchQuery":["status:AVAILABLE"]</code> </p>',
          }),
      )
      .exactOptional(),
    SortBy: z
      .intersection(
        SortFieldSchema,
        z
          .any()
          .meta({
            description:
              'The sort field. If no value is specified, the results are not sorted. The valid values are <code>arn</code>, <code>id</code>, <code>name</code>, and <code>lastRecordId</code>.',
          }),
      )
      .exactOptional(),
    SortOrder: z
      .intersection(
        SortOrderSchema,
        z
          .any()
          .meta({
            description: 'The sort order. If no value is specified, the results are not sorted.',
          }),
      )
      .exactOptional(),
    PageSize: z
      .intersection(
        SearchProvisionedProductsPageSizeSchema,
        z.any().meta({ description: 'The maximum number of items to return with this call.' }),
      )
      .exactOptional(),
    PageToken: z
      .intersection(
        PageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The page token for the next set of results. To retrieve the first set of results, use null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SearchProvisionedProductsInput' })

export type SearchProvisionedProductsInput = z.infer<typeof SearchProvisionedProductsInputSchema>

export const TerminateProvisionedProductOutputSchema = z
  .object({
    RecordDetail: z
      .intersection(
        RecordDetailSchema,
        z.any().meta({ description: 'Information about the result of this request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'TerminateProvisionedProductOutput' })

export type TerminateProvisionedProductOutput = z.infer<
  typeof TerminateProvisionedProductOutputSchema
>

export const RetainPhysicalResourcesSchema = z.boolean().meta({ ref: 'RetainPhysicalResources' })

export type RetainPhysicalResources = z.infer<typeof RetainPhysicalResourcesSchema>

export const TerminateProvisionedProductInputSchema = z
  .object({
    ProvisionedProductName: z
      .intersection(
        ProvisionedProductNameOrArnSchema,
        z
          .any()
          .meta({
            description:
              'The name of the provisioned product. You cannot specify both <code>ProvisionedProductName</code> and <code>ProvisionedProductId</code>.',
          }),
      )
      .exactOptional(),
    ProvisionedProductId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the provisioned product. You cannot specify both <code>ProvisionedProductName</code> and <code>ProvisionedProductId</code>.',
          }),
      )
      .exactOptional(),
    TerminateToken: z.intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            'An idempotency token that uniquely identifies the termination request. This token is only valid during the termination process. After the provisioned product is terminated, subsequent requests to terminate the same provisioned product always return <b>ResourceNotFound</b>.',
        }),
    ),
    IgnoreErrors: z
      .intersection(
        IgnoreErrorsSchema,
        z
          .any()
          .meta({
            description:
              'If set to true, Service Catalog stops managing the specified provisioned product even if it cannot delete the underlying resources.',
          }),
      )
      .exactOptional(),
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    RetainPhysicalResources: z
      .intersection(
        RetainPhysicalResourcesSchema,
        z
          .any()
          .meta({
            description:
              'When this boolean parameter is set to true, the <code>TerminateProvisionedProduct</code> API deletes the Service Catalog provisioned product. However, it does not remove the CloudFormation stack, stack set, or the underlying resources of the deleted provisioned product. The default value is false.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'TerminateProvisionedProductInput' })

export type TerminateProvisionedProductInput = z.infer<
  typeof TerminateProvisionedProductInputSchema
>

export const UpdateConstraintOutputSchema = z
  .object({
    ConstraintDetail: z
      .intersection(
        ConstraintDetailSchema,
        z.any().meta({ description: 'Information about the constraint.' }),
      )
      .exactOptional(),
    ConstraintParameters: z
      .intersection(
        ConstraintParametersSchema,
        z.any().meta({ description: 'The constraint parameters.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z.any().meta({ description: 'The status of the current request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateConstraintOutput' })

export type UpdateConstraintOutput = z.infer<typeof UpdateConstraintOutputSchema>

export const UpdateConstraintInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Id: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the constraint.' }),
    ),
    Description: z
      .intersection(
        ConstraintDescriptionSchema,
        z.any().meta({ description: 'The updated description of the constraint.' }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ConstraintParametersSchema,
        z
          .any()
          .meta({
            description:
              '<p>The constraint parameters, in JSON format. The syntax depends on the constraint type as follows:</p> <dl> <dt>LAUNCH</dt> <dd> <p>You are required to specify either the <code>RoleArn</code> or the <code>LocalRoleName</code> but can\'t use both.</p> <p>Specify the <code>RoleArn</code> property as follows:</p> <p> <code>{"RoleArn" : "arn:aws:iam::123456789012:role/LaunchRole"}</code> </p> <p>Specify the <code>LocalRoleName</code> property as follows:</p> <p> <code>{"LocalRoleName": "SCBasicLaunchRole"}</code> </p> <p>If you specify the <code>LocalRoleName</code> property, when an account uses the launch constraint, the IAM role with that name in the account will be used. This allows launch-role constraints to be account-agnostic so the administrator can create fewer resources per shared account.</p> <note> <p>The given role name must exist in the account used to create the launch constraint and the account of the user who launches a product with this launch constraint.</p> </note> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>LAUNCH</code> constraint on a product and portfolio.</p> </dd> <dt>NOTIFICATION</dt> <dd> <p>Specify the <code>NotificationArns</code> property as follows:</p> <p> <code>{"NotificationArns" : ["arn:aws:sns:us-east-1:123456789012:Topic"]}</code> </p> </dd> <dt>RESOURCE_UPDATE</dt> <dd> <p>Specify the <code>TagUpdatesOnProvisionedProduct</code> property as follows:</p> <p> <code>{"Version":"2.0","Properties":{"TagUpdateOnProvisionedProduct":"String"}}</code> </p> <p>The <code>TagUpdatesOnProvisionedProduct</code> property accepts a string value of <code>ALLOWED</code> or <code>NOT_ALLOWED</code>.</p> </dd> <dt>STACKSET</dt> <dd> <p>Specify the <code>Parameters</code> property as follows:</p> <p> <code>{"Version": "String", "Properties": {"AccountList": [ "String" ], "RegionList": [ "String" ], "AdminRole": "String", "ExecutionRole": "String"}}</code> </p> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>STACKSET</code> constraint on a product and portfolio.</p> <p>Products with a <code>STACKSET</code> constraint will launch an CloudFormation stack set.</p> </dd> <dt>TEMPLATE</dt> <dd> <p>Specify the <code>Rules</code> property. For more information, see <a href="http://docs.aws.amazon.com/servicecatalog/latest/adminguide/reference-template_constraint_rules.html">Template Constraint Rules</a>.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateConstraintInput' })

export type UpdateConstraintInput = z.infer<typeof UpdateConstraintInputSchema>

export const UpdatePortfolioOutputSchema = z
  .object({
    PortfolioDetail: z
      .intersection(
        PortfolioDetailSchema,
        z.any().meta({ description: 'Information about the portfolio.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Information about the tags associated with the portfolio.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdatePortfolioOutput' })

export type UpdatePortfolioOutput = z.infer<typeof UpdatePortfolioOutputSchema>

export const TagKeysSchema = z.array(TagKeySchema).meta({ ref: 'TagKeys' })

export type TagKeys = z.infer<typeof TagKeysSchema>

export const UpdatePortfolioInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Id: z.intersection(IdSchema, z.any().meta({ description: 'The portfolio identifier.' })),
    DisplayName: z
      .intersection(
        PortfolioDisplayNameSchema,
        z.any().meta({ description: 'The name to use for display purposes.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        PortfolioDescriptionSchema,
        z.any().meta({ description: 'The updated description of the portfolio.' }),
      )
      .exactOptional(),
    ProviderName: z
      .intersection(
        ProviderNameSchema,
        z.any().meta({ description: 'The updated name of the portfolio provider.' }),
      )
      .exactOptional(),
    AddTags: z
      .intersection(AddTagsSchema, z.any().meta({ description: 'The tags to add.' }))
      .exactOptional(),
    RemoveTags: z
      .intersection(TagKeysSchema, z.any().meta({ description: 'The tags to remove.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdatePortfolioInput' })

export type UpdatePortfolioInput = z.infer<typeof UpdatePortfolioInputSchema>

export const UpdatePortfolioShareOutputSchema = z
  .object({
    PortfolioShareToken: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The token that tracks the status of the <code>UpdatePortfolioShare</code> operation for external account to account or organizational type sharing.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ShareStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of <code>UpdatePortfolioShare</code> operation. You can also obtain the operation status using <code>DescribePortfolioShareStatus</code> API. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdatePortfolioShareOutput' })

export type UpdatePortfolioShareOutput = z.infer<typeof UpdatePortfolioShareOutputSchema>

export const NullableBooleanSchema = z.boolean().meta({ ref: 'NullableBoolean' })

export type NullableBoolean = z.infer<typeof NullableBooleanSchema>

export const UpdatePortfolioShareInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PortfolioId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of the portfolio for which the share will be updated.',
        }),
    ),
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account Id of the recipient account. This field is required when updating an external account to account type share.',
          }),
      )
      .exactOptional(),
    OrganizationNode: OrganizationNodeSchema.exactOptional(),
    ShareTagOptions: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Enables or disables <code>TagOptions</code> sharing for the portfolio share. If this field is not provided, the current state of TagOptions sharing on the portfolio share will not be modified.',
          }),
      )
      .exactOptional(),
    SharePrincipals: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'A flag to enables or disables <code>Principals</code> sharing in the portfolio. If this field is not provided, the current state of the <code>Principals</code> sharing on the portfolio share will not be modified. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdatePortfolioShareInput' })

export type UpdatePortfolioShareInput = z.infer<typeof UpdatePortfolioShareInputSchema>

export const UpdateProductOutputSchema = z
  .object({
    ProductViewDetail: z
      .intersection(
        ProductViewDetailSchema,
        z.any().meta({ description: 'Information about the product view.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'Information about the tags associated with the product.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateProductOutput' })

export type UpdateProductOutput = z.infer<typeof UpdateProductOutputSchema>

export const UpdateProductInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Id: z.intersection(IdSchema, z.any().meta({ description: 'The product identifier.' })),
    Name: z
      .intersection(
        ProductViewNameSchema,
        z.any().meta({ description: 'The updated product name.' }),
      )
      .exactOptional(),
    Owner: z
      .intersection(
        ProductViewOwnerSchema,
        z.any().meta({ description: 'The updated owner of the product.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ProductViewShortDescriptionSchema,
        z.any().meta({ description: 'The updated description of the product.' }),
      )
      .exactOptional(),
    Distributor: z
      .intersection(
        ProductViewOwnerSchema,
        z.any().meta({ description: 'The updated distributor of the product.' }),
      )
      .exactOptional(),
    SupportDescription: z
      .intersection(
        SupportDescriptionSchema,
        z.any().meta({ description: 'The updated support description for the product.' }),
      )
      .exactOptional(),
    SupportEmail: z
      .intersection(
        SupportEmailSchema,
        z.any().meta({ description: 'The updated support email for the product.' }),
      )
      .exactOptional(),
    SupportUrl: z
      .intersection(
        SupportUrlSchema,
        z.any().meta({ description: 'The updated support URL for the product.' }),
      )
      .exactOptional(),
    AddTags: z
      .intersection(AddTagsSchema, z.any().meta({ description: 'The tags to add to the product.' }))
      .exactOptional(),
    RemoveTags: z
      .intersection(
        TagKeysSchema,
        z.any().meta({ description: 'The tags to remove from the product.' }),
      )
      .exactOptional(),
    SourceConnection: z
      .intersection(
        SourceConnectionSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies connection details for the updated product and syncs the product to the connection source artifact. This automatically manages the product's artifacts based on changes to the source. The <code>SourceConnection</code> parameter consists of the following sub-fields.</p> <ul> <li> <p> <code>Type</code> </p> </li> <li> <p> <code>ConnectionParamters</code> </p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateProductInput' })

export type UpdateProductInput = z.infer<typeof UpdateProductInputSchema>

export const UpdateProvisionedProductOutputSchema = z
  .object({
    RecordDetail: z
      .intersection(
        RecordDetailSchema,
        z.any().meta({ description: 'Information about the result of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateProvisionedProductOutput' })

export type UpdateProvisionedProductOutput = z.infer<typeof UpdateProvisionedProductOutputSchema>

export const StackSetOperationTypeSchema = z
  .enum(['CREATE', 'UPDATE', 'DELETE'])
  .meta({ ref: 'StackSetOperationType' })

export type StackSetOperationType = z.infer<typeof StackSetOperationTypeSchema>

export const UpdateProvisioningPreferencesSchema = z
  .object({
    StackSetAccounts: z
      .intersection(
        StackSetAccountsSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more Amazon Web Services accounts that will have access to the provisioned product.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The Amazon Web Services accounts specified should be within the list of accounts in the <code>STACKSET</code> constraint. To get the list of accounts in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all accounts from the <code>STACKSET</code> constraint.</p>',
          }),
      )
      .exactOptional(),
    StackSetRegions: z
      .intersection(
        StackSetRegionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more Amazon Web Services Regions where the provisioned product will be available.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The specified Regions should be within the list of Regions from the <code>STACKSET</code> constraint. To get the list of Regions in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all Regions from the <code>STACKSET</code> constraint.</p>',
          }),
      )
      .exactOptional(),
    StackSetFailureToleranceCount: z
      .intersection(
        StackSetFailureToleranceCountSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of accounts, per Region, for which this operation can fail before Service Catalog stops the operation in that Region. If the operation is stopped in a Region, Service Catalog doesn't attempt the operation in any subsequent Regions.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetFailureToleranceCount</code> or <code>StackSetFailureTolerancePercentage</code>, but not both.</p> <p>The default value is <code>0</code> if no value is specified.</p>",
          }),
      )
      .exactOptional(),
    StackSetFailureTolerancePercentage: z
      .intersection(
        StackSetFailureTolerancePercentageSchema,
        z
          .any()
          .meta({
            description:
              "<p>The percentage of accounts, per Region, for which this stack operation can fail before Service Catalog stops the operation in that Region. If the operation is stopped in a Region, Service Catalog doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, Service Catalog rounds down to the next whole number.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetFailureToleranceCount</code> or <code>StackSetFailureTolerancePercentage</code>, but not both.</p>",
          }),
      )
      .exactOptional(),
    StackSetMaxConcurrencyCount: z
      .intersection(
        StackSetMaxConcurrencyCountSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>StackSetFailureToleranceCount</code>. <code>StackSetMaxConcurrentCount</code> is at most one more than the <code>StackSetFailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the maximum for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetMaxConcurrentCount</code> or <code>StackSetMaxConcurrentPercentage</code>, but not both.</p>',
          }),
      )
      .exactOptional(),
    StackSetMaxConcurrencyPercentage: z
      .intersection(
        StackSetMaxConcurrencyPercentageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, Service Catalog rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, Service Catalog sets the number as <code>1</code> instead.</p> <p>Note that this setting lets you specify the maximum for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetMaxConcurrentCount</code> or <code>StackSetMaxConcurrentPercentage</code>, but not both.</p>',
          }),
      )
      .exactOptional(),
    StackSetOperationType: z
      .intersection(
        StackSetOperationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines what action Service Catalog performs to a stack set or a stack instance represented by the provisioned product. The default value is <code>UPDATE</code> if nothing is specified.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <dl> <dt>CREATE</dt> <dd> <p>Creates a new stack instance in the stack set represented by the provisioned product. In this case, only new stack instances are created based on accounts and Regions; if new ProductId or ProvisioningArtifactID are passed, they will be ignored.</p> </dd> <dt>UPDATE</dt> <dd> <p>Updates the stack set represented by the provisioned product and also its stack instances.</p> </dd> <dt>DELETE</dt> <dd> <p>Deletes a stack instance in the stack set represented by the provisioned product.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The user-defined preferences that will be applied when updating a provisioned product. Not all preferences are applicable to all provisioned product types.',
  })
  .meta({ ref: 'UpdateProvisioningPreferences' })

export type UpdateProvisioningPreferences = z.infer<typeof UpdateProvisioningPreferencesSchema>

export const UpdateProvisionedProductInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProvisionedProductName: z
      .intersection(
        ProvisionedProductNameOrArnSchema,
        z
          .any()
          .meta({
            description:
              'The name of the provisioned product. You cannot specify both <code>ProvisionedProductName</code> and <code>ProvisionedProductId</code>.',
          }),
      )
      .exactOptional(),
    ProvisionedProductId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the provisioned product. You must provide the name or ID, but not both.',
          }),
      )
      .exactOptional(),
    ProductId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the product. You must provide the name or ID, but not both.',
          }),
      )
      .exactOptional(),
    ProductName: z
      .intersection(
        ProductViewNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the product. You must provide the name or ID, but not both.',
          }),
      )
      .exactOptional(),
    ProvisioningArtifactId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The identifier of the provisioning artifact.' }),
      )
      .exactOptional(),
    ProvisioningArtifactName: z
      .intersection(
        ProvisioningArtifactNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the provisioning artifact. You must provide the name or ID, but not both.',
          }),
      )
      .exactOptional(),
    PathId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The path identifier. This value is optional if the product has a default path, and required if the product has more than one path. You must provide the name or ID, but not both.',
          }),
      )
      .exactOptional(),
    PathName: z
      .intersection(
        PortfolioDisplayNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the path. You must provide the name or ID, but not both.',
          }),
      )
      .exactOptional(),
    ProvisioningParameters: z
      .intersection(
        UpdateProvisioningParametersSchema,
        z.any().meta({ description: 'The new parameters.' }),
      )
      .exactOptional(),
    ProvisioningPreferences: z
      .intersection(
        UpdateProvisioningPreferencesSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains information about the provisioning preferences for a stack set.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'One or more tags. Requires the product to have <code>RESOURCE_UPDATE</code> constraint with <code>TagUpdatesOnProvisionedProduct</code> set to <code>ALLOWED</code> to allow tag updates.',
          }),
      )
      .exactOptional(),
    UpdateToken: z.intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            'The idempotency token that uniquely identifies the provisioning update request.',
        }),
    ),
  })
  .meta({ ref: 'UpdateProvisionedProductInput' })

export type UpdateProvisionedProductInput = z.infer<typeof UpdateProvisionedProductInputSchema>

export const PropertyValueSchema = z.string().min(0).max(1024).meta({ ref: 'PropertyValue' })

export type PropertyValue = z.infer<typeof PropertyValueSchema>

export const ProvisionedProductPropertiesSchema = z
  .record(z.string(), PropertyValueSchema)
  .meta({ ref: 'ProvisionedProductProperties' })

export type ProvisionedProductProperties = z.infer<typeof ProvisionedProductPropertiesSchema>

export const UpdateProvisionedProductPropertiesOutputSchema = z
  .object({
    ProvisionedProductId: z
      .intersection(IdSchema, z.any().meta({ description: 'The provisioned product identifier.' }))
      .exactOptional(),
    ProvisionedProductProperties: z
      .intersection(
        ProvisionedProductPropertiesSchema,
        z.any().meta({ description: 'A map that contains the properties updated.' }),
      )
      .exactOptional(),
    RecordId: z
      .intersection(IdSchema, z.any().meta({ description: 'The identifier of the record.' }))
      .exactOptional(),
    Status: z
      .intersection(RecordStatusSchema, z.any().meta({ description: 'The status of the request.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateProvisionedProductPropertiesOutput' })

export type UpdateProvisionedProductPropertiesOutput = z.infer<
  typeof UpdateProvisionedProductPropertiesOutputSchema
>

export const UpdateProvisionedProductPropertiesInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProvisionedProductId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the provisioned product.' }),
    ),
    ProvisionedProductProperties: z.intersection(
      ProvisionedProductPropertiesSchema,
      z
        .any()
        .meta({
          description:
            "<p>A map that contains the provisioned product properties to be updated.</p> <p>The <code>LAUNCH_ROLE</code> key accepts role ARNs. This key allows an administrator to call <code>UpdateProvisionedProductProperties</code> to update the launch role that is associated with a provisioned product. This role is used when an end user calls a provisioning operation such as <code>UpdateProvisionedProduct</code>, <code>TerminateProvisionedProduct</code>, or <code>ExecuteProvisionedProductServiceAction</code>. Only a role ARN is valid. A user ARN is invalid. </p> <p>The <code>OWNER</code> key accepts user ARNs, IAM role ARNs, and STS assumed-role ARNs. The owner is the user that has permission to see, update, terminate, and execute service actions in the provisioned product.</p> <p>The administrator can change the owner of a provisioned product to another IAM or STS entity within the same account. Both end user owners and administrators can see ownership history of the provisioned product using the <code>ListRecordHistory</code> API. The new owner can describe all past records for the provisioned product using the <code>DescribeRecord</code> API. The previous owner can no longer use <code>DescribeRecord</code>, but can still see the product's history from when he was an owner using <code>ListRecordHistory</code>.</p> <p>If a provisioned product ownership is assigned to an end user, they can see and perform any action through the API or Service Catalog console such as update, terminate, and execute service actions. If an end user provisions a product and the owner is updated to someone else, they will no longer be able to see or perform any actions through API or the Service Catalog console on that provisioned product.</p>",
        }),
    ),
    IdempotencyToken: z.intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            'The idempotency token that uniquely identifies the provisioning product update request.',
        }),
    ),
  })
  .meta({ ref: 'UpdateProvisionedProductPropertiesInput' })

export type UpdateProvisionedProductPropertiesInput = z.infer<
  typeof UpdateProvisionedProductPropertiesInputSchema
>

export const UpdateProvisioningArtifactOutputSchema = z
  .object({
    ProvisioningArtifactDetail: z
      .intersection(
        ProvisioningArtifactDetailSchema,
        z.any().meta({ description: 'Information about the provisioning artifact.' }),
      )
      .exactOptional(),
    Info: z
      .intersection(
        ProvisioningArtifactInfoSchema,
        z
          .any()
          .meta({
            description:
              'The URL of the CloudFormation template in Amazon S3 or GitHub in JSON format.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z.any().meta({ description: 'The status of the current request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateProvisioningArtifactOutput' })

export type UpdateProvisioningArtifactOutput = z.infer<
  typeof UpdateProvisioningArtifactOutputSchema
>

export const UpdateProvisioningArtifactInputSchema = z
  .object({
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ProductId: z.intersection(IdSchema, z.any().meta({ description: 'The product identifier.' })),
    ProvisioningArtifactId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The identifier of the provisioning artifact.' }),
    ),
    Name: z
      .intersection(
        ProvisioningArtifactNameSchema,
        z.any().meta({ description: 'The updated name of the provisioning artifact.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ProvisioningArtifactDescriptionSchema,
        z.any().meta({ description: 'The updated description of the provisioning artifact.' }),
      )
      .exactOptional(),
    Active: z
      .intersection(
        ProvisioningArtifactActiveSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the product version is active.</p> <p>Inactive provisioning artifacts are invisible to end users. End users cannot launch or update a provisioned product from an inactive provisioning artifact.</p>',
          }),
      )
      .exactOptional(),
    Guidance: z
      .intersection(
        ProvisioningArtifactGuidanceSchema,
        z
          .any()
          .meta({
            description:
              '<p>Information set by the administrator to provide guidance to end users about which provisioning artifacts to use.</p> <p>The <code>DEFAULT</code> value indicates that the product version is active.</p> <p>The administrator can set the guidance to <code>DEPRECATED</code> to inform users that the product version is deprecated. Users are able to make updates to a provisioned product of a deprecated version but cannot launch new provisioned products using a deprecated version.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateProvisioningArtifactInput' })

export type UpdateProvisioningArtifactInput = z.infer<typeof UpdateProvisioningArtifactInputSchema>

export const UpdateServiceActionOutputSchema = z
  .object({
    ServiceActionDetail: z
      .intersection(
        ServiceActionDetailSchema,
        z.any().meta({ description: 'Detailed information about the self-service action.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateServiceActionOutput' })

export type UpdateServiceActionOutput = z.infer<typeof UpdateServiceActionOutputSchema>

export const UpdateServiceActionInputSchema = z
  .object({
    Id: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The self-service action identifier.' }),
    ),
    Name: z
      .intersection(
        ServiceActionNameSchema,
        z.any().meta({ description: 'The self-service action name.' }),
      )
      .exactOptional(),
    Definition: z
      .intersection(
        ServiceActionDefinitionMapSchema,
        z.any().meta({ description: 'A map that defines the self-service action.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ServiceActionDescriptionSchema,
        z.any().meta({ description: 'The self-service action description.' }),
      )
      .exactOptional(),
    AcceptLanguage: z
      .intersection(
        AcceptLanguageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateServiceActionInput' })

export type UpdateServiceActionInput = z.infer<typeof UpdateServiceActionInputSchema>

export const UpdateTagOptionOutputSchema = z
  .object({
    TagOptionDetail: z
      .intersection(
        TagOptionDetailSchema,
        z.any().meta({ description: 'Information about the TagOption.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateTagOptionOutput' })

export type UpdateTagOptionOutput = z.infer<typeof UpdateTagOptionOutputSchema>

export const UpdateTagOptionInputSchema = z
  .object({
    Id: z.intersection(
      TagOptionIdSchema,
      z.any().meta({ description: 'The TagOption identifier.' }),
    ),
    Value: z
      .intersection(TagOptionValueSchema, z.any().meta({ description: 'The updated value.' }))
      .exactOptional(),
    Active: z
      .intersection(
        TagOptionActiveSchema,
        z.any().meta({ description: 'The updated active state.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateTagOptionInput' })

export type UpdateTagOptionInput = z.infer<typeof UpdateTagOptionInputSchema>

export const ProductViewAggregationTypeSchema = z
  .string()
  .meta({ ref: 'ProductViewAggregationType' })

export type ProductViewAggregationType = z.infer<typeof ProductViewAggregationTypeSchema>

export const ProductViewFilterBySchema = z
  .enum(['FullTextSearch', 'Owner', 'ProductType', 'SourceProductId'])
  .meta({ ref: 'ProductViewFilterBy' })

export type ProductViewFilterBy = z.infer<typeof ProductViewFilterBySchema>

export const PropertyKeySchema = z.enum(['OWNER', 'LAUNCH_ROLE']).meta({ ref: 'PropertyKey' })

export type PropertyKey = z.infer<typeof PropertyKeySchema>

export const ProvisionedProductViewFilterBySchema = z
  .literal('SearchQuery')
  .meta({ ref: 'ProvisionedProductViewFilterBy' })

export type ProvisionedProductViewFilterBy = z.infer<typeof ProvisionedProductViewFilterBySchema>

export const ProvisioningArtifactInfoKeySchema = z
  .string()
  .meta({ ref: 'ProvisioningArtifactInfoKey' })

export type ProvisioningArtifactInfoKey = z.infer<typeof ProvisioningArtifactInfoKeySchema>

export const ProvisioningArtifactPropertyNameSchema = z
  .literal('Id')
  .meta({ ref: 'ProvisioningArtifactPropertyName' })

export type ProvisioningArtifactPropertyName = z.infer<
  typeof ProvisioningArtifactPropertyNameSchema
>

export const ServiceActionDefinitionKeySchema = z
  .enum(['Name', 'Version', 'AssumeRole', 'Parameters'])
  .meta({ ref: 'ServiceActionDefinitionKey' })

export type ServiceActionDefinitionKey = z.infer<typeof ServiceActionDefinitionKeySchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
