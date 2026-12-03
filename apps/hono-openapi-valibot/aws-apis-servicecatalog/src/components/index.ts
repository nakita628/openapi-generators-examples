import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AcceptPortfolioShareOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AcceptPortfolioShareOutput' }),
)

export type AcceptPortfolioShareOutput = v.InferOutput<typeof AcceptPortfolioShareOutputSchema>

export const AcceptLanguageSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(100)),
  v.metadata({ ref: 'AcceptLanguage' }),
)

export type AcceptLanguage = v.InferOutput<typeof AcceptLanguageSchema>

export const IdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-]*/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'Id' }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const PortfolioShareTypeSchema = v.pipe(
  v.picklist(['IMPORTED', 'AWS_SERVICECATALOG', 'AWS_ORGANIZATIONS']),
  v.metadata({ ref: 'PortfolioShareType' }),
)

export type PortfolioShareType = v.InferOutput<typeof PortfolioShareTypeSchema>

export const AcceptPortfolioShareInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PortfolioId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The portfolio identifier.')),
    ]),
    PortfolioShareType: v.optional(
      v.intersect([
        PortfolioShareTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of shared portfolios to accept. The default is to accept imported portfolios.</p> <ul> <li> <p> <code>AWS_ORGANIZATIONS</code> - Accept portfolios shared by the management account of your organization.</p> </li> <li> <p> <code>IMPORTED</code> - Accept imported portfolios.</p> </li> <li> <p> <code>AWS_SERVICECATALOG</code> - Not supported. (Throws ResourceNotFoundException.)</p> </li> </ul> <p>For example, <code>aws servicecatalog accept-portfolio-share --portfolio-id "port-2qwzkwxt3y5fk" --portfolio-share-type AWS_ORGANIZATIONS</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'AcceptPortfolioShareInput' }),
)

export type AcceptPortfolioShareInput = v.InferOutput<typeof AcceptPortfolioShareInputSchema>

export const InvalidParametersExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParametersException' }),
)

export type InvalidParametersException = v.InferOutput<typeof InvalidParametersExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const AssociateBudgetWithResourceOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateBudgetWithResourceOutput' }),
)

export type AssociateBudgetWithResourceOutput = v.InferOutput<
  typeof AssociateBudgetWithResourceOutputSchema
>

export const BudgetNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'BudgetName' }),
)

export type BudgetName = v.InferOutput<typeof BudgetNameSchema>

export const AssociateBudgetWithResourceInputSchema = v.pipe(
  v.object({
    BudgetName: v.intersect([
      BudgetNameSchema,
      v.pipe(v.any(), v.description('The name of the budget you want to associate.')),
    ]),
    ResourceId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(' The resource identifier. Either a portfolio-id or a product-id.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'AssociateBudgetWithResourceInput' }),
)

export type AssociateBudgetWithResourceInput = v.InferOutput<
  typeof AssociateBudgetWithResourceInputSchema
>

export const DuplicateResourceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DuplicateResourceException' }),
)

export type DuplicateResourceException = v.InferOutput<typeof DuplicateResourceExceptionSchema>

export const AssociatePrincipalWithPortfolioOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociatePrincipalWithPortfolioOutput' }),
)

export type AssociatePrincipalWithPortfolioOutput = v.InferOutput<
  typeof AssociatePrincipalWithPortfolioOutputSchema
>

export const PrincipalARNSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'PrincipalARN' }),
)

export type PrincipalARN = v.InferOutput<typeof PrincipalARNSchema>

export const PrincipalTypeSchema = v.pipe(
  v.picklist(['IAM', 'IAM_PATTERN']),
  v.metadata({ ref: 'PrincipalType' }),
)

export type PrincipalType = v.InferOutput<typeof PrincipalTypeSchema>

export const AssociatePrincipalWithPortfolioInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PortfolioId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The portfolio identifier.')),
    ]),
    PrincipalARN: v.intersect([
      PrincipalARNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the principal (user, role, or group). This field allows an ARN with no <code>accountID</code> if <code>PrincipalType</code> is <code>IAM_PATTERN</code>. </p> <p>You can associate multiple <code>IAM</code> patterns even if the account has no principal with that name. This is useful in Principal Name Sharing if you want to share a principal without creating it in the account that owns the portfolio. </p>',
        ),
      ),
    ]),
    PrincipalType: v.intersect([
      PrincipalTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The principal type. The supported value is <code>IAM</code> if you use a fully defined ARN, or <code>IAM_PATTERN</code> if you use an ARN with no <code>accountID</code>. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'AssociatePrincipalWithPortfolioInput' }),
)

export type AssociatePrincipalWithPortfolioInput = v.InferOutput<
  typeof AssociatePrincipalWithPortfolioInputSchema
>

export const AssociateProductWithPortfolioOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateProductWithPortfolioOutput' }),
)

export type AssociateProductWithPortfolioOutput = v.InferOutput<
  typeof AssociateProductWithPortfolioOutputSchema
>

export const AssociateProductWithPortfolioInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ProductId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
    PortfolioId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The portfolio identifier.')),
    ]),
    SourcePortfolioId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the source portfolio.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'AssociateProductWithPortfolioInput' }),
)

export type AssociateProductWithPortfolioInput = v.InferOutput<
  typeof AssociateProductWithPortfolioInputSchema
>

export const AssociateServiceActionWithProvisioningArtifactOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateServiceActionWithProvisioningArtifactOutput' }),
)

export type AssociateServiceActionWithProvisioningArtifactOutput = v.InferOutput<
  typeof AssociateServiceActionWithProvisioningArtifactOutputSchema
>

export const AssociateServiceActionWithProvisioningArtifactInputSchema = v.pipe(
  v.object({
    ProductId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.'),
      ),
    ]),
    ProvisioningArtifactId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
        ),
      ),
    ]),
    ServiceActionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
        ),
      ),
    ]),
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'AssociateServiceActionWithProvisioningArtifactInput' }),
)

export type AssociateServiceActionWithProvisioningArtifactInput = v.InferOutput<
  typeof AssociateServiceActionWithProvisioningArtifactInputSchema
>

export const AssociateTagOptionWithResourceOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateTagOptionWithResourceOutput' }),
)

export type AssociateTagOptionWithResourceOutput = v.InferOutput<
  typeof AssociateTagOptionWithResourceOutputSchema
>

export const ResourceIdSchema = v.pipe(v.string(), v.metadata({ ref: 'ResourceId' }))

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const TagOptionIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'TagOptionId' }),
)

export type TagOptionId = v.InferOutput<typeof TagOptionIdSchema>

export const AssociateTagOptionWithResourceInputSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The resource identifier.')),
    ]),
    TagOptionId: v.intersect([
      TagOptionIdSchema,
      v.pipe(v.any(), v.description('The TagOption identifier.')),
    ]),
  }),
  v.metadata({ ref: 'AssociateTagOptionWithResourceInput' }),
)

export type AssociateTagOptionWithResourceInput = v.InferOutput<
  typeof AssociateTagOptionWithResourceInputSchema
>

export const TagOptionNotMigratedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TagOptionNotMigratedException' }),
)

export type TagOptionNotMigratedException = v.InferOutput<
  typeof TagOptionNotMigratedExceptionSchema
>

export const InvalidStateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidStateException' }),
)

export type InvalidStateException = v.InferOutput<typeof InvalidStateExceptionSchema>

export const ServiceActionAssociationErrorCodeSchema = v.pipe(
  v.picklist([
    'DUPLICATE_RESOURCE',
    'INTERNAL_FAILURE',
    'LIMIT_EXCEEDED',
    'RESOURCE_NOT_FOUND',
    'THROTTLING',
    'INVALID_PARAMETER',
  ]),
  v.metadata({ ref: 'ServiceActionAssociationErrorCode' }),
)

export type ServiceActionAssociationErrorCode = v.InferOutput<
  typeof ServiceActionAssociationErrorCodeSchema
>

export const ServiceActionAssociationErrorMessageSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ServiceActionAssociationErrorMessage' }),
)

export type ServiceActionAssociationErrorMessage = v.InferOutput<
  typeof ServiceActionAssociationErrorMessageSchema
>

export const FailedServiceActionAssociationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ServiceActionId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
            ),
          ),
        ]),
        ProductId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description('The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.'),
          ),
        ]),
        ProvisioningArtifactId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
            ),
          ),
        ]),
        ErrorCode: v.intersect([
          ServiceActionAssociationErrorCodeSchema,
          v.pipe(v.any(), v.description('The error code. Valid values are listed below.')),
        ]),
        ErrorMessage: v.intersect([
          ServiceActionAssociationErrorMessageSchema,
          v.pipe(v.any(), v.description('A text description of the error.')),
        ]),
      }),
    ),
    v.description(
      'An object containing information about the error, along with identifying information about the self-service action and its associations.',
    ),
  ),
  v.metadata({ ref: 'FailedServiceActionAssociation' }),
)

export type FailedServiceActionAssociation = v.InferOutput<
  typeof FailedServiceActionAssociationSchema
>

export const FailedServiceActionAssociationsSchema = v.pipe(
  v.pipe(v.array(FailedServiceActionAssociationSchema), v.maxLength(50)),
  v.metadata({ ref: 'FailedServiceActionAssociations' }),
)

export type FailedServiceActionAssociations = v.InferOutput<
  typeof FailedServiceActionAssociationsSchema
>

export const BatchAssociateServiceActionWithProvisioningArtifactOutputSchema = v.pipe(
  v.partial(
    v.object({
      FailedServiceActionAssociations: v.intersect([
        FailedServiceActionAssociationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains a list of errors, along with information to help you identify the self-service action.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchAssociateServiceActionWithProvisioningArtifactOutput' }),
)

export type BatchAssociateServiceActionWithProvisioningArtifactOutput = v.InferOutput<
  typeof BatchAssociateServiceActionWithProvisioningArtifactOutputSchema
>

export const ServiceActionAssociationSchema = v.pipe(
  v.pipe(
    v.object({
      ServiceActionId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
          ),
        ),
      ]),
      ProductId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.'),
        ),
      ]),
      ProvisioningArtifactId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
          ),
        ),
      ]),
    }),
    v.description(
      'A self-service action association consisting of the Action ID, the Product ID, and the Provisioning Artifact ID.',
    ),
  ),
  v.metadata({ ref: 'ServiceActionAssociation' }),
)

export type ServiceActionAssociation = v.InferOutput<typeof ServiceActionAssociationSchema>

export const ServiceActionAssociationsSchema = v.pipe(
  v.pipe(v.array(ServiceActionAssociationSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'ServiceActionAssociations' }),
)

export type ServiceActionAssociations = v.InferOutput<typeof ServiceActionAssociationsSchema>

export const BatchAssociateServiceActionWithProvisioningArtifactInputSchema = v.pipe(
  v.object({
    ServiceActionAssociations: v.intersect([
      ServiceActionAssociationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more associations, each consisting of the Action ID, the Product ID, and the Provisioning Artifact ID.',
        ),
      ),
    ]),
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'BatchAssociateServiceActionWithProvisioningArtifactInput' }),
)

export type BatchAssociateServiceActionWithProvisioningArtifactInput = v.InferOutput<
  typeof BatchAssociateServiceActionWithProvisioningArtifactInputSchema
>

export const BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema = v.pipe(
  v.partial(
    v.object({
      FailedServiceActionAssociations: v.intersect([
        FailedServiceActionAssociationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains a list of errors, along with information to help you identify the self-service action.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchDisassociateServiceActionFromProvisioningArtifactOutput' }),
)

export type BatchDisassociateServiceActionFromProvisioningArtifactOutput = v.InferOutput<
  typeof BatchDisassociateServiceActionFromProvisioningArtifactOutputSchema
>

export const BatchDisassociateServiceActionFromProvisioningArtifactInputSchema = v.pipe(
  v.object({
    ServiceActionAssociations: v.intersect([
      ServiceActionAssociationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more associations, each consisting of the Action ID, the Product ID, and the Provisioning Artifact ID.',
        ),
      ),
    ]),
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'BatchDisassociateServiceActionFromProvisioningArtifactInput' }),
)

export type BatchDisassociateServiceActionFromProvisioningArtifactInput = v.InferOutput<
  typeof BatchDisassociateServiceActionFromProvisioningArtifactInputSchema
>

export const CopyProductOutputSchema = v.pipe(
  v.partial(
    v.object({
      CopyProductToken: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The token to use to track the progress of the operation.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CopyProductOutput' }),
)

export type CopyProductOutput = v.InferOutput<typeof CopyProductOutputSchema>

export const ProductArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(1224),
  ),
  v.metadata({ ref: 'ProductArn' }),
)

export type ProductArn = v.InferOutput<typeof ProductArnSchema>

export const ProductViewNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(8191)),
  v.metadata({ ref: 'ProductViewName' }),
)

export type ProductViewName = v.InferOutput<typeof ProductViewNameSchema>

export const ProvisioningArtifactPropertyValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ProvisioningArtifactPropertyValue' }),
)

export type ProvisioningArtifactPropertyValue = v.InferOutput<
  typeof ProvisioningArtifactPropertyValueSchema
>

export const SourceProvisioningArtifactPropertiesMapSchema = v.pipe(
  v.record(v.string(), ProvisioningArtifactPropertyValueSchema),
  v.metadata({ ref: 'SourceProvisioningArtifactPropertiesMap' }),
)

export type SourceProvisioningArtifactPropertiesMap = v.InferOutput<
  typeof SourceProvisioningArtifactPropertiesMapSchema
>

export const SourceProvisioningArtifactPropertiesSchema = v.pipe(
  v.array(SourceProvisioningArtifactPropertiesMapSchema),
  v.metadata({ ref: 'SourceProvisioningArtifactProperties' }),
)

export type SourceProvisioningArtifactProperties = v.InferOutput<
  typeof SourceProvisioningArtifactPropertiesSchema
>

export const CopyOptionSchema = v.pipe(v.literal('CopyTags'), v.metadata({ ref: 'CopyOption' }))

export type CopyOption = v.InferOutput<typeof CopyOptionSchema>

export const CopyOptionsSchema = v.pipe(
  v.array(CopyOptionSchema),
  v.metadata({ ref: 'CopyOptions' }),
)

export type CopyOptions = v.InferOutput<typeof CopyOptionsSchema>

export const IdempotencyTokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'IdempotencyToken' }),
)

export type IdempotencyToken = v.InferOutput<typeof IdempotencyTokenSchema>

export const CopyProductInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    SourceProductArn: v.intersect([
      ProductArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the source product.')),
    ]),
    TargetProductId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the target product. By default, a new product is created.',
          ),
        ),
      ]),
    ),
    TargetProductName: v.optional(
      v.intersect([
        ProductViewNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A name for the target product. The default is the name of the source product.',
          ),
        ),
      ]),
    ),
    SourceProvisioningArtifactIdentifiers: v.optional(
      v.intersect([
        SourceProvisioningArtifactPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifiers of the provisioning artifacts (also known as versions) of the product to copy. By default, all provisioning artifacts are copied.',
          ),
        ),
      ]),
    ),
    CopyOptions: v.optional(
      v.intersect([
        CopyOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The copy options. If the value is <code>CopyTags</code>, the tags from the source product are copied to the target product.',
          ),
        ),
      ]),
    ),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CopyProductInput' }),
)

export type CopyProductInput = v.InferOutput<typeof CopyProductInputSchema>

export const ConstraintTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ConstraintType' }),
)

export type ConstraintType = v.InferOutput<typeof ConstraintTypeSchema>

export const ConstraintDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2000)),
  v.metadata({ ref: 'ConstraintDescription' }),
)

export type ConstraintDescription = v.InferOutput<typeof ConstraintDescriptionSchema>

export const AccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]{12}$/)),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const ConstraintDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConstraintId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The identifier of the constraint.')),
        ]),
        Type: v.intersect([
          ConstraintTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of constraint.</p> <ul> <li> <p> <code>LAUNCH</code> </p> </li> <li> <p> <code>NOTIFICATION</code> </p> </li> <li> <p>STACKSET</p> </li> <li> <p> <code>TEMPLATE</code> </p> </li> </ul>',
            ),
          ),
        ]),
        Description: v.intersect([
          ConstraintDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the constraint.')),
        ]),
        Owner: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The owner of the constraint.')),
        ]),
        ProductId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the product the constraint applies to. Note that a constraint applies to a specific instance of a product within a certain portfolio.',
            ),
          ),
        ]),
        PortfolioId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the portfolio the product resides in. The constraint applies only to the instance of the product that lives within this portfolio.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about a constraint.'),
  ),
  v.metadata({ ref: 'ConstraintDetail' }),
)

export type ConstraintDetail = v.InferOutput<typeof ConstraintDetailSchema>

export const ConstraintParametersSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ConstraintParameters' }),
)

export type ConstraintParameters = v.InferOutput<typeof ConstraintParametersSchema>

export const StatusSchema = v.pipe(
  v.picklist(['AVAILABLE', 'CREATING', 'FAILED']),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const CreateConstraintOutputSchema = v.pipe(
  v.partial(
    v.object({
      ConstraintDetail: v.intersect([
        ConstraintDetailSchema,
        v.pipe(v.any(), v.description('Information about the constraint.')),
      ]),
      ConstraintParameters: v.intersect([
        ConstraintParametersSchema,
        v.pipe(v.any(), v.description('The constraint parameters.')),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(v.any(), v.description('The status of the current request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateConstraintOutput' }),
)

export type CreateConstraintOutput = v.InferOutput<typeof CreateConstraintOutputSchema>

export const CreateConstraintInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PortfolioId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The portfolio identifier.')),
    ]),
    ProductId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
    Parameters: v.intersect([
      ConstraintParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The constraint parameters, in JSON format. The syntax depends on the constraint type as follows:</p> <dl> <dt>LAUNCH</dt> <dd> <p>You are required to specify either the <code>RoleArn</code> or the <code>LocalRoleName</code> but can\'t use both.</p> <p>Specify the <code>RoleArn</code> property as follows:</p> <p> <code>{"RoleArn" : "arn:aws:iam::123456789012:role/LaunchRole"}</code> </p> <p>Specify the <code>LocalRoleName</code> property as follows:</p> <p> <code>{"LocalRoleName": "SCBasicLaunchRole"}</code> </p> <p>If you specify the <code>LocalRoleName</code> property, when an account uses the launch constraint, the IAM role with that name in the account will be used. This allows launch-role constraints to be account-agnostic so the administrator can create fewer resources per shared account.</p> <note> <p>The given role name must exist in the account used to create the launch constraint and the account of the user who launches a product with this launch constraint.</p> </note> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>LAUNCH</code> constraint on a product and portfolio.</p> </dd> <dt>NOTIFICATION</dt> <dd> <p>Specify the <code>NotificationArns</code> property as follows:</p> <p> <code>{"NotificationArns" : ["arn:aws:sns:us-east-1:123456789012:Topic"]}</code> </p> </dd> <dt>RESOURCE_UPDATE</dt> <dd> <p>Specify the <code>TagUpdatesOnProvisionedProduct</code> property as follows:</p> <p> <code>{"Version":"2.0","Properties":{"TagUpdateOnProvisionedProduct":"String"}}</code> </p> <p>The <code>TagUpdatesOnProvisionedProduct</code> property accepts a string value of <code>ALLOWED</code> or <code>NOT_ALLOWED</code>.</p> </dd> <dt>STACKSET</dt> <dd> <p>Specify the <code>Parameters</code> property as follows:</p> <p> <code>{"Version": "String", "Properties": {"AccountList": [ "String" ], "RegionList": [ "String" ], "AdminRole": "String", "ExecutionRole": "String"}}</code> </p> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>STACKSET</code> constraint on a product and portfolio.</p> <p>Products with a <code>STACKSET</code> constraint will launch an CloudFormation stack set.</p> </dd> <dt>TEMPLATE</dt> <dd> <p>Specify the <code>Rules</code> property. For more information, see <a href="http://docs.aws.amazon.com/servicecatalog/latest/adminguide/reference-template_constraint_rules.html">Template Constraint Rules</a>.</p> </dd> </dl>',
        ),
      ),
    ]),
    Type: v.intersect([
      ConstraintTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of constraint.</p> <ul> <li> <p> <code>LAUNCH</code> </p> </li> <li> <p> <code>NOTIFICATION</code> </p> </li> <li> <p> <code>RESOURCE_UPDATE</code> </p> </li> <li> <p> <code>STACKSET</code> </p> </li> <li> <p> <code>TEMPLATE</code> </p> </li> </ul>',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        ConstraintDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the constraint.')),
      ]),
    ),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateConstraintInput' }),
)

export type CreateConstraintInput = v.InferOutput<typeof CreateConstraintInputSchema>

export const ResourceARNSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
  v.metadata({ ref: 'ResourceARN' }),
)

export type ResourceARN = v.InferOutput<typeof ResourceARNSchema>

export const PortfolioDisplayNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'PortfolioDisplayName' }),
)

export type PortfolioDisplayName = v.InferOutput<typeof PortfolioDisplayNameSchema>

export const PortfolioDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2000)),
  v.metadata({ ref: 'PortfolioDescription' }),
)

export type PortfolioDescription = v.InferOutput<typeof PortfolioDescriptionSchema>

export const CreationTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'CreationTime' }),
)

export type CreationTime = v.InferOutput<typeof CreationTimeSchema>

export const ProviderNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'ProviderName' }),
)

export type ProviderName = v.InferOutput<typeof ProviderNameSchema>

export const PortfolioDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([IdSchema, v.pipe(v.any(), v.description('The portfolio identifier.'))]),
        ARN: v.intersect([
          ResourceARNSchema,
          v.pipe(v.any(), v.description('The ARN assigned to the portfolio.')),
        ]),
        DisplayName: v.intersect([
          PortfolioDisplayNameSchema,
          v.pipe(v.any(), v.description('The name to use for display purposes.')),
        ]),
        Description: v.intersect([
          PortfolioDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the portfolio.')),
        ]),
        CreatedTime: v.intersect([
          CreationTimeSchema,
          v.pipe(v.any(), v.description('The UTC time stamp of the creation time.')),
        ]),
        ProviderName: v.intersect([
          ProviderNameSchema,
          v.pipe(v.any(), v.description('The name of the portfolio provider.')),
        ]),
      }),
    ),
    v.description('Information about a portfolio.'),
  ),
  v.metadata({ ref: 'PortfolioDetail' }),
)

export type PortfolioDetail = v.InferOutput<typeof PortfolioDetailSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The tag key.'))]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(v.any(), v.description('The value for this key.')),
      ]),
    }),
    v.description(
      'Information about a tag. A tag is a key-value pair. Tags are propagated to the resources created when provisioning a product.',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.maxLength(50)),
  v.metadata({ ref: 'Tags' }),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const CreatePortfolioOutputSchema = v.pipe(
  v.partial(
    v.object({
      PortfolioDetail: v.intersect([
        PortfolioDetailSchema,
        v.pipe(v.any(), v.description('Information about the portfolio.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Information about the tags associated with the portfolio.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreatePortfolioOutput' }),
)

export type CreatePortfolioOutput = v.InferOutput<typeof CreatePortfolioOutputSchema>

export const AddTagsSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.maxLength(20)),
  v.metadata({ ref: 'AddTags' }),
)

export type AddTags = v.InferOutput<typeof AddTagsSchema>

export const CreatePortfolioInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    DisplayName: v.intersect([
      PortfolioDisplayNameSchema,
      v.pipe(v.any(), v.description('The name to use for display purposes.')),
    ]),
    Description: v.optional(
      v.intersect([
        PortfolioDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the portfolio.')),
      ]),
    ),
    ProviderName: v.intersect([
      ProviderNameSchema,
      v.pipe(v.any(), v.description('The name of the portfolio provider.')),
    ]),
    Tags: v.optional(
      v.intersect([AddTagsSchema, v.pipe(v.any(), v.description('One or more tags.'))]),
    ),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreatePortfolioInput' }),
)

export type CreatePortfolioInput = v.InferOutput<typeof CreatePortfolioInputSchema>

export const CreatePortfolioShareOutputSchema = v.pipe(
  v.partial(
    v.object({
      PortfolioShareToken: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The portfolio shares a unique identifier that only returns if the portfolio is shared to an organization node.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreatePortfolioShareOutput' }),
)

export type CreatePortfolioShareOutput = v.InferOutput<typeof CreatePortfolioShareOutputSchema>

export const OrganizationNodeTypeSchema = v.pipe(
  v.picklist(['ORGANIZATION', 'ORGANIZATIONAL_UNIT', 'ACCOUNT']),
  v.metadata({ ref: 'OrganizationNodeType' }),
)

export type OrganizationNodeType = v.InferOutput<typeof OrganizationNodeTypeSchema>

export const OrganizationNodeValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /(^[0-9]{12}$)|(^arn:aws:organizations::\d{12}:organization\/o-[a-z0-9]{10,32})|(^o-[a-z0-9]{10,32}$)|(^arn:aws:organizations::\d{12}:ou\/o-[a-z0-9]{10,32}\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}$)|(^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$)/,
    ),
  ),
  v.metadata({ ref: 'OrganizationNodeValue' }),
)

export type OrganizationNodeValue = v.InferOutput<typeof OrganizationNodeValueSchema>

export const OrganizationNodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          OrganizationNodeTypeSchema,
          v.pipe(v.any(), v.description('The organization node type.')),
        ]),
        Value: v.intersect([
          OrganizationNodeValueSchema,
          v.pipe(v.any(), v.description('The identifier of the organization node.')),
        ]),
      }),
    ),
    v.description('Information about the organization node.'),
  ),
  v.metadata({ ref: 'OrganizationNode' }),
)

export type OrganizationNode = v.InferOutput<typeof OrganizationNodeSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const CreatePortfolioShareInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PortfolioId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The portfolio identifier.')),
    ]),
    AccountId: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID. For example, <code>123456789012</code>.',
          ),
        ),
      ]),
    ),
    OrganizationNode: v.optional(
      v.intersect([
        OrganizationNodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The organization node to whom you are going to share. When you pass <code>OrganizationNode</code>, it creates <code>PortfolioShare</code> for all of the Amazon Web Services accounts that are associated to the <code>OrganizationNode</code>. The output returns a <code>PortfolioShareToken</code>, which enables the administrator to monitor the status of the <code>PortfolioShare</code> creation process.',
          ),
        ),
      ]),
    ),
    ShareTagOptions: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables or disables <code>TagOptions </code> sharing when creating the portfolio share. If this flag is not provided, TagOptions sharing is disabled.',
          ),
        ),
      ]),
    ),
    SharePrincipals: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Enables or disables <code>Principal</code> sharing when creating the portfolio share. If this flag is not provided, principal sharing is disabled. </p> <p>When you enable Principal Name Sharing for a portfolio share, the share recipient account end users with a principal that matches any of the associated IAM patterns can provision products from the portfolio. Once shared, the share recipient can view associations of <code>PrincipalType</code>: <code>IAM_PATTERN</code> on their portfolio. You can create the principals in the recipient account before or after creating the share. </p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreatePortfolioShareInput' }),
)

export type CreatePortfolioShareInput = v.InferOutput<typeof CreatePortfolioShareInputSchema>

export const OperationNotSupportedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OperationNotSupportedException' }),
)

export type OperationNotSupportedException = v.InferOutput<
  typeof OperationNotSupportedExceptionSchema
>

export const ProductViewOwnerSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(8191)),
  v.metadata({ ref: 'ProductViewOwner' }),
)

export type ProductViewOwner = v.InferOutput<typeof ProductViewOwnerSchema>

export const ProductViewShortDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(8191)),
  v.metadata({ ref: 'ProductViewShortDescription' }),
)

export type ProductViewShortDescription = v.InferOutput<typeof ProductViewShortDescriptionSchema>

export const ProductTypeSchema = v.pipe(
  v.picklist(['CLOUD_FORMATION_TEMPLATE', 'MARKETPLACE', 'TERRAFORM_OPEN_SOURCE']),
  v.metadata({ ref: 'ProductType' }),
)

export type ProductType = v.InferOutput<typeof ProductTypeSchema>

export const ProductViewDistributorSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ProductViewDistributor' }),
)

export type ProductViewDistributor = v.InferOutput<typeof ProductViewDistributorSchema>

export const HasDefaultPathSchema = v.pipe(v.boolean(), v.metadata({ ref: 'HasDefaultPath' }))

export type HasDefaultPath = v.InferOutput<typeof HasDefaultPathSchema>

export const SupportEmailSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(254)),
  v.metadata({ ref: 'SupportEmail' }),
)

export type SupportEmail = v.InferOutput<typeof SupportEmailSchema>

export const SupportDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(8191)),
  v.metadata({ ref: 'SupportDescription' }),
)

export type SupportDescription = v.InferOutput<typeof SupportDescriptionSchema>

export const SupportUrlSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2083)),
  v.metadata({ ref: 'SupportUrl' }),
)

export type SupportUrl = v.InferOutput<typeof SupportUrlSchema>

export const ProductViewSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product view identifier.'))]),
        ProductId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The product identifier.')),
        ]),
        Name: v.intersect([
          ProductViewNameSchema,
          v.pipe(v.any(), v.description('The name of the product.')),
        ]),
        Owner: v.intersect([
          ProductViewOwnerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The owner of the product. Contact the product administrator for the significance of this value.',
            ),
          ),
        ]),
        ShortDescription: v.intersect([
          ProductViewShortDescriptionSchema,
          v.pipe(v.any(), v.description('Short description of the product.')),
        ]),
        Type: v.intersect([
          ProductTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The product type. Contact the product administrator for the significance of this value. If this value is <code>MARKETPLACE</code>, the product was created by Amazon Web Services Marketplace.',
            ),
          ),
        ]),
        Distributor: v.intersect([
          ProductViewDistributorSchema,
          v.pipe(
            v.any(),
            v.description(
              'The distributor of the product. Contact the product administrator for the significance of this value.',
            ),
          ),
        ]),
        HasDefaultPath: v.intersect([
          HasDefaultPathSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the product has a default path. If the product does not have a default path, call <a>ListLaunchPaths</a> to disambiguate between paths. Otherwise, <a>ListLaunchPaths</a> is not required, and the output of <a>ProductViewSummary</a> can be used directly with <a>DescribeProvisioningParameters</a>.',
            ),
          ),
        ]),
        SupportEmail: v.intersect([
          SupportEmailSchema,
          v.pipe(
            v.any(),
            v.description('The email contact information to obtain support for this Product.'),
          ),
        ]),
        SupportDescription: v.intersect([
          SupportDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the support for this Product.')),
        ]),
        SupportUrl: v.intersect([
          SupportUrlSchema,
          v.pipe(v.any(), v.description('The URL information to obtain support for this Product.')),
        ]),
      }),
    ),
    v.description('Summary information about a product view.'),
  ),
  v.metadata({ ref: 'ProductViewSummary' }),
)

export type ProductViewSummary = v.InferOutput<typeof ProductViewSummarySchema>

export const CreatedTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'CreatedTime' }),
)

export type CreatedTime = v.InferOutput<typeof CreatedTimeSchema>

export const SourceTypeSchema = v.pipe(v.literal('CODESTAR'), v.metadata({ ref: 'SourceType' }))

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const CodeStarConnectionArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:[a-z0-9][-.a-z0-9]{0,62}:codestar-connections:([a-z0-9][-.a-z0-9]{0,62})?:([a-z0-9][-.a-z0-9]{0,62})?:[^\/].{0,1023}$/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(1224),
  ),
  v.metadata({ ref: 'CodeStarConnectionArn' }),
)

export type CodeStarConnectionArn = v.InferOutput<typeof CodeStarConnectionArnSchema>

export const RepositorySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'Repository' }),
)

export type Repository = v.InferOutput<typeof RepositorySchema>

export const RepositoryBranchSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
  v.metadata({ ref: 'RepositoryBranch' }),
)

export type RepositoryBranch = v.InferOutput<typeof RepositoryBranchSchema>

export const RepositoryArtifactPathSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'RepositoryArtifactPath' }),
)

export type RepositoryArtifactPath = v.InferOutput<typeof RepositoryArtifactPathSchema>

export const CodeStarParametersSchema = v.pipe(
  v.pipe(
    v.object({
      ConnectionArn: v.intersect([
        CodeStarConnectionArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The CodeStar ARN, which is the connection between Service Catalog and the external repository.',
          ),
        ),
      ]),
      Repository: v.intersect([
        RepositorySchema,
        v.pipe(
          v.any(),
          v.description(
            'The specific repository where the product’s artifact-to-be-synced resides, formatted as "Account/Repo." ',
          ),
        ),
      ]),
      Branch: v.intersect([
        RepositoryBranchSchema,
        v.pipe(v.any(), v.description('The specific branch where the artifact resides. ')),
      ]),
      ArtifactPath: v.intersect([
        RepositoryArtifactPathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The absolute path wehre the artifact resides within the repo and branch, formatted as "folder/file.json." ',
          ),
        ),
      ]),
    }),
    v.description(
      'The subtype containing details about the Codestar connection <code>Type</code>. ',
    ),
  ),
  v.metadata({ ref: 'CodeStarParameters' }),
)

export type CodeStarParameters = v.InferOutput<typeof CodeStarParametersSchema>

export const SourceConnectionParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CodeStar: v.intersect([
          CodeStarParametersSchema,
          v.pipe(v.any(), v.description('Provides <code>ConnectionType</code> details.')),
        ]),
      }),
    ),
    v.description('Provides connection details.'),
  ),
  v.metadata({ ref: 'SourceConnectionParameters' }),
)

export type SourceConnectionParameters = v.InferOutput<typeof SourceConnectionParametersSchema>

export const LastSyncTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'LastSyncTime' }),
)

export type LastSyncTime = v.InferOutput<typeof LastSyncTimeSchema>

export const LastSyncStatusSchema = v.pipe(
  v.picklist(['SUCCEEDED', 'FAILED']),
  v.metadata({ ref: 'LastSyncStatus' }),
)

export type LastSyncStatus = v.InferOutput<typeof LastSyncStatusSchema>

export const LastSyncStatusMessageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'LastSyncStatusMessage' }),
)

export type LastSyncStatusMessage = v.InferOutput<typeof LastSyncStatusMessageSchema>

export const LastSuccessfulSyncTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'LastSuccessfulSyncTime' }),
)

export type LastSuccessfulSyncTime = v.InferOutput<typeof LastSuccessfulSyncTimeSchema>

export const LastSyncSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LastSyncTime: v.intersect([
          LastSyncTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time of the last attempted sync from the repository to the Service Catalog product. ',
            ),
          ),
        ]),
        LastSyncStatus: v.intersect([
          LastSyncStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The current status of the sync. Responses include <code>SUCCEEDED</code> or <code>FAILED</code>. ',
            ),
          ),
        ]),
        LastSyncStatusMessage: v.intersect([
          LastSyncStatusMessageSchema,
          v.pipe(v.any(), v.description("The sync's status message. ")),
        ]),
        LastSuccessfulSyncTime: v.intersect([
          LastSuccessfulSyncTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time of the latest successful sync from the source repo artifact to the Service Catalog product.',
            ),
          ),
        ]),
        LastSuccessfulSyncProvisioningArtifactId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ProvisioningArtifactID of the ProvisioningArtifact created from the latest successful sync. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>Provides details about the product's connection sync and contains the following sub-fields. </p> <ul> <li> <p> <code>LastSyncTime</code> </p> </li> <li> <p> <code>LastSyncStatus</code> </p> </li> <li> <p> <code>LastSyncStatusMessage</code> </p> </li> <li> <p> <code>LastSuccessfulSyncTime</code> </p> </li> <li> <p> <code>LastSuccessfulSyncProvisioningArtifactID</code> </p> </li> </ul>",
    ),
  ),
  v.metadata({ ref: 'LastSync' }),
)

export type LastSync = v.InferOutput<typeof LastSyncSchema>

export const SourceConnectionDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          SourceTypeSchema,
          v.pipe(
            v.any(),
            v.description('The only supported <code>SourceConnection</code> type is Codestar.'),
          ),
        ]),
        ConnectionParameters: v.intersect([
          SourceConnectionParametersSchema,
          v.pipe(
            v.any(),
            v.description('The connection details based on the connection <code>Type</code>.'),
          ),
        ]),
        LastSync: v.intersect([
          LastSyncSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Provides details about the product's connection sync and contains the following sub-fields. </p> <ul> <li> <p> <code>LastSyncTime</code> </p> </li> <li> <p> <code>LastSyncStatus</code> </p> </li> <li> <p> <code>LastSyncStatusMessage</code> </p> </li> <li> <p> <code>LastSuccessfulSyncTime</code> </p> </li> <li> <p> <code>LastSuccessfulSyncProvisioningArtifactID</code> </p> </li> </ul>",
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides details about the configured <code>SourceConnection</code>. '),
  ),
  v.metadata({ ref: 'SourceConnectionDetail' }),
)

export type SourceConnectionDetail = v.InferOutput<typeof SourceConnectionDetailSchema>

export const ProductViewDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProductViewSummary: v.intersect([
          ProductViewSummarySchema,
          v.pipe(v.any(), v.description('Summary information about the product view.')),
        ]),
        Status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the product.</p> <ul> <li> <p> <code>AVAILABLE</code> - The product is ready for use.</p> </li> <li> <p> <code>CREATING</code> - Product creation has started; the product is not ready for use.</p> </li> <li> <p> <code>FAILED</code> - An action failed.</p> </li> </ul>',
            ),
          ),
        ]),
        ProductARN: v.intersect([
          ResourceARNSchema,
          v.pipe(v.any(), v.description('The ARN of the product.')),
        ]),
        CreatedTime: v.intersect([
          CreatedTimeSchema,
          v.pipe(v.any(), v.description('The UTC time stamp of the creation time.')),
        ]),
        SourceConnection: v.intersect([
          SourceConnectionDetailSchema,
          v.pipe(
            v.any(),
            v.description(
              'A top level <code>ProductViewDetail</code> response containing details about the product’s connection. Service Catalog returns this field for the <code>CreateProduct</code>, <code>UpdateProduct</code>, <code>DescribeProductAsAdmin</code>, and <code>SearchProductAsAdmin</code> APIs. This response contains the same fields as the <code>ConnectionParameters</code> request, with the addition of the <code>LastSync</code> response.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about a product view.'),
  ),
  v.metadata({ ref: 'ProductViewDetail' }),
)

export type ProductViewDetail = v.InferOutput<typeof ProductViewDetailSchema>

export const ProvisioningArtifactNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(8192)),
  v.metadata({ ref: 'ProvisioningArtifactName' }),
)

export type ProvisioningArtifactName = v.InferOutput<typeof ProvisioningArtifactNameSchema>

export const ProvisioningArtifactTypeSchema = v.pipe(
  v.picklist([
    'CLOUD_FORMATION_TEMPLATE',
    'MARKETPLACE_AMI',
    'MARKETPLACE_CAR',
    'TERRAFORM_OPEN_SOURCE',
  ]),
  v.metadata({ ref: 'ProvisioningArtifactType' }),
)

export type ProvisioningArtifactType = v.InferOutput<typeof ProvisioningArtifactTypeSchema>

export const ProvisioningArtifactActiveSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'ProvisioningArtifactActive' }),
)

export type ProvisioningArtifactActive = v.InferOutput<typeof ProvisioningArtifactActiveSchema>

export const ProvisioningArtifactGuidanceSchema = v.pipe(
  v.picklist(['DEFAULT', 'DEPRECATED']),
  v.metadata({ ref: 'ProvisioningArtifactGuidance' }),
)

export type ProvisioningArtifactGuidance = v.InferOutput<typeof ProvisioningArtifactGuidanceSchema>

export const SourceRevisionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'SourceRevision' }),
)

export type SourceRevision = v.InferOutput<typeof SourceRevisionSchema>

export const ProvisioningArtifactDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The identifier of the provisioning artifact.')),
        ]),
        Name: v.intersect([
          ProvisioningArtifactNameSchema,
          v.pipe(v.any(), v.description('The name of the provisioning artifact.')),
        ]),
        Description: v.intersect([
          ProvisioningArtifactNameSchema,
          v.pipe(v.any(), v.description('The description of the provisioning artifact.')),
        ]),
        Type: v.intersect([
          ProvisioningArtifactTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of provisioning artifact.</p> <ul> <li> <p> <code>CLOUD_FORMATION_TEMPLATE</code> - CloudFormation template</p> </li> <li> <p> <code>MARKETPLACE_AMI</code> - Amazon Web Services Marketplace AMI</p> </li> <li> <p> <code>MARKETPLACE_CAR</code> - Amazon Web Services Marketplace Clusters and Amazon Web Services Resources</p> </li> </ul>',
            ),
          ),
        ]),
        CreatedTime: v.intersect([
          CreationTimeSchema,
          v.pipe(v.any(), v.description('The UTC time stamp of the creation time.')),
        ]),
        Active: v.intersect([
          ProvisioningArtifactActiveSchema,
          v.pipe(v.any(), v.description('Indicates whether the product version is active.')),
        ]),
        Guidance: v.intersect([
          ProvisioningArtifactGuidanceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information set by the administrator to provide guidance to end users about which provisioning artifacts to use.',
            ),
          ),
        ]),
        SourceRevision: v.intersect([
          SourceRevisionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the revision of the external artifact that was used to automatically sync the Service Catalog product and create the provisioning artifact. Service Catalog includes this response parameter as a high level field to the existing <code>ProvisioningArtifactDetail</code> type, which is returned as part of the response for <code>CreateProduct</code>, <code>UpdateProduct</code>, <code>DescribeProductAsAdmin</code>, <code>DescribeProvisioningArtifact</code>, <code>ListProvisioningArtifact</code>, and <code>UpdateProvisioningArticat</code> APIs. </p> <p>This field only exists for Repo-Synced products. </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about a provisioning artifact (also known as a version) for a product.',
    ),
  ),
  v.metadata({ ref: 'ProvisioningArtifactDetail' }),
)

export type ProvisioningArtifactDetail = v.InferOutput<typeof ProvisioningArtifactDetailSchema>

export const CreateProductOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProductViewDetail: v.intersect([
        ProductViewDetailSchema,
        v.pipe(v.any(), v.description('Information about the product view.')),
      ]),
      ProvisioningArtifactDetail: v.intersect([
        ProvisioningArtifactDetailSchema,
        v.pipe(v.any(), v.description('Information about the provisioning artifact. ')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Information about the tags associated with the product.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateProductOutput' }),
)

export type CreateProductOutput = v.InferOutput<typeof CreateProductOutputSchema>

export const ProvisioningArtifactDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(8192)),
  v.metadata({ ref: 'ProvisioningArtifactDescription' }),
)

export type ProvisioningArtifactDescription = v.InferOutput<
  typeof ProvisioningArtifactDescriptionSchema
>

export const ProvisioningArtifactInfoValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ProvisioningArtifactInfoValue' }),
)

export type ProvisioningArtifactInfoValue = v.InferOutput<
  typeof ProvisioningArtifactInfoValueSchema
>

export const ProvisioningArtifactInfoSchema = v.pipe(
  v.record(v.string(), ProvisioningArtifactInfoValueSchema),
  v.metadata({ ref: 'ProvisioningArtifactInfo' }),
)

export type ProvisioningArtifactInfo = v.InferOutput<typeof ProvisioningArtifactInfoSchema>

export const DisableTemplateValidationSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'DisableTemplateValidation' }),
)

export type DisableTemplateValidation = v.InferOutput<typeof DisableTemplateValidationSchema>

export const ProvisioningArtifactPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          ProvisioningArtifactNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the provisioning artifact (for example, v1 v2beta). No spaces are allowed.',
            ),
          ),
        ]),
        Description: v.intersect([
          ProvisioningArtifactDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The description of the provisioning artifact, including how it differs from the previous provisioning artifact.',
            ),
          ),
        ]),
        Info: v.intersect([
          ProvisioningArtifactInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specify the template source with one of the following options, but not both. Keys accepted: [ <code>LoadTemplateFromURL</code>, <code>ImportFromPhysicalId</code> ]</p> <p>The URL of the CloudFormation template in Amazon S3 or GitHub in JSON format. Specify the URL in JSON format as follows:</p> <p> <code>"LoadTemplateFromURL": "https://s3.amazonaws.com/cf-templates-ozkq9d3hgiq2-us-east-1/..."</code> </p> <p> <code>ImportFromPhysicalId</code>: The physical id of the resource that contains the template. Currently only supports CloudFormation stack arn. Specify the physical id in JSON format as follows: <code>ImportFromPhysicalId: “arn:aws:cloudformation:[us-east-1]:[accountId]:stack/[StackName]/[resourceId]</code> </p>',
            ),
          ),
        ]),
        Type: v.intersect([
          ProvisioningArtifactTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of provisioning artifact.</p> <ul> <li> <p> <code>CLOUD_FORMATION_TEMPLATE</code> - CloudFormation template</p> </li> <li> <p> <code>MARKETPLACE_AMI</code> - Amazon Web Services Marketplace AMI</p> </li> <li> <p> <code>MARKETPLACE_CAR</code> - Amazon Web Services Marketplace Clusters and Amazon Web Services Resources</p> </li> <li> <p> <code>TERRAFORM_OPEN_SOURCE</code> - Terraform open source configuration file</p> </li> </ul>',
            ),
          ),
        ]),
        DisableTemplateValidation: v.intersect([
          DisableTemplateValidationSchema,
          v.pipe(
            v.any(),
            v.description(
              'If set to true, Service Catalog stops validating the specified provisioning artifact even if it is invalid.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about a provisioning artifact (also known as a version) for a product.',
    ),
  ),
  v.metadata({ ref: 'ProvisioningArtifactProperties' }),
)

export type ProvisioningArtifactProperties = v.InferOutput<
  typeof ProvisioningArtifactPropertiesSchema
>

export const SourceConnectionSchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.optional(
        v.intersect([
          SourceTypeSchema,
          v.pipe(
            v.any(),
            v.description('The only supported <code>SourceConnection</code> type is Codestar. '),
          ),
        ]),
      ),
      ConnectionParameters: v.intersect([
        SourceConnectionParametersSchema,
        v.pipe(
          v.any(),
          v.description('The connection details based on the connection <code>Type</code>. '),
        ),
      ]),
    }),
    v.description(
      'A top level <code>ProductViewDetail</code> response containing details about the product’s connection. Service Catalog returns this field for the <code>CreateProduct</code>, <code>UpdateProduct</code>, <code>DescribeProductAsAdmin</code>, and <code>SearchProductAsAdmin</code> APIs. This response contains the same fields as the <code>ConnectionParameters</code> request, with the addition of the <code>LastSync</code> response.',
    ),
  ),
  v.metadata({ ref: 'SourceConnection' }),
)

export type SourceConnection = v.InferOutput<typeof SourceConnectionSchema>

export const CreateProductInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      ProductViewNameSchema,
      v.pipe(v.any(), v.description('The name of the product.')),
    ]),
    Owner: v.intersect([
      ProductViewOwnerSchema,
      v.pipe(v.any(), v.description('The owner of the product.')),
    ]),
    Description: v.optional(
      v.intersect([
        ProductViewShortDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the product.')),
      ]),
    ),
    Distributor: v.optional(
      v.intersect([
        ProductViewOwnerSchema,
        v.pipe(v.any(), v.description('The distributor of the product.')),
      ]),
    ),
    SupportDescription: v.optional(
      v.intersect([
        SupportDescriptionSchema,
        v.pipe(v.any(), v.description('The support information about the product.')),
      ]),
    ),
    SupportEmail: v.optional(
      v.intersect([
        SupportEmailSchema,
        v.pipe(v.any(), v.description('The contact email for product support.')),
      ]),
    ),
    SupportUrl: v.optional(
      v.intersect([
        SupportUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The contact URL for product support.</p> <p> <code>^https?:\\/\\// </code>/ is the pattern used to validate SupportUrl.</p>',
          ),
        ),
      ]),
    ),
    ProductType: v.intersect([
      ProductTypeSchema,
      v.pipe(v.any(), v.description('The type of product.')),
    ]),
    Tags: v.optional(
      v.intersect([AddTagsSchema, v.pipe(v.any(), v.description('One or more tags.'))]),
    ),
    ProvisioningArtifactParameters: v.optional(
      v.intersect([
        ProvisioningArtifactPropertiesSchema,
        v.pipe(v.any(), v.description('The configuration of the provisioning artifact. ')),
      ]),
    ),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
        ),
      ),
    ]),
    SourceConnection: v.optional(
      v.intersect([
        SourceConnectionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies connection details for the created product and syncs the product to the connection source artifact. This automatically manages the product's artifacts based on changes to the source. The <code>SourceConnection</code> parameter consists of the following sub-fields.</p> <ul> <li> <p> <code>Type</code> </p> </li> <li> <p> <code>ConnectionParamters</code> </p> </li> </ul>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateProductInput' }),
)

export type CreateProductInput = v.InferOutput<typeof CreateProductInputSchema>

export const ProvisionedProductPlanNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ProvisionedProductPlanName' }),
)

export type ProvisionedProductPlanName = v.InferOutput<typeof ProvisionedProductPlanNameSchema>

export const ProvisionedProductNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9][a-zA-Z0-9._-]*/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'ProvisionedProductName' }),
)

export type ProvisionedProductName = v.InferOutput<typeof ProvisionedProductNameSchema>

export const CreateProvisionedProductPlanOutputSchema = v.pipe(
  v.partial(
    v.object({
      PlanName: v.intersect([
        ProvisionedProductPlanNameSchema,
        v.pipe(v.any(), v.description('The name of the plan.')),
      ]),
      PlanId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The plan identifier.'))]),
      ProvisionProductId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The product identifier.')),
      ]),
      ProvisionedProductName: v.intersect([
        ProvisionedProductNameSchema,
        v.pipe(v.any(), v.description('The user-friendly name of the provisioned product.')),
      ]),
      ProvisioningArtifactId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the provisioning artifact.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateProvisionedProductPlanOutput' }),
)

export type CreateProvisionedProductPlanOutput = v.InferOutput<
  typeof CreateProvisionedProductPlanOutputSchema
>

export const ProvisionedProductPlanTypeSchema = v.pipe(
  v.literal('CLOUDFORMATION'),
  v.metadata({ ref: 'ProvisionedProductPlanType' }),
)

export type ProvisionedProductPlanType = v.InferOutput<typeof ProvisionedProductPlanTypeSchema>

export const NotificationArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(1224),
  ),
  v.metadata({ ref: 'NotificationArn' }),
)

export type NotificationArn = v.InferOutput<typeof NotificationArnSchema>

export const NotificationArnsSchema = v.pipe(
  v.pipe(v.array(NotificationArnSchema), v.maxLength(5)),
  v.metadata({ ref: 'NotificationArns' }),
)

export type NotificationArns = v.InferOutput<typeof NotificationArnsSchema>

export const ParameterKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'ParameterKey' }),
)

export type ParameterKey = v.InferOutput<typeof ParameterKeySchema>

export const ParameterValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(4096)),
  v.metadata({ ref: 'ParameterValue' }),
)

export type ParameterValue = v.InferOutput<typeof ParameterValueSchema>

export const UsePreviousValueSchema = v.pipe(v.boolean(), v.metadata({ ref: 'UsePreviousValue' }))

export type UsePreviousValue = v.InferOutput<typeof UsePreviousValueSchema>

export const UpdateProvisioningParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          ParameterKeySchema,
          v.pipe(v.any(), v.description('The parameter key.')),
        ]),
        Value: v.intersect([
          ParameterValueSchema,
          v.pipe(v.any(), v.description('The parameter value.')),
        ]),
        UsePreviousValue: v.intersect([
          UsePreviousValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'If set to true, <code>Value</code> is ignored and the previous parameter value is kept.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The parameter key-value pair used to update a provisioned product.'),
  ),
  v.metadata({ ref: 'UpdateProvisioningParameter' }),
)

export type UpdateProvisioningParameter = v.InferOutput<typeof UpdateProvisioningParameterSchema>

export const UpdateProvisioningParametersSchema = v.pipe(
  v.array(UpdateProvisioningParameterSchema),
  v.metadata({ ref: 'UpdateProvisioningParameters' }),
)

export type UpdateProvisioningParameters = v.InferOutput<typeof UpdateProvisioningParametersSchema>

export const CreateProvisionedProductPlanInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PlanName: v.intersect([
      ProvisionedProductPlanNameSchema,
      v.pipe(v.any(), v.description('The name of the plan.')),
    ]),
    PlanType: v.intersect([
      ProvisionedProductPlanTypeSchema,
      v.pipe(v.any(), v.description('The plan type.')),
    ]),
    NotificationArns: v.optional(
      v.intersect([
        NotificationArnsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Passed to CloudFormation. The SNS topic ARNs to which to publish stack-related events.',
          ),
        ),
      ]),
    ),
    PathId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>.',
          ),
        ),
      ]),
    ),
    ProductId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
    ProvisionedProductName: v.intersect([
      ProvisionedProductNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A user-friendly name for the provisioned product. This value must be unique for the Amazon Web Services account and cannot be updated after the product is provisioned.',
        ),
      ),
    ]),
    ProvisioningArtifactId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The identifier of the provisioning artifact.')),
    ]),
    ProvisioningParameters: v.optional(
      v.intersect([
        UpdateProvisioningParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Parameters specified by the administrator that are required for provisioning the product.',
          ),
        ),
      ]),
    ),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>One or more tags.</p> <p>If the plan is for an existing provisioned product, the product must have a <code>RESOURCE_UPDATE</code> constraint with <code>TagUpdatesOnProvisionedProduct</code> set to <code>ALLOWED</code> to allow tag updates.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateProvisionedProductPlanInput' }),
)

export type CreateProvisionedProductPlanInput = v.InferOutput<
  typeof CreateProvisionedProductPlanInputSchema
>

export const CreateProvisioningArtifactOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProvisioningArtifactDetail: v.intersect([
        ProvisioningArtifactDetailSchema,
        v.pipe(v.any(), v.description('Information about the provisioning artifact.')),
      ]),
      Info: v.intersect([
        ProvisioningArtifactInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify the template source with one of the following options, but not both. Keys accepted: [ <code>LoadTemplateFromURL</code>, <code>ImportFromPhysicalId</code> ].</p> <p>Use the URL of the CloudFormation template in Amazon S3 or GitHub in JSON format. </p> <p> <code>LoadTemplateFromURL</code> </p> <p>Use the URL of the CloudFormation template in Amazon S3 or GitHub in JSON format.</p> <p> <code>ImportFromPhysicalId</code> </p> <p>Use the physical id of the resource that contains the template; currently supports CloudFormation stack ARN.</p>',
          ),
        ),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(v.any(), v.description('The status of the current request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateProvisioningArtifactOutput' }),
)

export type CreateProvisioningArtifactOutput = v.InferOutput<
  typeof CreateProvisioningArtifactOutputSchema
>

export const CreateProvisioningArtifactInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ProductId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
    Parameters: v.intersect([
      ProvisioningArtifactPropertiesSchema,
      v.pipe(v.any(), v.description('The configuration for the provisioning artifact.')),
    ]),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateProvisioningArtifactInput' }),
)

export type CreateProvisioningArtifactInput = v.InferOutput<
  typeof CreateProvisioningArtifactInputSchema
>

export const ServiceActionNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]*/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ServiceActionName' }),
)

export type ServiceActionName = v.InferOutput<typeof ServiceActionNameSchema>

export const ServiceActionDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ServiceActionDescription' }),
)

export type ServiceActionDescription = v.InferOutput<typeof ServiceActionDescriptionSchema>

export const ServiceActionDefinitionTypeSchema = v.pipe(
  v.literal('SSM_AUTOMATION'),
  v.metadata({ ref: 'ServiceActionDefinitionType' }),
)

export type ServiceActionDefinitionType = v.InferOutput<typeof ServiceActionDefinitionTypeSchema>

export const ServiceActionSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The self-service action identifier.')),
        ]),
        Name: v.intersect([
          ServiceActionNameSchema,
          v.pipe(v.any(), v.description('The self-service action name.')),
        ]),
        Description: v.intersect([
          ServiceActionDescriptionSchema,
          v.pipe(v.any(), v.description('The self-service action description.')),
        ]),
        DefinitionType: v.intersect([
          ServiceActionDefinitionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The self-service action definition type. For example, <code>SSM_AUTOMATION</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Detailed information about the self-service action.'),
  ),
  v.metadata({ ref: 'ServiceActionSummary' }),
)

export type ServiceActionSummary = v.InferOutput<typeof ServiceActionSummarySchema>

export const ServiceActionDefinitionValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ServiceActionDefinitionValue' }),
)

export type ServiceActionDefinitionValue = v.InferOutput<typeof ServiceActionDefinitionValueSchema>

export const ServiceActionDefinitionMapSchema = v.pipe(
  v.record(v.string(), ServiceActionDefinitionValueSchema),
  v.metadata({ ref: 'ServiceActionDefinitionMap' }),
)

export type ServiceActionDefinitionMap = v.InferOutput<typeof ServiceActionDefinitionMapSchema>

export const ServiceActionDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ServiceActionSummary: v.intersect([
          ServiceActionSummarySchema,
          v.pipe(v.any(), v.description('Summary information about the self-service action.')),
        ]),
        Definition: v.intersect([
          ServiceActionDefinitionMapSchema,
          v.pipe(v.any(), v.description('A map that defines the self-service action.')),
        ]),
      }),
    ),
    v.description('An object containing detailed information about the self-service action.'),
  ),
  v.metadata({ ref: 'ServiceActionDetail' }),
)

export type ServiceActionDetail = v.InferOutput<typeof ServiceActionDetailSchema>

export const CreateServiceActionOutputSchema = v.pipe(
  v.partial(
    v.object({
      ServiceActionDetail: v.intersect([
        ServiceActionDetailSchema,
        v.pipe(
          v.any(),
          v.description('An object containing information about the self-service action.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateServiceActionOutput' }),
)

export type CreateServiceActionOutput = v.InferOutput<typeof CreateServiceActionOutputSchema>

export const CreateServiceActionInputSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ServiceActionNameSchema,
      v.pipe(v.any(), v.description('The self-service action name.')),
    ]),
    DefinitionType: v.intersect([
      ServiceActionDefinitionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The service action definition type. For example, <code>SSM_AUTOMATION</code>.',
        ),
      ),
    ]),
    Definition: v.intersect([
      ServiceActionDefinitionMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The self-service action definition. Can be one of the following:</p> <dl> <dt>Name</dt> <dd> <p>The name of the Amazon Web Services Systems Manager document (SSM document). For example, <code>AWS-RestartEC2Instance</code>.</p> <p>If you are using a shared SSM document, you must provide the ARN instead of the name.</p> </dd> <dt>Version</dt> <dd> <p>The Amazon Web Services Systems Manager automation document version. For example, <code>"Version": "1"</code> </p> </dd> <dt>AssumeRole</dt> <dd> <p>The Amazon Resource Name (ARN) of the role that performs the self-service actions on your behalf. For example, <code>"AssumeRole": "arn:aws:iam::12345678910:role/ActionRole"</code>.</p> <p>To reuse the provisioned product launch role, set to <code>"AssumeRole": "LAUNCH_ROLE"</code>.</p> </dd> <dt>Parameters</dt> <dd> <p>The list of parameters in JSON format.</p> <p>For example: <code>[{\\"Name\\":\\"InstanceId\\",\\"Type\\":\\"TARGET\\"}]</code> or <code>[{\\"Name\\":\\"InstanceId\\",\\"Type\\":\\"TEXT_VALUE\\"}]</code>.</p> </dd> </dl>',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        ServiceActionDescriptionSchema,
        v.pipe(v.any(), v.description('The self-service action description.')),
      ]),
    ),
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateServiceActionInput' }),
)

export type CreateServiceActionInput = v.InferOutput<typeof CreateServiceActionInputSchema>

export const TagOptionKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagOptionKey' }),
)

export type TagOptionKey = v.InferOutput<typeof TagOptionKeySchema>

export const TagOptionValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagOptionValue' }),
)

export type TagOptionValue = v.InferOutput<typeof TagOptionValueSchema>

export const TagOptionActiveSchema = v.pipe(v.boolean(), v.metadata({ ref: 'TagOptionActive' }))

export type TagOptionActive = v.InferOutput<typeof TagOptionActiveSchema>

export const OwnerSchema = v.pipe(v.string(), v.metadata({ ref: 'Owner' }))

export type Owner = v.InferOutput<typeof OwnerSchema>

export const TagOptionDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          TagOptionKeySchema,
          v.pipe(v.any(), v.description('The TagOption key.')),
        ]),
        Value: v.intersect([
          TagOptionValueSchema,
          v.pipe(v.any(), v.description('The TagOption value.')),
        ]),
        Active: v.intersect([
          TagOptionActiveSchema,
          v.pipe(v.any(), v.description('The TagOption active state.')),
        ]),
        Id: v.intersect([
          TagOptionIdSchema,
          v.pipe(v.any(), v.description('The TagOption identifier.')),
        ]),
        Owner: v.intersect([
          OwnerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Web Services account Id of the owner account that created the TagOption.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about a TagOption.'),
  ),
  v.metadata({ ref: 'TagOptionDetail' }),
)

export type TagOptionDetail = v.InferOutput<typeof TagOptionDetailSchema>

export const CreateTagOptionOutputSchema = v.pipe(
  v.partial(
    v.object({
      TagOptionDetail: v.intersect([
        TagOptionDetailSchema,
        v.pipe(v.any(), v.description('Information about the TagOption.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateTagOptionOutput' }),
)

export type CreateTagOptionOutput = v.InferOutput<typeof CreateTagOptionOutputSchema>

export const CreateTagOptionInputSchema = v.pipe(
  v.object({
    Key: v.intersect([TagOptionKeySchema, v.pipe(v.any(), v.description('The TagOption key.'))]),
    Value: v.intersect([
      TagOptionValueSchema,
      v.pipe(v.any(), v.description('The TagOption value.')),
    ]),
  }),
  v.metadata({ ref: 'CreateTagOptionInput' }),
)

export type CreateTagOptionInput = v.InferOutput<typeof CreateTagOptionInputSchema>

export const DeleteConstraintOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteConstraintOutput' }),
)

export type DeleteConstraintOutput = v.InferOutput<typeof DeleteConstraintOutputSchema>

export const DeleteConstraintInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The identifier of the constraint.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteConstraintInput' }),
)

export type DeleteConstraintInput = v.InferOutput<typeof DeleteConstraintInputSchema>

export const DeletePortfolioOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeletePortfolioOutput' }),
)

export type DeletePortfolioOutput = v.InferOutput<typeof DeletePortfolioOutputSchema>

export const DeletePortfolioInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Id: v.intersect([IdSchema, v.pipe(v.any(), v.description('The portfolio identifier.'))]),
  }),
  v.metadata({ ref: 'DeletePortfolioInput' }),
)

export type DeletePortfolioInput = v.InferOutput<typeof DeletePortfolioInputSchema>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const DeletePortfolioShareOutputSchema = v.pipe(
  v.partial(
    v.object({
      PortfolioShareToken: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The portfolio share unique identifier. This will only be returned if delete is made to an organization node.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeletePortfolioShareOutput' }),
)

export type DeletePortfolioShareOutput = v.InferOutput<typeof DeletePortfolioShareOutputSchema>

export const DeletePortfolioShareInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PortfolioId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The portfolio identifier.')),
    ]),
    AccountId: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services account ID.')),
      ]),
    ),
    OrganizationNode: v.optional(
      v.intersect([
        OrganizationNodeSchema,
        v.pipe(
          v.any(),
          v.description('The organization node to whom you are going to stop sharing.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeletePortfolioShareInput' }),
)

export type DeletePortfolioShareInput = v.InferOutput<typeof DeletePortfolioShareInputSchema>

export const DeleteProductOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteProductOutput' }),
)

export type DeleteProductOutput = v.InferOutput<typeof DeleteProductOutputSchema>

export const DeleteProductInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Id: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
  }),
  v.metadata({ ref: 'DeleteProductInput' }),
)

export type DeleteProductInput = v.InferOutput<typeof DeleteProductInputSchema>

export const DeleteProvisionedProductPlanOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteProvisionedProductPlanOutput' }),
)

export type DeleteProvisionedProductPlanOutput = v.InferOutput<
  typeof DeleteProvisionedProductPlanOutputSchema
>

export const IgnoreErrorsSchema = v.pipe(v.boolean(), v.metadata({ ref: 'IgnoreErrors' }))

export type IgnoreErrors = v.InferOutput<typeof IgnoreErrorsSchema>

export const DeleteProvisionedProductPlanInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PlanId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The plan identifier.'))]),
    IgnoreErrors: v.optional(
      v.intersect([
        IgnoreErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to true, Service Catalog stops managing the specified provisioned product even if it cannot delete the underlying resources.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteProvisionedProductPlanInput' }),
)

export type DeleteProvisionedProductPlanInput = v.InferOutput<
  typeof DeleteProvisionedProductPlanInputSchema
>

export const DeleteProvisioningArtifactOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteProvisioningArtifactOutput' }),
)

export type DeleteProvisioningArtifactOutput = v.InferOutput<
  typeof DeleteProvisioningArtifactOutputSchema
>

export const DeleteProvisioningArtifactInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ProductId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
    ProvisioningArtifactId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The identifier of the provisioning artifact.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteProvisioningArtifactInput' }),
)

export type DeleteProvisioningArtifactInput = v.InferOutput<
  typeof DeleteProvisioningArtifactInputSchema
>

export const DeleteServiceActionOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteServiceActionOutput' }),
)

export type DeleteServiceActionOutput = v.InferOutput<typeof DeleteServiceActionOutputSchema>

export const DeleteServiceActionInputSchema = v.pipe(
  v.object({
    Id: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
        ),
      ),
    ]),
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteServiceActionInput' }),
)

export type DeleteServiceActionInput = v.InferOutput<typeof DeleteServiceActionInputSchema>

export const DeleteTagOptionOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteTagOptionOutput' }),
)

export type DeleteTagOptionOutput = v.InferOutput<typeof DeleteTagOptionOutputSchema>

export const DeleteTagOptionInputSchema = v.pipe(
  v.object({
    Id: v.intersect([
      TagOptionIdSchema,
      v.pipe(v.any(), v.description('The TagOption identifier.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteTagOptionInput' }),
)

export type DeleteTagOptionInput = v.InferOutput<typeof DeleteTagOptionInputSchema>

export const DescribeConstraintOutputSchema = v.pipe(
  v.partial(
    v.object({
      ConstraintDetail: v.intersect([
        ConstraintDetailSchema,
        v.pipe(v.any(), v.description('Information about the constraint.')),
      ]),
      ConstraintParameters: v.intersect([
        ConstraintParametersSchema,
        v.pipe(v.any(), v.description('The constraint parameters.')),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(v.any(), v.description('The status of the current request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeConstraintOutput' }),
)

export type DescribeConstraintOutput = v.InferOutput<typeof DescribeConstraintOutputSchema>

export const DescribeConstraintInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The identifier of the constraint.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeConstraintInput' }),
)

export type DescribeConstraintInput = v.InferOutput<typeof DescribeConstraintInputSchema>

export const CopyProductStatusSchema = v.pipe(
  v.picklist(['SUCCEEDED', 'IN_PROGRESS', 'FAILED']),
  v.metadata({ ref: 'CopyProductStatus' }),
)

export type CopyProductStatus = v.InferOutput<typeof CopyProductStatusSchema>

export const StatusDetailSchema = v.pipe(v.string(), v.metadata({ ref: 'StatusDetail' }))

export type StatusDetail = v.InferOutput<typeof StatusDetailSchema>

export const DescribeCopyProductStatusOutputSchema = v.pipe(
  v.partial(
    v.object({
      CopyProductStatus: v.intersect([
        CopyProductStatusSchema,
        v.pipe(v.any(), v.description('The status of the copy product operation.')),
      ]),
      TargetProductId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the copied product.')),
      ]),
      StatusDetail: v.intersect([
        StatusDetailSchema,
        v.pipe(v.any(), v.description('The status message.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeCopyProductStatusOutput' }),
)

export type DescribeCopyProductStatusOutput = v.InferOutput<
  typeof DescribeCopyProductStatusOutputSchema
>

export const DescribeCopyProductStatusInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    CopyProductToken: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the copy product operation. This token is returned by <a>CopyProduct</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeCopyProductStatusInput' }),
)

export type DescribeCopyProductStatusInput = v.InferOutput<
  typeof DescribeCopyProductStatusInputSchema
>

export const TagOptionDetailsSchema = v.pipe(
  v.array(TagOptionDetailSchema),
  v.metadata({ ref: 'TagOptionDetails' }),
)

export type TagOptionDetails = v.InferOutput<typeof TagOptionDetailsSchema>

export const BudgetDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BudgetName: v.intersect([
          BudgetNameSchema,
          v.pipe(v.any(), v.description('Name of the associated budget.')),
        ]),
      }),
    ),
    v.description('Information about a budget.'),
  ),
  v.metadata({ ref: 'BudgetDetail' }),
)

export type BudgetDetail = v.InferOutput<typeof BudgetDetailSchema>

export const BudgetsSchema = v.pipe(v.array(BudgetDetailSchema), v.metadata({ ref: 'Budgets' }))

export type Budgets = v.InferOutput<typeof BudgetsSchema>

export const DescribePortfolioOutputSchema = v.pipe(
  v.partial(
    v.object({
      PortfolioDetail: v.intersect([
        PortfolioDetailSchema,
        v.pipe(v.any(), v.description('Information about the portfolio.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Information about the tags associated with the portfolio.')),
      ]),
      TagOptions: v.intersect([
        TagOptionDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Information about the TagOptions associated with the portfolio.'),
        ),
      ]),
      Budgets: v.intersect([
        BudgetsSchema,
        v.pipe(v.any(), v.description('Information about the associated budgets.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribePortfolioOutput' }),
)

export type DescribePortfolioOutput = v.InferOutput<typeof DescribePortfolioOutputSchema>

export const DescribePortfolioInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Id: v.intersect([IdSchema, v.pipe(v.any(), v.description('The portfolio identifier.'))]),
  }),
  v.metadata({ ref: 'DescribePortfolioInput' }),
)

export type DescribePortfolioInput = v.InferOutput<typeof DescribePortfolioInputSchema>

export const ShareStatusSchema = v.pipe(
  v.picklist(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED', 'COMPLETED_WITH_ERRORS', 'ERROR']),
  v.metadata({ ref: 'ShareStatus' }),
)

export type ShareStatus = v.InferOutput<typeof ShareStatusSchema>

export const SuccessfulSharesSchema = v.pipe(
  v.array(AccountIdSchema),
  v.metadata({ ref: 'SuccessfulShares' }),
)

export type SuccessfulShares = v.InferOutput<typeof SuccessfulSharesSchema>

export const NamespacesSchema = v.pipe(v.array(AccountIdSchema), v.metadata({ ref: 'Namespaces' }))

export type Namespaces = v.InferOutput<typeof NamespacesSchema>

export const MessageSchema = v.pipe(v.string(), v.metadata({ ref: 'Message' }))

export type Message = v.InferOutput<typeof MessageSchema>

export const ErrorSchema = v.pipe(v.string(), v.metadata({ ref: 'Error' }))

export type Error = v.InferOutput<typeof ErrorSchema>

export const ShareErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Accounts: v.intersect([
          NamespacesSchema,
          v.pipe(v.any(), v.description('List of accounts impacted by the error.')),
        ]),
        Message: v.intersect([
          MessageSchema,
          v.pipe(v.any(), v.description('Information about the error.')),
        ]),
        Error: v.intersect([
          ErrorSchema,
          v.pipe(v.any(), v.description('Error type that happened when processing the operation.')),
        ]),
      }),
    ),
    v.description('Errors that occurred during the portfolio share operation.'),
  ),
  v.metadata({ ref: 'ShareError' }),
)

export type ShareError = v.InferOutput<typeof ShareErrorSchema>

export const ShareErrorsSchema = v.pipe(
  v.array(ShareErrorSchema),
  v.metadata({ ref: 'ShareErrors' }),
)

export type ShareErrors = v.InferOutput<typeof ShareErrorsSchema>

export const ShareDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SuccessfulShares: v.intersect([
          SuccessfulSharesSchema,
          v.pipe(v.any(), v.description('List of accounts for whom the operation succeeded.')),
        ]),
        ShareErrors: v.intersect([
          ShareErrorsSchema,
          v.pipe(v.any(), v.description('List of errors.')),
        ]),
      }),
    ),
    v.description('Information about the portfolio share operation.'),
  ),
  v.metadata({ ref: 'ShareDetails' }),
)

export type ShareDetails = v.InferOutput<typeof ShareDetailsSchema>

export const DescribePortfolioShareStatusOutputSchema = v.pipe(
  v.partial(
    v.object({
      PortfolioShareToken: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the portfolio share operation. For example, <code>share-6v24abcdefghi</code>.',
          ),
        ),
      ]),
      PortfolioId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The portfolio identifier.')),
      ]),
      OrganizationNodeValue: v.intersect([
        OrganizationNodeValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'Organization node identifier. It can be either account id, organizational unit id or organization id.',
          ),
        ),
      ]),
      Status: v.intersect([
        ShareStatusSchema,
        v.pipe(v.any(), v.description('Status of the portfolio share operation.')),
      ]),
      ShareDetails: v.intersect([
        ShareDetailsSchema,
        v.pipe(v.any(), v.description('Information about the portfolio share operation.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribePortfolioShareStatusOutput' }),
)

export type DescribePortfolioShareStatusOutput = v.InferOutput<
  typeof DescribePortfolioShareStatusOutputSchema
>

export const DescribePortfolioShareStatusInputSchema = v.pipe(
  v.object({
    PortfolioShareToken: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the portfolio share operation. This token is returned either by CreatePortfolioShare or by DeletePortfolioShare.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribePortfolioShareStatusInput' }),
)

export type DescribePortfolioShareStatusInput = v.InferOutput<
  typeof DescribePortfolioShareStatusInputSchema
>

export const PageTokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000a\u000d\u0020-\uD7FF\uE000-\uFFFD]*/),
    v.maxCodePoints(2024),
  ),
  v.metadata({ ref: 'PageToken' }),
)

export type PageToken = v.InferOutput<typeof PageTokenSchema>

export const DescribePortfolioShareTypeSchema = v.pipe(
  v.picklist(['ACCOUNT', 'ORGANIZATION', 'ORGANIZATIONAL_UNIT', 'ORGANIZATION_MEMBER_ACCOUNT']),
  v.metadata({ ref: 'DescribePortfolioShareType' }),
)

export type DescribePortfolioShareType = v.InferOutput<typeof DescribePortfolioShareTypeSchema>

export const PortfolioShareDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PrincipalId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The identifier of the recipient entity that received the portfolio share. The recipient entity can be one of the following:</p> <p>1. An external account.</p> <p>2. An organziation member account.</p> <p>3. An organzational unit (OU).</p> <p>4. The organization itself. (This shares with every account in the organization).</p>',
            ),
          ),
        ]),
        Type: v.intersect([
          DescribePortfolioShareTypeSchema,
          v.pipe(v.any(), v.description('The type of the portfolio share.')),
        ]),
        Accepted: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the shared portfolio is imported by the recipient account. If the recipient is in an organization node, the share is automatically imported, and the field is always set to true.',
            ),
          ),
        ]),
        ShareTagOptions: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether TagOptions sharing is enabled or disabled for the portfolio share.',
            ),
          ),
        ]),
        SharePrincipals: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates if <code>Principal</code> sharing is enabled or disabled for the portfolio share. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the portfolio share.'),
  ),
  v.metadata({ ref: 'PortfolioShareDetail' }),
)

export type PortfolioShareDetail = v.InferOutput<typeof PortfolioShareDetailSchema>

export const PortfolioShareDetailsSchema = v.pipe(
  v.array(PortfolioShareDetailSchema),
  v.metadata({ ref: 'PortfolioShareDetails' }),
)

export type PortfolioShareDetails = v.InferOutput<typeof PortfolioShareDetailsSchema>

export const DescribePortfolioSharesOutputSchema = v.pipe(
  v.partial(
    v.object({
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
      PortfolioShareDetails: v.intersect([
        PortfolioShareDetailsSchema,
        v.pipe(v.any(), v.description('Summaries about each of the portfolio shares.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribePortfolioSharesOutput' }),
)

export type DescribePortfolioSharesOutput = v.InferOutput<
  typeof DescribePortfolioSharesOutputSchema
>

export const PageSizeMax100Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'PageSizeMax100' }),
)

export type PageSizeMax100 = v.InferOutput<typeof PageSizeMax100Schema>

export const DescribePortfolioSharesInputSchema = v.pipe(
  v.object({
    PortfolioId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier of the portfolio for which shares will be retrieved.'),
      ),
    ]),
    Type: v.intersect([
      DescribePortfolioShareTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of portfolio share to summarize. This field acts as a filter on the type of portfolio share, which can be one of the following:</p> <p>1. <code>ACCOUNT</code> - Represents an external account to account share.</p> <p>2. <code>ORGANIZATION</code> - Represents a share to an organization. This share is available to every account in the organization.</p> <p>3. <code>ORGANIZATIONAL_UNIT</code> - Represents a share to an organizational unit.</p> <p>4. <code>ORGANIZATION_MEMBER_ACCOUNT</code> - Represents a share to an account in the organization.</p>',
        ),
      ),
    ]),
    PageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    ),
    PageSize: v.optional(
      v.intersect([
        PageSizeMax100Schema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribePortfolioSharesInput' }),
)

export type DescribePortfolioSharesInput = v.InferOutput<typeof DescribePortfolioSharesInputSchema>

export const ProvisioningArtifactCreatedTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ProvisioningArtifactCreatedTime' }),
)

export type ProvisioningArtifactCreatedTime = v.InferOutput<
  typeof ProvisioningArtifactCreatedTimeSchema
>

export const ProvisioningArtifactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The identifier of the provisioning artifact.')),
        ]),
        Name: v.intersect([
          ProvisioningArtifactNameSchema,
          v.pipe(v.any(), v.description('The name of the provisioning artifact.')),
        ]),
        Description: v.intersect([
          ProvisioningArtifactDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the provisioning artifact.')),
        ]),
        CreatedTime: v.intersect([
          ProvisioningArtifactCreatedTimeSchema,
          v.pipe(v.any(), v.description('The UTC time stamp of the creation time.')),
        ]),
        Guidance: v.intersect([
          ProvisioningArtifactGuidanceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information set by the administrator to provide guidance to end users about which provisioning artifacts to use.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about a provisioning artifact. A provisioning artifact is also known as a product version.',
    ),
  ),
  v.metadata({ ref: 'ProvisioningArtifact' }),
)

export type ProvisioningArtifact = v.InferOutput<typeof ProvisioningArtifactSchema>

export const ProvisioningArtifactsSchema = v.pipe(
  v.array(ProvisioningArtifactSchema),
  v.metadata({ ref: 'ProvisioningArtifacts' }),
)

export type ProvisioningArtifacts = v.InferOutput<typeof ProvisioningArtifactsSchema>

export const PortfolioNameSchema = v.pipe(v.string(), v.metadata({ ref: 'PortfolioName' }))

export type PortfolioName = v.InferOutput<typeof PortfolioNameSchema>

export const LaunchPathSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The identifier of the launch path.')),
        ]),
        Name: v.intersect([
          PortfolioNameSchema,
          v.pipe(v.any(), v.description('The name of the launch path.')),
        ]),
      }),
    ),
    v.description('A launch path object.'),
  ),
  v.metadata({ ref: 'LaunchPath' }),
)

export type LaunchPath = v.InferOutput<typeof LaunchPathSchema>

export const LaunchPathsSchema = v.pipe(
  v.array(LaunchPathSchema),
  v.metadata({ ref: 'LaunchPaths' }),
)

export type LaunchPaths = v.InferOutput<typeof LaunchPathsSchema>

export const DescribeProductOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProductViewSummary: v.intersect([
        ProductViewSummarySchema,
        v.pipe(v.any(), v.description('Summary information about the product view.')),
      ]),
      ProvisioningArtifacts: v.intersect([
        ProvisioningArtifactsSchema,
        v.pipe(
          v.any(),
          v.description('Information about the provisioning artifacts for the specified product.'),
        ),
      ]),
      Budgets: v.intersect([
        BudgetsSchema,
        v.pipe(v.any(), v.description('Information about the associated budgets.')),
      ]),
      LaunchPaths: v.intersect([
        LaunchPathsSchema,
        v.pipe(v.any(), v.description('Information about the associated launch paths.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeProductOutput' }),
)

export type DescribeProductOutput = v.InferOutput<typeof DescribeProductOutputSchema>

export const DescribeProductInputSchema = v.pipe(
  v.partial(
    v.object({
      AcceptLanguage: v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
      Id: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
      Name: v.intersect([
        ProductViewNameSchema,
        v.pipe(v.any(), v.description('The product name.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeProductInput' }),
)

export type DescribeProductInput = v.InferOutput<typeof DescribeProductInputSchema>

export const ProvisioningArtifactSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The identifier of the provisioning artifact.')),
        ]),
        Name: v.intersect([
          ProvisioningArtifactNameSchema,
          v.pipe(v.any(), v.description('The name of the provisioning artifact.')),
        ]),
        Description: v.intersect([
          ProvisioningArtifactDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the provisioning artifact.')),
        ]),
        CreatedTime: v.intersect([
          ProvisioningArtifactCreatedTimeSchema,
          v.pipe(v.any(), v.description('The UTC time stamp of the creation time.')),
        ]),
        ProvisioningArtifactMetadata: v.intersect([
          ProvisioningArtifactInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              'The metadata for the provisioning artifact. This is used with Amazon Web Services Marketplace products.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Summary information about a provisioning artifact (also known as a version) for a product.',
    ),
  ),
  v.metadata({ ref: 'ProvisioningArtifactSummary' }),
)

export type ProvisioningArtifactSummary = v.InferOutput<typeof ProvisioningArtifactSummarySchema>

export const ProvisioningArtifactSummariesSchema = v.pipe(
  v.array(ProvisioningArtifactSummarySchema),
  v.metadata({ ref: 'ProvisioningArtifactSummaries' }),
)

export type ProvisioningArtifactSummaries = v.InferOutput<
  typeof ProvisioningArtifactSummariesSchema
>

export const DescribeProductAsAdminOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProductViewDetail: v.intersect([
        ProductViewDetailSchema,
        v.pipe(v.any(), v.description('Information about the product view.')),
      ]),
      ProvisioningArtifactSummaries: v.intersect([
        ProvisioningArtifactSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the provisioning artifacts (also known as versions) for the specified product.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Information about the tags associated with the product.')),
      ]),
      TagOptions: v.intersect([
        TagOptionDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Information about the TagOptions associated with the product.'),
        ),
      ]),
      Budgets: v.intersect([
        BudgetsSchema,
        v.pipe(v.any(), v.description('Information about the associated budgets.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeProductAsAdminOutput' }),
)

export type DescribeProductAsAdminOutput = v.InferOutput<typeof DescribeProductAsAdminOutputSchema>

export const DescribeProductAsAdminInputSchema = v.pipe(
  v.partial(
    v.object({
      AcceptLanguage: v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
      Id: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
      Name: v.intersect([
        ProductViewNameSchema,
        v.pipe(v.any(), v.description('The product name.')),
      ]),
      SourcePortfolioId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier of the shared portfolio that the specified product is associated with.</p> <p>You can provide this parameter to retrieve the shared TagOptions associated with the product. If this parameter is provided and if TagOptions sharing is enabled in the portfolio share, the API returns both local and shared TagOptions associated with the product. Otherwise only local TagOptions will be returned. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeProductAsAdminInput' }),
)

export type DescribeProductAsAdminInput = v.InferOutput<typeof DescribeProductAsAdminInputSchema>

export const DescribeProductViewOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProductViewSummary: v.intersect([
        ProductViewSummarySchema,
        v.pipe(v.any(), v.description('Summary information about the product.')),
      ]),
      ProvisioningArtifacts: v.intersect([
        ProvisioningArtifactsSchema,
        v.pipe(
          v.any(),
          v.description('Information about the provisioning artifacts for the product.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeProductViewOutput' }),
)

export type DescribeProductViewOutput = v.InferOutput<typeof DescribeProductViewOutputSchema>

export const DescribeProductViewInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Id: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product view identifier.'))]),
  }),
  v.metadata({ ref: 'DescribeProductViewInput' }),
)

export type DescribeProductViewInput = v.InferOutput<typeof DescribeProductViewInputSchema>

export const ProvisionedProductNameOrArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /[a-zA-Z0-9][a-zA-Z0-9._-]{0,127}|arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(1224),
  ),
  v.metadata({ ref: 'ProvisionedProductNameOrArn' }),
)

export type ProvisionedProductNameOrArn = v.InferOutput<typeof ProvisionedProductNameOrArnSchema>

export const ProvisionedProductTypeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ProvisionedProductType' }),
)

export type ProvisionedProductType = v.InferOutput<typeof ProvisionedProductTypeSchema>

export const ProvisionedProductIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ProvisionedProductId' }),
)

export type ProvisionedProductId = v.InferOutput<typeof ProvisionedProductIdSchema>

export const ProvisionedProductStatusSchema = v.pipe(
  v.picklist(['AVAILABLE', 'UNDER_CHANGE', 'TAINTED', 'ERROR', 'PLAN_IN_PROGRESS']),
  v.metadata({ ref: 'ProvisionedProductStatus' }),
)

export type ProvisionedProductStatus = v.InferOutput<typeof ProvisionedProductStatusSchema>

export const ProvisionedProductStatusMessageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ProvisionedProductStatusMessage' }),
)

export type ProvisionedProductStatusMessage = v.InferOutput<
  typeof ProvisionedProductStatusMessageSchema
>

export const LastRequestIdSchema = v.pipe(v.string(), v.metadata({ ref: 'LastRequestId' }))

export type LastRequestId = v.InferOutput<typeof LastRequestIdSchema>

export const RoleArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:[a-z0-9-\.]{1,63}:iam::[a-z0-9-\.]{0,63}:role\/.{0,1023}/),
    v.minCodePoints(1),
    v.maxCodePoints(1224),
  ),
  v.metadata({ ref: 'RoleArn' }),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const ProvisionedProductDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          ProvisionedProductNameOrArnSchema,
          v.pipe(v.any(), v.description('The user-friendly name of the provisioned product.')),
        ]),
        Arn: v.intersect([
          ProvisionedProductNameOrArnSchema,
          v.pipe(v.any(), v.description('The ARN of the provisioned product.')),
        ]),
        Type: v.intersect([
          ProvisionedProductTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of provisioned product. The supported values are <code>CFN_STACK</code> and <code>CFN_STACKSET</code>.',
            ),
          ),
        ]),
        Id: v.intersect([
          ProvisionedProductIdSchema,
          v.pipe(v.any(), v.description('The identifier of the provisioned product.')),
        ]),
        Status: v.intersect([
          ProvisionedProductStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The current status of the provisioned product.</p> <ul> <li> <p> <code>AVAILABLE</code> - Stable state, ready to perform any operation. The most recent operation succeeded and completed.</p> </li> <li> <p> <code>UNDER_CHANGE</code> - Transitive state. Operations performed might not have valid results. Wait for an <code>AVAILABLE</code> status before performing operations.</p> </li> <li> <p> <code>TAINTED</code> - Stable state, ready to perform any operation. The stack has completed the requested operation but is not exactly what was requested. For example, a request to update to a new version failed and the stack rolled back to the current version.</p> </li> <li> <p> <code>ERROR</code> - An unexpected error occurred. The provisioned product exists but the stack is not running. For example, CloudFormation received a parameter value that was not valid and could not launch the stack.</p> </li> <li> <p> <code>PLAN_IN_PROGRESS</code> - Transitive state. The plan operations were performed to provision a new product, but resources have not yet been created. After reviewing the list of resources to be created, execute the plan. Wait for an <code>AVAILABLE</code> status before performing operations.</p> </li> </ul>',
            ),
          ),
        ]),
        StatusMessage: v.intersect([
          ProvisionedProductStatusMessageSchema,
          v.pipe(v.any(), v.description('The current status message of the provisioned product.')),
        ]),
        CreatedTime: v.intersect([
          CreatedTimeSchema,
          v.pipe(v.any(), v.description('The UTC time stamp of the creation time.')),
        ]),
        IdempotencyToken: v.intersect([
          IdempotencyTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
            ),
          ),
        ]),
        LastRecordId: v.intersect([
          LastRequestIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The record identifier of the last request performed on this provisioned product.',
            ),
          ),
        ]),
        LastProvisioningRecordId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The record identifier of the last request performed on this provisioned product of the following types:</p> <ul> <li> <p> ProvisionedProduct </p> </li> <li> <p> UpdateProvisionedProduct </p> </li> <li> <p> ExecuteProvisionedProductPlan </p> </li> <li> <p> TerminateProvisionedProduct </p> </li> </ul>',
            ),
          ),
        ]),
        LastSuccessfulProvisioningRecordId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The record identifier of the last successful request performed on this provisioned product of the following types:</p> <ul> <li> <p> ProvisionedProduct </p> </li> <li> <p> UpdateProvisionedProduct </p> </li> <li> <p> ExecuteProvisionedProductPlan </p> </li> <li> <p> TerminateProvisionedProduct </p> </li> </ul>',
            ),
          ),
        ]),
        ProductId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description('The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.'),
          ),
        ]),
        ProvisioningArtifactId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
            ),
          ),
        ]),
        LaunchRoleArn: v.intersect([
          RoleArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the launch role associated with the provisioned product.'),
          ),
        ]),
      }),
    ),
    v.description('Information about a provisioned product.'),
  ),
  v.metadata({ ref: 'ProvisionedProductDetail' }),
)

export type ProvisionedProductDetail = v.InferOutput<typeof ProvisionedProductDetailSchema>

export const CloudWatchDashboardNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'CloudWatchDashboardName' }),
)

export type CloudWatchDashboardName = v.InferOutput<typeof CloudWatchDashboardNameSchema>

export const CloudWatchDashboardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          CloudWatchDashboardNameSchema,
          v.pipe(v.any(), v.description('The name of the CloudWatch dashboard.')),
        ]),
      }),
    ),
    v.description('Information about a CloudWatch dashboard.'),
  ),
  v.metadata({ ref: 'CloudWatchDashboard' }),
)

export type CloudWatchDashboard = v.InferOutput<typeof CloudWatchDashboardSchema>

export const CloudWatchDashboardsSchema = v.pipe(
  v.array(CloudWatchDashboardSchema),
  v.metadata({ ref: 'CloudWatchDashboards' }),
)

export type CloudWatchDashboards = v.InferOutput<typeof CloudWatchDashboardsSchema>

export const DescribeProvisionedProductOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProvisionedProductDetail: v.intersect([
        ProvisionedProductDetailSchema,
        v.pipe(v.any(), v.description('Information about the provisioned product.')),
      ]),
      CloudWatchDashboards: v.intersect([
        CloudWatchDashboardsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Any CloudWatch dashboards that were created when provisioning the product.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeProvisionedProductOutput' }),
)

export type DescribeProvisionedProductOutput = v.InferOutput<
  typeof DescribeProvisionedProductOutputSchema
>

export const DescribeProvisionedProductInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AcceptLanguage: v.intersect([
          AcceptLanguageSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
            ),
          ),
        ]),
        Id: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The provisioned product identifier. You must provide the name or ID, but not both.</p> <p>If you do not provide a name or ID, or you provide both name and ID, an <code>InvalidParametersException</code> will occur.</p>',
            ),
          ),
        ]),
        Name: v.intersect([
          ProvisionedProductNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the provisioned product. You must provide the name or ID, but not both.</p> <p>If you do not provide a name or ID, or you provide both name and ID, an <code>InvalidParametersException</code> will occur.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'DescribeProvisionedProductAPI input structure. AcceptLanguage - [Optional] The language code for localization. Id - [Optional] The provisioned product identifier. Name - [Optional] Another provisioned product identifier. Customers must provide either Id or Name.',
    ),
  ),
  v.metadata({ ref: 'DescribeProvisionedProductInput' }),
)

export type DescribeProvisionedProductInput = v.InferOutput<
  typeof DescribeProvisionedProductInputSchema
>

export const ProvisionedProductPlanStatusSchema = v.pipe(
  v.picklist([
    'CREATE_IN_PROGRESS',
    'CREATE_SUCCESS',
    'CREATE_FAILED',
    'EXECUTE_IN_PROGRESS',
    'EXECUTE_SUCCESS',
    'EXECUTE_FAILED',
  ]),
  v.metadata({ ref: 'ProvisionedProductPlanStatus' }),
)

export type ProvisionedProductPlanStatus = v.InferOutput<typeof ProvisionedProductPlanStatusSchema>

export const UpdatedTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'UpdatedTime' }),
)

export type UpdatedTime = v.InferOutput<typeof UpdatedTimeSchema>

export const StatusMessageSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\u0009\u000a\u000d\u0020-\uD7FF\uE000-\uFFFD]*/)),
  v.metadata({ ref: 'StatusMessage' }),
)

export type StatusMessage = v.InferOutput<typeof StatusMessageSchema>

export const ProvisionedProductPlanDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CreatedTime: v.intersect([
          CreatedTimeSchema,
          v.pipe(v.any(), v.description('The UTC time stamp of the creation time.')),
        ]),
        PathId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>.',
            ),
          ),
        ]),
        ProductId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The product identifier.')),
        ]),
        PlanName: v.intersect([
          ProvisionedProductPlanNameSchema,
          v.pipe(v.any(), v.description('The name of the plan.')),
        ]),
        PlanId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The plan identifier.'))]),
        ProvisionProductId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The product identifier.')),
        ]),
        ProvisionProductName: v.intersect([
          ProvisionedProductNameSchema,
          v.pipe(v.any(), v.description('The user-friendly name of the provisioned product.')),
        ]),
        PlanType: v.intersect([
          ProvisionedProductPlanTypeSchema,
          v.pipe(v.any(), v.description('The plan type.')),
        ]),
        ProvisioningArtifactId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The identifier of the provisioning artifact.')),
        ]),
        Status: v.intersect([
          ProvisionedProductPlanStatusSchema,
          v.pipe(v.any(), v.description('The status.')),
        ]),
        UpdatedTime: v.intersect([
          UpdatedTimeSchema,
          v.pipe(v.any(), v.description('The UTC time stamp when the plan was last updated.')),
        ]),
        NotificationArns: v.intersect([
          NotificationArnsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Passed to CloudFormation. The SNS topic ARNs to which to publish stack-related events.',
            ),
          ),
        ]),
        ProvisioningParameters: v.intersect([
          UpdateProvisioningParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Parameters specified by the administrator that are required for provisioning the product.',
            ),
          ),
        ]),
        Tags: v.intersect([TagsSchema, v.pipe(v.any(), v.description('One or more tags.'))]),
        StatusMessage: v.intersect([
          StatusMessageSchema,
          v.pipe(v.any(), v.description('The status message.')),
        ]),
      }),
    ),
    v.description('Information about a plan.'),
  ),
  v.metadata({ ref: 'ProvisionedProductPlanDetails' }),
)

export type ProvisionedProductPlanDetails = v.InferOutput<
  typeof ProvisionedProductPlanDetailsSchema
>

export const ChangeActionSchema = v.pipe(
  v.picklist(['ADD', 'MODIFY', 'REMOVE']),
  v.metadata({ ref: 'ChangeAction' }),
)

export type ChangeAction = v.InferOutput<typeof ChangeActionSchema>

export const LogicalResourceIdSchema = v.pipe(v.string(), v.metadata({ ref: 'LogicalResourceId' }))

export type LogicalResourceId = v.InferOutput<typeof LogicalResourceIdSchema>

export const PhysicalResourceIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'PhysicalResourceId' }),
)

export type PhysicalResourceId = v.InferOutput<typeof PhysicalResourceIdSchema>

export const PlanResourceTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'PlanResourceType' }),
)

export type PlanResourceType = v.InferOutput<typeof PlanResourceTypeSchema>

export const ReplacementSchema = v.pipe(
  v.picklist(['TRUE', 'FALSE', 'CONDITIONAL']),
  v.metadata({ ref: 'Replacement' }),
)

export type Replacement = v.InferOutput<typeof ReplacementSchema>

export const ResourceAttributeSchema = v.pipe(
  v.picklist([
    'PROPERTIES',
    'METADATA',
    'CREATIONPOLICY',
    'UPDATEPOLICY',
    'DELETIONPOLICY',
    'TAGS',
  ]),
  v.metadata({ ref: 'ResourceAttribute' }),
)

export type ResourceAttribute = v.InferOutput<typeof ResourceAttributeSchema>

export const ScopeSchema = v.pipe(v.array(ResourceAttributeSchema), v.metadata({ ref: 'Scope' }))

export type Scope = v.InferOutput<typeof ScopeSchema>

export const PropertyNameSchema = v.pipe(v.string(), v.metadata({ ref: 'PropertyName' }))

export type PropertyName = v.InferOutput<typeof PropertyNameSchema>

export const RequiresRecreationSchema = v.pipe(
  v.picklist(['NEVER', 'CONDITIONALLY', 'ALWAYS']),
  v.metadata({ ref: 'RequiresRecreation' }),
)

export type RequiresRecreation = v.InferOutput<typeof RequiresRecreationSchema>

export const ResourceTargetDefinitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Attribute: v.intersect([
          ResourceAttributeSchema,
          v.pipe(v.any(), v.description('The attribute to be changed.')),
        ]),
        Name: v.intersect([
          PropertyNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the attribute is <code>Properties</code>, the value is the name of the property. Otherwise, the value is null.',
            ),
          ),
        ]),
        RequiresRecreation: v.intersect([
          RequiresRecreationSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the attribute is <code>Properties</code>, indicates whether a change to this property causes the resource to be re-created.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about a change to a resource attribute.'),
  ),
  v.metadata({ ref: 'ResourceTargetDefinition' }),
)

export type ResourceTargetDefinition = v.InferOutput<typeof ResourceTargetDefinitionSchema>

export const EvaluationTypeSchema = v.pipe(
  v.picklist(['STATIC', 'DYNAMIC']),
  v.metadata({ ref: 'EvaluationType' }),
)

export type EvaluationType = v.InferOutput<typeof EvaluationTypeSchema>

export const CausingEntitySchema = v.pipe(v.string(), v.metadata({ ref: 'CausingEntity' }))

export type CausingEntity = v.InferOutput<typeof CausingEntitySchema>

export const ResourceChangeDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Target: v.intersect([
          ResourceTargetDefinitionSchema,
          v.pipe(
            v.any(),
            v.description('Information about the resource attribute to be modified.'),
          ),
        ]),
        Evaluation: v.intersect([
          EvaluationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'For static evaluations, the value of the resource attribute will change and the new value is known. For dynamic evaluations, the value might change, and any new value will be determined when the plan is updated.',
            ),
          ),
        ]),
        CausingEntity: v.intersect([
          CausingEntitySchema,
          v.pipe(v.any(), v.description('The ID of the entity that caused the change.')),
        ]),
      }),
    ),
    v.description('Information about a change to a resource attribute.'),
  ),
  v.metadata({ ref: 'ResourceChangeDetail' }),
)

export type ResourceChangeDetail = v.InferOutput<typeof ResourceChangeDetailSchema>

export const ResourceChangeDetailsSchema = v.pipe(
  v.array(ResourceChangeDetailSchema),
  v.metadata({ ref: 'ResourceChangeDetails' }),
)

export type ResourceChangeDetails = v.InferOutput<typeof ResourceChangeDetailsSchema>

export const ResourceChangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Action: v.intersect([
          ChangeActionSchema,
          v.pipe(v.any(), v.description('The change action.')),
        ]),
        LogicalResourceId: v.intersect([
          LogicalResourceIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the resource, as defined in the CloudFormation template.'),
          ),
        ]),
        PhysicalResourceId: v.intersect([
          PhysicalResourceIdSchema,
          v.pipe(v.any(), v.description('The ID of the resource, if it was already created.')),
        ]),
        ResourceType: v.intersect([
          PlanResourceTypeSchema,
          v.pipe(v.any(), v.description('The type of resource.')),
        ]),
        Replacement: v.intersect([
          ReplacementSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the change type is <code>Modify</code>, indicates whether the existing resource is deleted and replaced with a new one.',
            ),
          ),
        ]),
        Scope: v.intersect([ScopeSchema, v.pipe(v.any(), v.description('The change scope.'))]),
        Details: v.intersect([
          ResourceChangeDetailsSchema,
          v.pipe(v.any(), v.description('Information about the resource changes.')),
        ]),
      }),
    ),
    v.description('Information about a resource change that will occur when a plan is executed.'),
  ),
  v.metadata({ ref: 'ResourceChange' }),
)

export type ResourceChange = v.InferOutput<typeof ResourceChangeSchema>

export const ResourceChangesSchema = v.pipe(
  v.array(ResourceChangeSchema),
  v.metadata({ ref: 'ResourceChanges' }),
)

export type ResourceChanges = v.InferOutput<typeof ResourceChangesSchema>

export const DescribeProvisionedProductPlanOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProvisionedProductPlanDetails: v.intersect([
        ProvisionedProductPlanDetailsSchema,
        v.pipe(v.any(), v.description('Information about the plan.')),
      ]),
      ResourceChanges: v.intersect([
        ResourceChangesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the resource changes that will occur when the plan is executed.',
          ),
        ),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeProvisionedProductPlanOutput' }),
)

export type DescribeProvisionedProductPlanOutput = v.InferOutput<
  typeof DescribeProvisionedProductPlanOutputSchema
>

export const PageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20)),
  v.metadata({ ref: 'PageSize' }),
)

export type PageSize = v.InferOutput<typeof PageSizeSchema>

export const DescribeProvisionedProductPlanInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PlanId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The plan identifier.'))]),
    PageSize: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
    ),
    PageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeProvisionedProductPlanInput' }),
)

export type DescribeProvisionedProductPlanInput = v.InferOutput<
  typeof DescribeProvisionedProductPlanInputSchema
>

export const DescribeProvisioningArtifactOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProvisioningArtifactDetail: v.intersect([
        ProvisioningArtifactDetailSchema,
        v.pipe(v.any(), v.description('Information about the provisioning artifact.')),
      ]),
      Info: v.intersect([
        ProvisioningArtifactInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of the CloudFormation template in Amazon S3 or GitHub in JSON format.',
          ),
        ),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(v.any(), v.description('The status of the current request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeProvisioningArtifactOutput' }),
)

export type DescribeProvisioningArtifactOutput = v.InferOutput<
  typeof DescribeProvisioningArtifactOutputSchema
>

export const VerboseSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Verbose' }))

export type Verbose = v.InferOutput<typeof VerboseSchema>

export const DescribeProvisioningArtifactInputSchema = v.pipe(
  v.partial(
    v.object({
      AcceptLanguage: v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
      ProvisioningArtifactId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the provisioning artifact.')),
      ]),
      ProductId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
      ProvisioningArtifactName: v.intersect([
        ProvisioningArtifactNameSchema,
        v.pipe(v.any(), v.description('The provisioning artifact name.')),
      ]),
      ProductName: v.intersect([
        ProductViewNameSchema,
        v.pipe(v.any(), v.description('The product name.')),
      ]),
      Verbose: v.intersect([
        VerboseSchema,
        v.pipe(v.any(), v.description('Indicates whether a verbose level of detail is enabled.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeProvisioningArtifactInput' }),
)

export type DescribeProvisioningArtifactInput = v.InferOutput<
  typeof DescribeProvisioningArtifactInputSchema
>

export const DefaultValueSchema = v.pipe(v.string(), v.metadata({ ref: 'DefaultValue' }))

export type DefaultValue = v.InferOutput<typeof DefaultValueSchema>

export const ParameterTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'ParameterType' }))

export type ParameterType = v.InferOutput<typeof ParameterTypeSchema>

export const NoEchoSchema = v.pipe(v.boolean(), v.metadata({ ref: 'NoEcho' }))

export type NoEcho = v.InferOutput<typeof NoEchoSchema>

export const DescriptionSchema = v.pipe(v.string(), v.metadata({ ref: 'Description' }))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const AllowedValuesSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'AllowedValues' }),
)

export type AllowedValues = v.InferOutput<typeof AllowedValuesSchema>

export const ParameterConstraintsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AllowedValues: v.intersect([
          AllowedValuesSchema,
          v.pipe(
            v.any(),
            v.description('The values that the administrator has allowed for the parameter.'),
          ),
        ]),
        AllowedPattern: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A regular expression that represents the patterns that allow for <code>String</code> types. The pattern must match the entire parameter value provided.',
            ),
          ),
        ]),
        ConstraintDescription: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A string that explains a constraint when the constraint is violated. For example, without a constraint description, a parameter that has an allowed pattern of <code>[A-Za-z0-9]+</code> displays the following error message when the user specifies an invalid value:</p> <p> <code>Malformed input-Parameter MyParameter must match pattern [A-Za-z0-9]+</code> </p> <p>By adding a constraint description, such as must only contain letters (uppercase and lowercase) and numbers, you can display the following customized error message:</p> <p> <code>Malformed input-Parameter MyParameter must only contain uppercase and lowercase letters and numbers.</code> </p>',
            ),
          ),
        ]),
        MaxLength: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An integer value that determines the largest number of characters you want to allow for <code>String</code> types. ',
            ),
          ),
        ]),
        MinLength: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An integer value that determines the smallest number of characters you want to allow for <code>String</code> types.',
            ),
          ),
        ]),
        MaxValue: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A numeric value that determines the largest numeric value you want to allow for <code>Number</code> types.',
            ),
          ),
        ]),
        MinValue: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A numeric value that determines the smallest numeric value you want to allow for <code>Number</code> types. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('The constraints that the administrator has put on the parameter.'),
  ),
  v.metadata({ ref: 'ParameterConstraints' }),
)

export type ParameterConstraints = v.InferOutput<typeof ParameterConstraintsSchema>

export const ProvisioningArtifactParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ParameterKey: v.intersect([
          ParameterKeySchema,
          v.pipe(v.any(), v.description('The parameter key.')),
        ]),
        DefaultValue: v.intersect([
          DefaultValueSchema,
          v.pipe(v.any(), v.description('The default value.')),
        ]),
        ParameterType: v.intersect([
          ParameterTypeSchema,
          v.pipe(v.any(), v.description('The parameter type.')),
        ]),
        IsNoEcho: v.intersect([
          NoEchoSchema,
          v.pipe(
            v.any(),
            v.description(
              'If this value is true, the value for this parameter is obfuscated from view when the parameter is retrieved. This parameter is used to hide sensitive information.',
            ),
          ),
        ]),
        Description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the parameter.')),
        ]),
        ParameterConstraints: v.intersect([
          ParameterConstraintsSchema,
          v.pipe(
            v.any(),
            v.description('Constraints that the administrator has put on a parameter.'),
          ),
        ]),
      }),
    ),
    v.description('Information about a parameter used to provision a product.'),
  ),
  v.metadata({ ref: 'ProvisioningArtifactParameter' }),
)

export type ProvisioningArtifactParameter = v.InferOutput<
  typeof ProvisioningArtifactParameterSchema
>

export const ProvisioningArtifactParametersSchema = v.pipe(
  v.array(ProvisioningArtifactParameterSchema),
  v.metadata({ ref: 'ProvisioningArtifactParameters' }),
)

export type ProvisioningArtifactParameters = v.InferOutput<
  typeof ProvisioningArtifactParametersSchema
>

export const ConstraintSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          ConstraintTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of constraint.</p> <ul> <li> <p> <code>LAUNCH</code> </p> </li> <li> <p> <code>NOTIFICATION</code> </p> </li> <li> <p>STACKSET</p> </li> <li> <p> <code>TEMPLATE</code> </p> </li> </ul>',
            ),
          ),
        ]),
        Description: v.intersect([
          ConstraintDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the constraint.')),
        ]),
      }),
    ),
    v.description('Summary information about a constraint.'),
  ),
  v.metadata({ ref: 'ConstraintSummary' }),
)

export type ConstraintSummary = v.InferOutput<typeof ConstraintSummarySchema>

export const ConstraintSummariesSchema = v.pipe(
  v.array(ConstraintSummarySchema),
  v.metadata({ ref: 'ConstraintSummaries' }),
)

export type ConstraintSummaries = v.InferOutput<typeof ConstraintSummariesSchema>

export const InstructionTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'InstructionType' }))

export type InstructionType = v.InferOutput<typeof InstructionTypeSchema>

export const InstructionValueSchema = v.pipe(v.string(), v.metadata({ ref: 'InstructionValue' }))

export type InstructionValue = v.InferOutput<typeof InstructionValueSchema>

export const UsageInstructionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          InstructionTypeSchema,
          v.pipe(v.any(), v.description('The usage instruction type for the value.')),
        ]),
        Value: v.intersect([
          InstructionValueSchema,
          v.pipe(v.any(), v.description('The usage instruction value for this type.')),
        ]),
      }),
    ),
    v.description('Additional information provided by the administrator.'),
  ),
  v.metadata({ ref: 'UsageInstruction' }),
)

export type UsageInstruction = v.InferOutput<typeof UsageInstructionSchema>

export const UsageInstructionsSchema = v.pipe(
  v.array(UsageInstructionSchema),
  v.metadata({ ref: 'UsageInstructions' }),
)

export type UsageInstructions = v.InferOutput<typeof UsageInstructionsSchema>

export const TagOptionValuesSchema = v.pipe(
  v.array(TagOptionValueSchema),
  v.metadata({ ref: 'TagOptionValues' }),
)

export type TagOptionValues = v.InferOutput<typeof TagOptionValuesSchema>

export const TagOptionSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          TagOptionKeySchema,
          v.pipe(v.any(), v.description('The TagOption key.')),
        ]),
        Values: v.intersect([
          TagOptionValuesSchema,
          v.pipe(v.any(), v.description('The TagOption value.')),
        ]),
      }),
    ),
    v.description('Summary information about a TagOption.'),
  ),
  v.metadata({ ref: 'TagOptionSummary' }),
)

export type TagOptionSummary = v.InferOutput<typeof TagOptionSummarySchema>

export const TagOptionSummariesSchema = v.pipe(
  v.array(TagOptionSummarySchema),
  v.metadata({ ref: 'TagOptionSummaries' }),
)

export type TagOptionSummaries = v.InferOutput<typeof TagOptionSummariesSchema>

export const StackSetAccountsSchema = v.pipe(
  v.array(AccountIdSchema),
  v.metadata({ ref: 'StackSetAccounts' }),
)

export type StackSetAccounts = v.InferOutput<typeof StackSetAccountsSchema>

export const RegionSchema = v.pipe(v.string(), v.metadata({ ref: 'Region' }))

export type Region = v.InferOutput<typeof RegionSchema>

export const StackSetRegionsSchema = v.pipe(
  v.array(RegionSchema),
  v.metadata({ ref: 'StackSetRegions' }),
)

export type StackSetRegions = v.InferOutput<typeof StackSetRegionsSchema>

export const ProvisioningArtifactPreferencesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StackSetAccounts: v.intersect([
          StackSetAccountsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more Amazon Web Services accounts where stack instances are deployed from the stack set. These accounts can be scoped in <code>ProvisioningPreferences$StackSetAccounts</code> and <code>UpdateProvisioningPreferences$StackSetAccounts</code>.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p>',
            ),
          ),
        ]),
        StackSetRegions: v.intersect([
          StackSetRegionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more Amazon Web Services Regions where stack instances are deployed from the stack set. These Regions can be scoped in <code>ProvisioningPreferences$StackSetRegions</code> and <code>UpdateProvisioningPreferences$StackSetRegions</code>.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The user-defined preferences that will be applied during product provisioning, unless overridden by <code>ProvisioningPreferences</code> or <code>UpdateProvisioningPreferences</code>.</p> <p>For more information on maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a> in the <i>CloudFormation User Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'ProvisioningArtifactPreferences' }),
)

export type ProvisioningArtifactPreferences = v.InferOutput<
  typeof ProvisioningArtifactPreferencesSchema
>

export const ProvisioningArtifactOutputKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9]*/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'ProvisioningArtifactOutputKey' }),
)

export type ProvisioningArtifactOutputKey = v.InferOutput<
  typeof ProvisioningArtifactOutputKeySchema
>

export const OutputDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1024)),
  v.metadata({ ref: 'OutputDescription' }),
)

export type OutputDescription = v.InferOutput<typeof OutputDescriptionSchema>

export const ProvisioningArtifactOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          ProvisioningArtifactOutputKeySchema,
          v.pipe(v.any(), v.description('The provisioning artifact output key.')),
        ]),
        Description: v.intersect([
          OutputDescriptionSchema,
          v.pipe(v.any(), v.description('Description of the provisioning artifact output key.')),
        ]),
      }),
    ),
    v.description('Provisioning artifact output.'),
  ),
  v.metadata({ ref: 'ProvisioningArtifactOutput' }),
)

export type ProvisioningArtifactOutput = v.InferOutput<typeof ProvisioningArtifactOutputSchema>

export const ProvisioningArtifactOutputsSchema = v.pipe(
  v.pipe(v.array(ProvisioningArtifactOutputSchema), v.maxLength(60)),
  v.metadata({ ref: 'ProvisioningArtifactOutputs' }),
)

export type ProvisioningArtifactOutputs = v.InferOutput<typeof ProvisioningArtifactOutputsSchema>

export const DescribeProvisioningParametersOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProvisioningArtifactParameters: v.intersect([
        ProvisioningArtifactParametersSchema,
        v.pipe(
          v.any(),
          v.description('Information about the parameters used to provision the product.'),
        ),
      ]),
      ConstraintSummaries: v.intersect([
        ConstraintSummariesSchema,
        v.pipe(
          v.any(),
          v.description('Information about the constraints used to provision the product.'),
        ),
      ]),
      UsageInstructions: v.intersect([
        UsageInstructionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Any additional metadata specifically related to the provisioning of the product. For example, see the <code>Version</code> field of the CloudFormation template.',
          ),
        ),
      ]),
      TagOptions: v.intersect([
        TagOptionSummariesSchema,
        v.pipe(
          v.any(),
          v.description('Information about the TagOptions associated with the resource.'),
        ),
      ]),
      ProvisioningArtifactPreferences: v.intersect([
        ProvisioningArtifactPreferencesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about preferences, such as Regions and accounts, for the provisioning artifact.',
          ),
        ),
      ]),
      ProvisioningArtifactOutputs: v.intersect([
        ProvisioningArtifactOutputsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output of the provisioning artifact.This property is deprecated and returns the Id and Description of the Provisioning Artifact. Use ProvisioningArtifactOutputKeys instead to get the Keys and Descriptions of the outputs.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      ProvisioningArtifactOutputKeys: v.intersect([
        ProvisioningArtifactOutputsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the keys and descriptions of the outputs. These outputs can be referenced from a provisioned product launched from this provisioning artifact.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeProvisioningParametersOutput' }),
)

export type DescribeProvisioningParametersOutput = v.InferOutput<
  typeof DescribeProvisioningParametersOutputSchema
>

export const DescribeProvisioningParametersInputSchema = v.pipe(
  v.partial(
    v.object({
      AcceptLanguage: v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
      ProductId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The product identifier. You must provide the product name or ID, but not both.',
          ),
        ),
      ]),
      ProductName: v.intersect([
        ProductViewNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the product. You must provide the name or ID, but not both.'),
        ),
      ]),
      ProvisioningArtifactId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the provisioning artifact. You must provide the name or ID, but not both.',
          ),
        ),
      ]),
      ProvisioningArtifactName: v.intersect([
        ProvisioningArtifactNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the provisioning artifact. You must provide the name or ID, but not both.',
          ),
        ),
      ]),
      PathId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>. You must provide the name or ID, but not both.',
          ),
        ),
      ]),
      PathName: v.intersect([
        PortfolioDisplayNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the path. You must provide the name or ID, but not both.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeProvisioningParametersInput' }),
)

export type DescribeProvisioningParametersInput = v.InferOutput<
  typeof DescribeProvisioningParametersInputSchema
>

export const RecordStatusSchema = v.pipe(
  v.picklist(['CREATED', 'IN_PROGRESS', 'IN_PROGRESS_IN_ERROR', 'SUCCEEDED', 'FAILED']),
  v.metadata({ ref: 'RecordStatus' }),
)

export type RecordStatus = v.InferOutput<typeof RecordStatusSchema>

export const RecordTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'RecordType' }))

export type RecordType = v.InferOutput<typeof RecordTypeSchema>

export const ErrorCodeSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorCode' }))

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorDescriptionSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorDescription' }))

export type ErrorDescription = v.InferOutput<typeof ErrorDescriptionSchema>

export const RecordErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Code: v.intersect([
          ErrorCodeSchema,
          v.pipe(v.any(), v.description('The numeric value of the error.')),
        ]),
        Description: v.intersect([
          ErrorDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the error.')),
        ]),
      }),
    ),
    v.description('The error code and description resulting from an operation.'),
  ),
  v.metadata({ ref: 'RecordError' }),
)

export type RecordError = v.InferOutput<typeof RecordErrorSchema>

export const RecordErrorsSchema = v.pipe(
  v.array(RecordErrorSchema),
  v.metadata({ ref: 'RecordErrors' }),
)

export type RecordErrors = v.InferOutput<typeof RecordErrorsSchema>

export const RecordTagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'RecordTagKey' }),
)

export type RecordTagKey = v.InferOutput<typeof RecordTagKeySchema>

export const RecordTagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'RecordTagValue' }),
)

export type RecordTagValue = v.InferOutput<typeof RecordTagValueSchema>

export const RecordTagSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          RecordTagKeySchema,
          v.pipe(v.any(), v.description('The key for this tag.')),
        ]),
        Value: v.intersect([
          RecordTagValueSchema,
          v.pipe(v.any(), v.description('The value for this tag.')),
        ]),
      }),
    ),
    v.description('Information about a tag, which is a key-value pair.'),
  ),
  v.metadata({ ref: 'RecordTag' }),
)

export type RecordTag = v.InferOutput<typeof RecordTagSchema>

export const RecordTagsSchema = v.pipe(
  v.pipe(v.array(RecordTagSchema), v.maxLength(50)),
  v.metadata({ ref: 'RecordTags' }),
)

export type RecordTags = v.InferOutput<typeof RecordTagsSchema>

export const RecordDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RecordId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The identifier of the record.')),
        ]),
        ProvisionedProductName: v.intersect([
          ProvisionedProductNameSchema,
          v.pipe(v.any(), v.description('The user-friendly name of the provisioned product.')),
        ]),
        Status: v.intersect([
          RecordStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the provisioned product.</p> <ul> <li> <p> <code>CREATED</code> - The request was created but the operation has not started.</p> </li> <li> <p> <code>IN_PROGRESS</code> - The requested operation is in progress.</p> </li> <li> <p> <code>IN_PROGRESS_IN_ERROR</code> - The provisioned product is under change but the requested operation failed and some remediation is occurring. For example, a rollback.</p> </li> <li> <p> <code>SUCCEEDED</code> - The requested operation has successfully completed.</p> </li> <li> <p> <code>FAILED</code> - The requested operation has unsuccessfully completed. Investigate using the error messages returned.</p> </li> </ul>',
            ),
          ),
        ]),
        CreatedTime: v.intersect([
          CreatedTimeSchema,
          v.pipe(v.any(), v.description('The UTC time stamp of the creation time.')),
        ]),
        UpdatedTime: v.intersect([
          UpdatedTimeSchema,
          v.pipe(v.any(), v.description('The time when the record was last updated.')),
        ]),
        ProvisionedProductType: v.intersect([
          ProvisionedProductTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of provisioned product. The supported values are <code>CFN_STACK</code> and <code>CFN_STACKSET</code>.',
            ),
          ),
        ]),
        RecordType: v.intersect([
          RecordTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The record type.</p> <ul> <li> <p> <code>PROVISION_PRODUCT</code> </p> </li> <li> <p> <code>UPDATE_PROVISIONED_PRODUCT</code> </p> </li> <li> <p> <code>TERMINATE_PROVISIONED_PRODUCT</code> </p> </li> </ul>',
            ),
          ),
        ]),
        ProvisionedProductId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The identifier of the provisioned product.')),
        ]),
        ProductId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The product identifier.')),
        ]),
        ProvisioningArtifactId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The identifier of the provisioning artifact.')),
        ]),
        PathId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The path identifier.'))]),
        RecordErrors: v.intersect([
          RecordErrorsSchema,
          v.pipe(v.any(), v.description('The errors that occurred.')),
        ]),
        RecordTags: v.intersect([
          RecordTagsSchema,
          v.pipe(v.any(), v.description('One or more tags.')),
        ]),
        LaunchRoleArn: v.intersect([
          RoleArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the launch role associated with the provisioned product.'),
          ),
        ]),
      }),
    ),
    v.description('Information about a request operation.'),
  ),
  v.metadata({ ref: 'RecordDetail' }),
)

export type RecordDetail = v.InferOutput<typeof RecordDetailSchema>

export const OutputKeySchema = v.pipe(v.string(), v.metadata({ ref: 'OutputKey' }))

export type OutputKey = v.InferOutput<typeof OutputKeySchema>

export const OutputValueSchema = v.pipe(v.string(), v.metadata({ ref: 'OutputValue' }))

export type OutputValue = v.InferOutput<typeof OutputValueSchema>

export const RecordOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OutputKey: v.intersect([
          OutputKeySchema,
          v.pipe(v.any(), v.description('The output key.')),
        ]),
        OutputValue: v.intersect([
          OutputValueSchema,
          v.pipe(v.any(), v.description('The output value.')),
        ]),
        Description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the output.')),
        ]),
      }),
    ),
    v.description(
      'The output for the product created as the result of a request. For example, the output for a CloudFormation-backed product that creates an S3 bucket would include the S3 bucket URL.',
    ),
  ),
  v.metadata({ ref: 'RecordOutput' }),
)

export type RecordOutput = v.InferOutput<typeof RecordOutputSchema>

export const RecordOutputsSchema = v.pipe(
  v.array(RecordOutputSchema),
  v.metadata({ ref: 'RecordOutputs' }),
)

export type RecordOutputs = v.InferOutput<typeof RecordOutputsSchema>

export const DescribeRecordOutputSchema = v.pipe(
  v.partial(
    v.object({
      RecordDetail: v.intersect([
        RecordDetailSchema,
        v.pipe(v.any(), v.description('Information about the product.')),
      ]),
      RecordOutputs: v.intersect([
        RecordOutputsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the product created as the result of a request. For example, the output for a CloudFormation-backed product that creates an S3 bucket would include the S3 bucket URL.',
          ),
        ),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRecordOutput' }),
)

export type DescribeRecordOutput = v.InferOutput<typeof DescribeRecordOutputSchema>

export const DescribeRecordInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Id: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The record identifier of the provisioned product. This identifier is returned by the request operation.',
        ),
      ),
    ]),
    PageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    ),
    PageSize: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeRecordInput' }),
)

export type DescribeRecordInput = v.InferOutput<typeof DescribeRecordInputSchema>

export const DescribeServiceActionOutputSchema = v.pipe(
  v.partial(
    v.object({
      ServiceActionDetail: v.intersect([
        ServiceActionDetailSchema,
        v.pipe(v.any(), v.description('Detailed information about the self-service action.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeServiceActionOutput' }),
)

export type DescribeServiceActionOutput = v.InferOutput<typeof DescribeServiceActionOutputSchema>

export const DescribeServiceActionInputSchema = v.pipe(
  v.object({
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The self-service action identifier.')),
    ]),
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeServiceActionInput' }),
)

export type DescribeServiceActionInput = v.InferOutput<typeof DescribeServiceActionInputSchema>

export const ExecutionParameterKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'ExecutionParameterKey' }),
)

export type ExecutionParameterKey = v.InferOutput<typeof ExecutionParameterKeySchema>

export const ExecutionParameterTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ExecutionParameterType' }),
)

export type ExecutionParameterType = v.InferOutput<typeof ExecutionParameterTypeSchema>

export const ExecutionParameterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
  v.metadata({ ref: 'ExecutionParameterValue' }),
)

export type ExecutionParameterValue = v.InferOutput<typeof ExecutionParameterValueSchema>

export const ExecutionParameterValueListSchema = v.pipe(
  v.pipe(v.array(ExecutionParameterValueSchema), v.minLength(0), v.maxLength(25)),
  v.metadata({ ref: 'ExecutionParameterValueList' }),
)

export type ExecutionParameterValueList = v.InferOutput<typeof ExecutionParameterValueListSchema>

export const ExecutionParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          ExecutionParameterKeySchema,
          v.pipe(v.any(), v.description('The name of the execution parameter.')),
        ]),
        Type: v.intersect([
          ExecutionParameterTypeSchema,
          v.pipe(v.any(), v.description('The execution parameter type.')),
        ]),
        DefaultValues: v.intersect([
          ExecutionParameterValueListSchema,
          v.pipe(v.any(), v.description('The default values for the execution parameter.')),
        ]),
      }),
    ),
    v.description(
      'Details of an execution parameter value that is passed to a self-service action when executed on a provisioned product.',
    ),
  ),
  v.metadata({ ref: 'ExecutionParameter' }),
)

export type ExecutionParameter = v.InferOutput<typeof ExecutionParameterSchema>

export const ExecutionParametersSchema = v.pipe(
  v.array(ExecutionParameterSchema),
  v.metadata({ ref: 'ExecutionParameters' }),
)

export type ExecutionParameters = v.InferOutput<typeof ExecutionParametersSchema>

export const DescribeServiceActionExecutionParametersOutputSchema = v.pipe(
  v.partial(
    v.object({
      ServiceActionParameters: v.intersect([
        ExecutionParametersSchema,
        v.pipe(v.any(), v.description('The parameters of the self-service action.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeServiceActionExecutionParametersOutput' }),
)

export type DescribeServiceActionExecutionParametersOutput = v.InferOutput<
  typeof DescribeServiceActionExecutionParametersOutputSchema
>

export const DescribeServiceActionExecutionParametersInputSchema = v.pipe(
  v.object({
    ProvisionedProductId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The identifier of the provisioned product.')),
    ]),
    ServiceActionId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The self-service action identifier.')),
    ]),
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeServiceActionExecutionParametersInput' }),
)

export type DescribeServiceActionExecutionParametersInput = v.InferOutput<
  typeof DescribeServiceActionExecutionParametersInputSchema
>

export const DescribeTagOptionOutputSchema = v.pipe(
  v.partial(
    v.object({
      TagOptionDetail: v.intersect([
        TagOptionDetailSchema,
        v.pipe(v.any(), v.description('Information about the TagOption.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeTagOptionOutput' }),
)

export type DescribeTagOptionOutput = v.InferOutput<typeof DescribeTagOptionOutputSchema>

export const DescribeTagOptionInputSchema = v.pipe(
  v.object({
    Id: v.intersect([
      TagOptionIdSchema,
      v.pipe(v.any(), v.description('The TagOption identifier.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeTagOptionInput' }),
)

export type DescribeTagOptionInput = v.InferOutput<typeof DescribeTagOptionInputSchema>

export const DisableAWSOrganizationsAccessOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisableAWSOrganizationsAccessOutput' }),
)

export type DisableAWSOrganizationsAccessOutput = v.InferOutput<
  typeof DisableAWSOrganizationsAccessOutputSchema
>

export const DisableAWSOrganizationsAccessInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisableAWSOrganizationsAccessInput' }),
)

export type DisableAWSOrganizationsAccessInput = v.InferOutput<
  typeof DisableAWSOrganizationsAccessInputSchema
>

export const DisassociateBudgetFromResourceOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateBudgetFromResourceOutput' }),
)

export type DisassociateBudgetFromResourceOutput = v.InferOutput<
  typeof DisassociateBudgetFromResourceOutputSchema
>

export const DisassociateBudgetFromResourceInputSchema = v.pipe(
  v.object({
    BudgetName: v.intersect([
      BudgetNameSchema,
      v.pipe(v.any(), v.description('The name of the budget you want to disassociate.')),
    ]),
    ResourceId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource identifier you want to disassociate from. Either a portfolio-id or a product-id.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DisassociateBudgetFromResourceInput' }),
)

export type DisassociateBudgetFromResourceInput = v.InferOutput<
  typeof DisassociateBudgetFromResourceInputSchema
>

export const DisassociatePrincipalFromPortfolioOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociatePrincipalFromPortfolioOutput' }),
)

export type DisassociatePrincipalFromPortfolioOutput = v.InferOutput<
  typeof DisassociatePrincipalFromPortfolioOutputSchema
>

export const DisassociatePrincipalFromPortfolioInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PortfolioId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The portfolio identifier.')),
    ]),
    PrincipalARN: v.intersect([
      PrincipalARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the principal (user, role, or group). This field allows an ARN with no <code>accountID</code> if <code>PrincipalType</code> is <code>IAM_PATTERN</code>.',
        ),
      ),
    ]),
    PrincipalType: v.optional(
      v.intersect([
        PrincipalTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The supported value is <code>IAM</code> if you use a fully defined ARN, or <code>IAM_PATTERN</code> if you use no <code>accountID</code>. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DisassociatePrincipalFromPortfolioInput' }),
)

export type DisassociatePrincipalFromPortfolioInput = v.InferOutput<
  typeof DisassociatePrincipalFromPortfolioInputSchema
>

export const DisassociateProductFromPortfolioOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateProductFromPortfolioOutput' }),
)

export type DisassociateProductFromPortfolioOutput = v.InferOutput<
  typeof DisassociateProductFromPortfolioOutputSchema
>

export const DisassociateProductFromPortfolioInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ProductId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
    PortfolioId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The portfolio identifier.')),
    ]),
  }),
  v.metadata({ ref: 'DisassociateProductFromPortfolioInput' }),
)

export type DisassociateProductFromPortfolioInput = v.InferOutput<
  typeof DisassociateProductFromPortfolioInputSchema
>

export const DisassociateServiceActionFromProvisioningArtifactOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateServiceActionFromProvisioningArtifactOutput' }),
)

export type DisassociateServiceActionFromProvisioningArtifactOutput = v.InferOutput<
  typeof DisassociateServiceActionFromProvisioningArtifactOutputSchema
>

export const DisassociateServiceActionFromProvisioningArtifactInputSchema = v.pipe(
  v.object({
    ProductId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.'),
      ),
    ]),
    ProvisioningArtifactId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
        ),
      ),
    ]),
    ServiceActionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
        ),
      ),
    ]),
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DisassociateServiceActionFromProvisioningArtifactInput' }),
)

export type DisassociateServiceActionFromProvisioningArtifactInput = v.InferOutput<
  typeof DisassociateServiceActionFromProvisioningArtifactInputSchema
>

export const DisassociateTagOptionFromResourceOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateTagOptionFromResourceOutput' }),
)

export type DisassociateTagOptionFromResourceOutput = v.InferOutput<
  typeof DisassociateTagOptionFromResourceOutputSchema
>

export const DisassociateTagOptionFromResourceInputSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The resource identifier.')),
    ]),
    TagOptionId: v.intersect([
      TagOptionIdSchema,
      v.pipe(v.any(), v.description('The TagOption identifier.')),
    ]),
  }),
  v.metadata({ ref: 'DisassociateTagOptionFromResourceInput' }),
)

export type DisassociateTagOptionFromResourceInput = v.InferOutput<
  typeof DisassociateTagOptionFromResourceInputSchema
>

export const EnableAWSOrganizationsAccessOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'EnableAWSOrganizationsAccessOutput' }),
)

export type EnableAWSOrganizationsAccessOutput = v.InferOutput<
  typeof EnableAWSOrganizationsAccessOutputSchema
>

export const EnableAWSOrganizationsAccessInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'EnableAWSOrganizationsAccessInput' }),
)

export type EnableAWSOrganizationsAccessInput = v.InferOutput<
  typeof EnableAWSOrganizationsAccessInputSchema
>

export const ExecuteProvisionedProductPlanOutputSchema = v.pipe(
  v.partial(
    v.object({
      RecordDetail: v.intersect([
        RecordDetailSchema,
        v.pipe(v.any(), v.description('Information about the result of provisioning the product.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ExecuteProvisionedProductPlanOutput' }),
)

export type ExecuteProvisionedProductPlanOutput = v.InferOutput<
  typeof ExecuteProvisionedProductPlanOutputSchema
>

export const ExecuteProvisionedProductPlanInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PlanId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The plan identifier.'))]),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ExecuteProvisionedProductPlanInput' }),
)

export type ExecuteProvisionedProductPlanInput = v.InferOutput<
  typeof ExecuteProvisionedProductPlanInputSchema
>

export const ExecuteProvisionedProductServiceActionOutputSchema = v.pipe(
  v.partial(
    v.object({
      RecordDetail: v.intersect([
        RecordDetailSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object containing detailed information about the result of provisioning the product.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ExecuteProvisionedProductServiceActionOutput' }),
)

export type ExecuteProvisionedProductServiceActionOutput = v.InferOutput<
  typeof ExecuteProvisionedProductServiceActionOutputSchema
>

export const ExecutionParameterMapSchema = v.pipe(
  v.record(v.string(), ExecutionParameterValueListSchema),
  v.metadata({ ref: 'ExecutionParameterMap' }),
)

export type ExecutionParameterMap = v.InferOutput<typeof ExecutionParameterMapSchema>

export const ExecuteProvisionedProductServiceActionInputSchema = v.pipe(
  v.object({
    ProvisionedProductId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The identifier of the provisioned product.')),
    ]),
    ServiceActionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
        ),
      ),
    ]),
    ExecuteToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description('An idempotency token that uniquely identifies the execute request.'),
      ),
    ]),
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Parameters: v.optional(
      v.intersect([
        ExecutionParameterMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of all self-service action parameters and their values. If a provided parameter is of a special type, such as <code>TARGET</code>, the provided value will override the default value generated by Service Catalog. If the parameters field is not provided, no additional parameters are passed and default values will be used for any special parameters such as <code>TARGET</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ExecuteProvisionedProductServiceActionInput' }),
)

export type ExecuteProvisionedProductServiceActionInput = v.InferOutput<
  typeof ExecuteProvisionedProductServiceActionInputSchema
>

export const AccessStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'UNDER_CHANGE', 'DISABLED']),
  v.metadata({ ref: 'AccessStatus' }),
)

export type AccessStatus = v.InferOutput<typeof AccessStatusSchema>

export const GetAWSOrganizationsAccessStatusOutputSchema = v.pipe(
  v.partial(
    v.object({
      AccessStatus: v.intersect([
        AccessStatusSchema,
        v.pipe(v.any(), v.description('The status of the portfolio share feature.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAWSOrganizationsAccessStatusOutput' }),
)

export type GetAWSOrganizationsAccessStatusOutput = v.InferOutput<
  typeof GetAWSOrganizationsAccessStatusOutputSchema
>

export const GetAWSOrganizationsAccessStatusInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetAWSOrganizationsAccessStatusInput' }),
)

export type GetAWSOrganizationsAccessStatusInput = v.InferOutput<
  typeof GetAWSOrganizationsAccessStatusInputSchema
>

export const GetProvisionedProductOutputsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Outputs: v.intersect([
        RecordOutputsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the product created as the result of a request. For example, the output for a CloudFormation-backed product that creates an S3 bucket would include the S3 bucket URL. ',
          ),
        ),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetProvisionedProductOutputsOutput' }),
)

export type GetProvisionedProductOutputsOutput = v.InferOutput<
  typeof GetProvisionedProductOutputsOutputSchema
>

export const OutputKeysSchema = v.pipe(
  v.pipe(v.array(OutputKeySchema), v.maxLength(60)),
  v.metadata({ ref: 'OutputKeys' }),
)

export type OutputKeys = v.InferOutput<typeof OutputKeysSchema>

export const GetProvisionedProductOutputsInputSchema = v.pipe(
  v.partial(
    v.object({
      AcceptLanguage: v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
      ProvisionedProductId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the provisioned product that you want the outputs from.',
          ),
        ),
      ]),
      ProvisionedProductName: v.intersect([
        ProvisionedProductNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the provisioned product that you want the outputs from.'),
        ),
      ]),
      OutputKeys: v.intersect([
        OutputKeysSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of keys that the API should return with their values. If none are provided, the API will return all outputs of the provisioned product.',
          ),
        ),
      ]),
      PageSize: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
      PageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetProvisionedProductOutputsInput' }),
)

export type GetProvisionedProductOutputsInput = v.InferOutput<
  typeof GetProvisionedProductOutputsInputSchema
>

export const ImportAsProvisionedProductOutputSchema = v.pipe(
  v.partial(v.object({ RecordDetail: RecordDetailSchema })),
  v.metadata({ ref: 'ImportAsProvisionedProductOutput' }),
)

export type ImportAsProvisionedProductOutput = v.InferOutput<
  typeof ImportAsProvisionedProductOutputSchema
>

export const PhysicalIdSchema = v.pipe(v.string(), v.metadata({ ref: 'PhysicalId' }))

export type PhysicalId = v.InferOutput<typeof PhysicalIdSchema>

export const ImportAsProvisionedProductInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ProductId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
    ProvisioningArtifactId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The identifier of the provisioning artifact.')),
    ]),
    ProvisionedProductName: v.intersect([
      ProvisionedProductNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user-friendly name of the provisioned product. The value must be unique for the Amazon Web Services account. The name cannot be updated after the product is provisioned. ',
        ),
      ),
    ]),
    PhysicalId: v.intersect([
      PhysicalIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of the resource to be imported. It only currently supports CloudFormation stack IDs.',
        ),
      ),
    ]),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ImportAsProvisionedProductInput' }),
)

export type ImportAsProvisionedProductInput = v.InferOutput<
  typeof ImportAsProvisionedProductInputSchema
>

export const PortfolioDetailsSchema = v.pipe(
  v.array(PortfolioDetailSchema),
  v.metadata({ ref: 'PortfolioDetails' }),
)

export type PortfolioDetails = v.InferOutput<typeof PortfolioDetailsSchema>

export const ListAcceptedPortfolioSharesOutputSchema = v.pipe(
  v.partial(
    v.object({
      PortfolioDetails: v.intersect([
        PortfolioDetailsSchema,
        v.pipe(v.any(), v.description('Information about the portfolios.')),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAcceptedPortfolioSharesOutput' }),
)

export type ListAcceptedPortfolioSharesOutput = v.InferOutput<
  typeof ListAcceptedPortfolioSharesOutputSchema
>

export const ListAcceptedPortfolioSharesInputSchema = v.pipe(
  v.partial(
    v.object({
      AcceptLanguage: v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
      PageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
      PageSize: v.intersect([
        PageSizeMax100Schema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
      PortfolioShareType: v.intersect([
        PortfolioShareTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of shared portfolios to list. The default is to list imported portfolios.</p> <ul> <li> <p> <code>AWS_ORGANIZATIONS</code> - List portfolios accepted and shared via organizational sharing by the management account or delegated administrator of your organization.</p> </li> <li> <p> <code>AWS_SERVICECATALOG</code> - Deprecated type.</p> </li> <li> <p> <code>IMPORTED</code> - List imported portfolios that have been accepted and shared through account-to-account sharing.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAcceptedPortfolioSharesInput' }),
)

export type ListAcceptedPortfolioSharesInput = v.InferOutput<
  typeof ListAcceptedPortfolioSharesInputSchema
>

export const ListBudgetsForResourceOutputSchema = v.pipe(
  v.partial(
    v.object({
      Budgets: v.intersect([
        BudgetsSchema,
        v.pipe(v.any(), v.description('Information about the associated budgets.')),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBudgetsForResourceOutput' }),
)

export type ListBudgetsForResourceOutput = v.InferOutput<typeof ListBudgetsForResourceOutputSchema>

export const ListBudgetsForResourceInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ResourceId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The resource identifier.'))]),
    PageSize: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
    ),
    PageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListBudgetsForResourceInput' }),
)

export type ListBudgetsForResourceInput = v.InferOutput<typeof ListBudgetsForResourceInputSchema>

export const ConstraintDetailsSchema = v.pipe(
  v.array(ConstraintDetailSchema),
  v.metadata({ ref: 'ConstraintDetails' }),
)

export type ConstraintDetails = v.InferOutput<typeof ConstraintDetailsSchema>

export const ListConstraintsForPortfolioOutputSchema = v.pipe(
  v.partial(
    v.object({
      ConstraintDetails: v.intersect([
        ConstraintDetailsSchema,
        v.pipe(v.any(), v.description('Information about the constraints.')),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListConstraintsForPortfolioOutput' }),
)

export type ListConstraintsForPortfolioOutput = v.InferOutput<
  typeof ListConstraintsForPortfolioOutputSchema
>

export const ListConstraintsForPortfolioInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PortfolioId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The portfolio identifier.')),
    ]),
    ProductId: v.optional(
      v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
    ),
    PageSize: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
    ),
    PageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListConstraintsForPortfolioInput' }),
)

export type ListConstraintsForPortfolioInput = v.InferOutput<
  typeof ListConstraintsForPortfolioInputSchema
>

export const LaunchPathSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The identifier of the product path.')),
        ]),
        ConstraintSummaries: v.intersect([
          ConstraintSummariesSchema,
          v.pipe(v.any(), v.description('The constraints on the portfolio-product relationship.')),
        ]),
        Tags: v.intersect([
          TagsSchema,
          v.pipe(v.any(), v.description('The tags associated with this product path.')),
        ]),
        Name: v.intersect([
          PortfolioNameSchema,
          v.pipe(v.any(), v.description('The name of the portfolio that contains the product. ')),
        ]),
      }),
    ),
    v.description('Summary information about a product path for a user.'),
  ),
  v.metadata({ ref: 'LaunchPathSummary' }),
)

export type LaunchPathSummary = v.InferOutput<typeof LaunchPathSummarySchema>

export const LaunchPathSummariesSchema = v.pipe(
  v.array(LaunchPathSummarySchema),
  v.metadata({ ref: 'LaunchPathSummaries' }),
)

export type LaunchPathSummaries = v.InferOutput<typeof LaunchPathSummariesSchema>

export const ListLaunchPathsOutputSchema = v.pipe(
  v.partial(
    v.object({
      LaunchPathSummaries: v.intersect([
        LaunchPathSummariesSchema,
        v.pipe(v.any(), v.description('Information about the launch path.')),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListLaunchPathsOutput' }),
)

export type ListLaunchPathsOutput = v.InferOutput<typeof ListLaunchPathsOutputSchema>

export const ListLaunchPathsInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ProductId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
    PageSize: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
    ),
    PageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListLaunchPathsInput' }),
)

export type ListLaunchPathsInput = v.InferOutput<typeof ListLaunchPathsInputSchema>

export const OrganizationNodesSchema = v.pipe(
  v.array(OrganizationNodeSchema),
  v.metadata({ ref: 'OrganizationNodes' }),
)

export type OrganizationNodes = v.InferOutput<typeof OrganizationNodesSchema>

export const ListOrganizationPortfolioAccessOutputSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationNodes: v.intersect([
        OrganizationNodesSchema,
        v.pipe(v.any(), v.description('Displays information about the organization nodes.')),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListOrganizationPortfolioAccessOutput' }),
)

export type ListOrganizationPortfolioAccessOutput = v.InferOutput<
  typeof ListOrganizationPortfolioAccessOutputSchema
>

export const ListOrganizationPortfolioAccessInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PortfolioId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The portfolio identifier. For example, <code>port-2abcdext3y5fk</code>.'),
      ),
    ]),
    OrganizationNodeType: v.intersect([
      OrganizationNodeTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The organization node type that will be returned in the output.</p> <ul> <li> <p> <code>ORGANIZATION</code> - Organization that has access to the portfolio. </p> </li> <li> <p> <code>ORGANIZATIONAL_UNIT</code> - Organizational unit that has access to the portfolio within your organization.</p> </li> <li> <p> <code>ACCOUNT</code> - Account that has access to the portfolio within your organization.</p> </li> </ul>',
        ),
      ),
    ]),
    PageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    ),
    PageSize: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListOrganizationPortfolioAccessInput' }),
)

export type ListOrganizationPortfolioAccessInput = v.InferOutput<
  typeof ListOrganizationPortfolioAccessInputSchema
>

export const AccountIdsSchema = v.pipe(v.array(AccountIdSchema), v.metadata({ ref: 'AccountIds' }))

export type AccountIds = v.InferOutput<typeof AccountIdsSchema>

export const ListPortfolioAccessOutputSchema = v.pipe(
  v.partial(
    v.object({
      AccountIds: v.intersect([
        AccountIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the Amazon Web Services accounts with access to the portfolio.',
          ),
        ),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPortfolioAccessOutput' }),
)

export type ListPortfolioAccessOutput = v.InferOutput<typeof ListPortfolioAccessOutputSchema>

export const ListPortfolioAccessInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PortfolioId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The portfolio identifier.')),
    ]),
    OrganizationParentId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of an organization node the portfolio is shared with. All children of this node with an inherited portfolio share will be returned.',
          ),
        ),
      ]),
    ),
    PageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    ),
    PageSize: v.optional(
      v.intersect([
        PageSizeMax100Schema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListPortfolioAccessInput' }),
)

export type ListPortfolioAccessInput = v.InferOutput<typeof ListPortfolioAccessInputSchema>

export const ListPortfoliosOutputSchema = v.pipe(
  v.partial(
    v.object({
      PortfolioDetails: v.intersect([
        PortfolioDetailsSchema,
        v.pipe(v.any(), v.description('Information about the portfolios.')),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPortfoliosOutput' }),
)

export type ListPortfoliosOutput = v.InferOutput<typeof ListPortfoliosOutputSchema>

export const ListPortfoliosInputSchema = v.pipe(
  v.partial(
    v.object({
      AcceptLanguage: v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
      PageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
      PageSize: v.intersect([
        PageSizeMax100Schema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPortfoliosInput' }),
)

export type ListPortfoliosInput = v.InferOutput<typeof ListPortfoliosInputSchema>

export const ListPortfoliosForProductOutputSchema = v.pipe(
  v.partial(
    v.object({
      PortfolioDetails: v.intersect([
        PortfolioDetailsSchema,
        v.pipe(v.any(), v.description('Information about the portfolios.')),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPortfoliosForProductOutput' }),
)

export type ListPortfoliosForProductOutput = v.InferOutput<
  typeof ListPortfoliosForProductOutputSchema
>

export const ListPortfoliosForProductInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ProductId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
    PageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    ),
    PageSize: v.optional(
      v.intersect([
        PageSizeMax100Schema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListPortfoliosForProductInput' }),
)

export type ListPortfoliosForProductInput = v.InferOutput<
  typeof ListPortfoliosForProductInputSchema
>

export const PrincipalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PrincipalARN: v.intersect([
          PrincipalARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the principal (user, role, or group). This field allows for an ARN with no <code>accountID</code> if the <code>PrincipalType</code> is an <code>IAM_PATTERN</code>. ',
            ),
          ),
        ]),
        PrincipalType: v.intersect([
          PrincipalTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The principal type. The supported value is <code>IAM</code> if you use a fully defined ARN, or <code>IAM_PATTERN</code> if you use an ARN with no <code>accountID</code>. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about a principal.'),
  ),
  v.metadata({ ref: 'Principal' }),
)

export type Principal = v.InferOutput<typeof PrincipalSchema>

export const PrincipalsSchema = v.pipe(v.array(PrincipalSchema), v.metadata({ ref: 'Principals' }))

export type Principals = v.InferOutput<typeof PrincipalsSchema>

export const ListPrincipalsForPortfolioOutputSchema = v.pipe(
  v.partial(
    v.object({
      Principals: v.intersect([
        PrincipalsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>PrincipalARN</code>s and corresponding <code>PrincipalType</code>s associated with the portfolio.',
          ),
        ),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPrincipalsForPortfolioOutput' }),
)

export type ListPrincipalsForPortfolioOutput = v.InferOutput<
  typeof ListPrincipalsForPortfolioOutputSchema
>

export const ListPrincipalsForPortfolioInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PortfolioId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The portfolio identifier.')),
    ]),
    PageSize: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
    ),
    PageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListPrincipalsForPortfolioInput' }),
)

export type ListPrincipalsForPortfolioInput = v.InferOutput<
  typeof ListPrincipalsForPortfolioInputSchema
>

export const ProvisionedProductPlanSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PlanName: v.intersect([
          ProvisionedProductPlanNameSchema,
          v.pipe(v.any(), v.description('The name of the plan.')),
        ]),
        PlanId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The plan identifier.'))]),
        ProvisionProductId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The product identifier.')),
        ]),
        ProvisionProductName: v.intersect([
          ProvisionedProductNameSchema,
          v.pipe(v.any(), v.description('The user-friendly name of the provisioned product.')),
        ]),
        PlanType: v.intersect([
          ProvisionedProductPlanTypeSchema,
          v.pipe(v.any(), v.description('The plan type.')),
        ]),
        ProvisioningArtifactId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The identifier of the provisioning artifact.')),
        ]),
      }),
    ),
    v.description('Summary information about a plan.'),
  ),
  v.metadata({ ref: 'ProvisionedProductPlanSummary' }),
)

export type ProvisionedProductPlanSummary = v.InferOutput<
  typeof ProvisionedProductPlanSummarySchema
>

export const ProvisionedProductPlansSchema = v.pipe(
  v.array(ProvisionedProductPlanSummarySchema),
  v.metadata({ ref: 'ProvisionedProductPlans' }),
)

export type ProvisionedProductPlans = v.InferOutput<typeof ProvisionedProductPlansSchema>

export const ListProvisionedProductPlansOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProvisionedProductPlans: v.intersect([
        ProvisionedProductPlansSchema,
        v.pipe(v.any(), v.description('Information about the plans.')),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListProvisionedProductPlansOutput' }),
)

export type ListProvisionedProductPlansOutput = v.InferOutput<
  typeof ListProvisionedProductPlansOutputSchema
>

export const AccessLevelFilterKeySchema = v.pipe(
  v.picklist(['Account', 'Role', 'User']),
  v.metadata({ ref: 'AccessLevelFilterKey' }),
)

export type AccessLevelFilterKey = v.InferOutput<typeof AccessLevelFilterKeySchema>

export const AccessLevelFilterValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AccessLevelFilterValue' }),
)

export type AccessLevelFilterValue = v.InferOutput<typeof AccessLevelFilterValueSchema>

export const AccessLevelFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          AccessLevelFilterKeySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The access level.</p> <ul> <li> <p> <code>Account</code> - Filter results based on the account.</p> </li> <li> <p> <code>Role</code> - Filter results based on the federated role of the specified user.</p> </li> <li> <p> <code>User</code> - Filter results based on the specified user.</p> </li> </ul>',
            ),
          ),
        ]),
        Value: v.intersect([
          AccessLevelFilterValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The user to which the access level applies. The only supported value is <code>Self</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The access level to use to filter results.'),
  ),
  v.metadata({ ref: 'AccessLevelFilter' }),
)

export type AccessLevelFilter = v.InferOutput<typeof AccessLevelFilterSchema>

export const ListProvisionedProductPlansInputSchema = v.pipe(
  v.partial(
    v.object({
      AcceptLanguage: v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
      ProvisionProductId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The product identifier.')),
      ]),
      PageSize: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
      PageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
      AccessLevelFilter: v.intersect([
        AccessLevelFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The access level to use to obtain results. The default is <code>User</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListProvisionedProductPlansInput' }),
)

export type ListProvisionedProductPlansInput = v.InferOutput<
  typeof ListProvisionedProductPlansInputSchema
>

export const ProvisioningArtifactDetailsSchema = v.pipe(
  v.array(ProvisioningArtifactDetailSchema),
  v.metadata({ ref: 'ProvisioningArtifactDetails' }),
)

export type ProvisioningArtifactDetails = v.InferOutput<typeof ProvisioningArtifactDetailsSchema>

export const ListProvisioningArtifactsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProvisioningArtifactDetails: v.intersect([
        ProvisioningArtifactDetailsSchema,
        v.pipe(v.any(), v.description('Information about the provisioning artifacts.')),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListProvisioningArtifactsOutput' }),
)

export type ListProvisioningArtifactsOutput = v.InferOutput<
  typeof ListProvisioningArtifactsOutputSchema
>

export const ListProvisioningArtifactsInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ProductId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
  }),
  v.metadata({ ref: 'ListProvisioningArtifactsInput' }),
)

export type ListProvisioningArtifactsInput = v.InferOutput<
  typeof ListProvisioningArtifactsInputSchema
>

export const ProvisioningArtifactViewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ProductViewSummary: v.intersect([
          ProductViewSummarySchema,
          v.pipe(v.any(), v.description('Summary information about a product view.')),
        ]),
        ProvisioningArtifact: v.intersect([
          ProvisioningArtifactSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about a provisioning artifact. A provisioning artifact is also known as a product version.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that contains summary information about a product view and a provisioning artifact.',
    ),
  ),
  v.metadata({ ref: 'ProvisioningArtifactView' }),
)

export type ProvisioningArtifactView = v.InferOutput<typeof ProvisioningArtifactViewSchema>

export const ProvisioningArtifactViewsSchema = v.pipe(
  v.array(ProvisioningArtifactViewSchema),
  v.metadata({ ref: 'ProvisioningArtifactViews' }),
)

export type ProvisioningArtifactViews = v.InferOutput<typeof ProvisioningArtifactViewsSchema>

export const ListProvisioningArtifactsForServiceActionOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProvisioningArtifactViews: v.intersect([
        ProvisioningArtifactViewsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects with information about product views and provisioning artifacts.',
          ),
        ),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListProvisioningArtifactsForServiceActionOutput' }),
)

export type ListProvisioningArtifactsForServiceActionOutput = v.InferOutput<
  typeof ListProvisioningArtifactsForServiceActionOutputSchema
>

export const ListProvisioningArtifactsForServiceActionInputSchema = v.pipe(
  v.object({
    ServiceActionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.',
        ),
      ),
    ]),
    PageSize: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
    ),
    PageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    ),
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListProvisioningArtifactsForServiceActionInput' }),
)

export type ListProvisioningArtifactsForServiceActionInput = v.InferOutput<
  typeof ListProvisioningArtifactsForServiceActionInputSchema
>

export const RecordDetailsSchema = v.pipe(
  v.array(RecordDetailSchema),
  v.metadata({ ref: 'RecordDetails' }),
)

export type RecordDetails = v.InferOutput<typeof RecordDetailsSchema>

export const ListRecordHistoryOutputSchema = v.pipe(
  v.partial(
    v.object({
      RecordDetails: v.intersect([
        RecordDetailsSchema,
        v.pipe(v.any(), v.description('The records, in reverse chronological order.')),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRecordHistoryOutput' }),
)

export type ListRecordHistoryOutput = v.InferOutput<typeof ListRecordHistoryOutputSchema>

export const SearchFilterKeySchema = v.pipe(v.string(), v.metadata({ ref: 'SearchFilterKey' }))

export type SearchFilterKey = v.InferOutput<typeof SearchFilterKeySchema>

export const SearchFilterValueSchema = v.pipe(v.string(), v.metadata({ ref: 'SearchFilterValue' }))

export type SearchFilterValue = v.InferOutput<typeof SearchFilterValueSchema>

export const ListRecordHistorySearchFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          SearchFilterKeySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The filter key.</p> <ul> <li> <p> <code>product</code> - Filter results based on the specified product identifier.</p> </li> <li> <p> <code>provisionedproduct</code> - Filter results based on the provisioned product identifier.</p> </li> </ul>',
            ),
          ),
        ]),
        Value: v.intersect([
          SearchFilterValueSchema,
          v.pipe(v.any(), v.description('The filter value.')),
        ]),
      }),
    ),
    v.description('The search filter to use when listing history records.'),
  ),
  v.metadata({ ref: 'ListRecordHistorySearchFilter' }),
)

export type ListRecordHistorySearchFilter = v.InferOutput<
  typeof ListRecordHistorySearchFilterSchema
>

export const ListRecordHistoryInputSchema = v.pipe(
  v.partial(
    v.object({
      AcceptLanguage: v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
      AccessLevelFilter: v.intersect([
        AccessLevelFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The access level to use to obtain results. The default is <code>User</code>.',
          ),
        ),
      ]),
      SearchFilter: v.intersect([
        ListRecordHistorySearchFilterSchema,
        v.pipe(v.any(), v.description('The search filter to scope the results.')),
      ]),
      PageSize: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
      PageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRecordHistoryInput' }),
)

export type ListRecordHistoryInput = v.InferOutput<typeof ListRecordHistoryInputSchema>

export const ResourceDetailIdSchema = v.pipe(v.string(), v.metadata({ ref: 'ResourceDetailId' }))

export type ResourceDetailId = v.InferOutput<typeof ResourceDetailIdSchema>

export const ResourceDetailARNSchema = v.pipe(v.string(), v.metadata({ ref: 'ResourceDetailARN' }))

export type ResourceDetailARN = v.InferOutput<typeof ResourceDetailARNSchema>

export const ResourceDetailNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ResourceDetailName' }),
)

export type ResourceDetailName = v.InferOutput<typeof ResourceDetailNameSchema>

export const ResourceDetailDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ResourceDetailDescription' }),
)

export type ResourceDetailDescription = v.InferOutput<typeof ResourceDetailDescriptionSchema>

export const ResourceDetailCreatedTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'ResourceDetailCreatedTime' }),
)

export type ResourceDetailCreatedTime = v.InferOutput<typeof ResourceDetailCreatedTimeSchema>

export const ResourceDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ResourceDetailIdSchema,
          v.pipe(v.any(), v.description('The identifier of the resource.')),
        ]),
        ARN: v.intersect([
          ResourceDetailARNSchema,
          v.pipe(v.any(), v.description('The ARN of the resource.')),
        ]),
        Name: v.intersect([
          ResourceDetailNameSchema,
          v.pipe(v.any(), v.description('The name of the resource.')),
        ]),
        Description: v.intersect([
          ResourceDetailDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the resource.')),
        ]),
        CreatedTime: v.intersect([
          ResourceDetailCreatedTimeSchema,
          v.pipe(v.any(), v.description('The creation time of the resource.')),
        ]),
      }),
    ),
    v.description('Information about a resource.'),
  ),
  v.metadata({ ref: 'ResourceDetail' }),
)

export type ResourceDetail = v.InferOutput<typeof ResourceDetailSchema>

export const ResourceDetailsSchema = v.pipe(
  v.array(ResourceDetailSchema),
  v.metadata({ ref: 'ResourceDetails' }),
)

export type ResourceDetails = v.InferOutput<typeof ResourceDetailsSchema>

export const ListResourcesForTagOptionOutputSchema = v.pipe(
  v.partial(
    v.object({
      ResourceDetails: v.intersect([
        ResourceDetailsSchema,
        v.pipe(v.any(), v.description('Information about the resources.')),
      ]),
      PageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListResourcesForTagOptionOutput' }),
)

export type ListResourcesForTagOptionOutput = v.InferOutput<
  typeof ListResourcesForTagOptionOutputSchema
>

export const ResourceTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'ResourceType' }))

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ListResourcesForTagOptionInputSchema = v.pipe(
  v.object({
    TagOptionId: v.intersect([
      TagOptionIdSchema,
      v.pipe(v.any(), v.description('The TagOption identifier.')),
    ]),
    ResourceType: v.optional(
      v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The resource type.</p> <ul> <li> <p> <code>Portfolio</code> </p> </li> <li> <p> <code>Product</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PageSize: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
    ),
    PageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListResourcesForTagOptionInput' }),
)

export type ListResourcesForTagOptionInput = v.InferOutput<
  typeof ListResourcesForTagOptionInputSchema
>

export const ServiceActionSummariesSchema = v.pipe(
  v.array(ServiceActionSummarySchema),
  v.metadata({ ref: 'ServiceActionSummaries' }),
)

export type ServiceActionSummaries = v.InferOutput<typeof ServiceActionSummariesSchema>

export const ListServiceActionsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ServiceActionSummaries: v.intersect([
        ServiceActionSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object containing information about the service actions associated with the provisioning artifact.',
          ),
        ),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListServiceActionsOutput' }),
)

export type ListServiceActionsOutput = v.InferOutput<typeof ListServiceActionsOutputSchema>

export const ListServiceActionsInputSchema = v.pipe(
  v.partial(
    v.object({
      AcceptLanguage: v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
      PageSize: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
      PageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListServiceActionsInput' }),
)

export type ListServiceActionsInput = v.InferOutput<typeof ListServiceActionsInputSchema>

export const ListServiceActionsForProvisioningArtifactOutputSchema = v.pipe(
  v.partial(
    v.object({
      ServiceActionSummaries: v.intersect([
        ServiceActionSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object containing information about the self-service actions associated with the provisioning artifact.',
          ),
        ),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListServiceActionsForProvisioningArtifactOutput' }),
)

export type ListServiceActionsForProvisioningArtifactOutput = v.InferOutput<
  typeof ListServiceActionsForProvisioningArtifactOutputSchema
>

export const ListServiceActionsForProvisioningArtifactInputSchema = v.pipe(
  v.object({
    ProductId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description('The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.'),
      ),
    ]),
    ProvisioningArtifactId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
        ),
      ),
    ]),
    PageSize: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
    ),
    PageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    ),
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListServiceActionsForProvisioningArtifactInput' }),
)

export type ListServiceActionsForProvisioningArtifactInput = v.InferOutput<
  typeof ListServiceActionsForProvisioningArtifactInputSchema
>

export const StackInstanceStatusSchema = v.pipe(
  v.picklist(['CURRENT', 'OUTDATED', 'INOPERABLE']),
  v.metadata({ ref: 'StackInstanceStatus' }),
)

export type StackInstanceStatus = v.InferOutput<typeof StackInstanceStatusSchema>

export const StackInstanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Account: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the Amazon Web Services account that the stack instance is associated with.',
            ),
          ),
        ]),
        Region: v.intersect([
          RegionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the Amazon Web Services Region that the stack instance is associated with.',
            ),
          ),
        ]),
        StackInstanceStatus: v.intersect([
          StackInstanceStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The status of the stack instance, in terms of its synchronization with its associated stack set. </p> <ul> <li> <p> <code>INOPERABLE</code>: A <code>DeleteStackInstances</code> operation has failed and left the stack in an unstable state. Stacks in this state are excluded from further <code>UpdateStackSet</code> operations. You might need to perform a <code>DeleteStackInstances</code> operation, with <code>RetainStacks</code> set to true, to delete the stack instance, and then delete the stack manually. </p> </li> <li> <p> <code>OUTDATED</code>: The stack isn't currently up to date with the stack set because either the associated stack failed during a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation, or the stack was part of a <code>CreateStackSet</code> or <code>UpdateStackSet</code> operation that failed or was stopped before the stack was created or updated.</p> </li> <li> <p> <code>CURRENT</code>: The stack is currently up to date with the stack set.</p> </li> </ul>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "An CloudFormation stack, in a specific account and Region, that's part of a stack set operation. A stack instance is a reference to an attempted or actual stack in a given account within a given Region. A stack instance can exist without a stack—for example, if the stack couldn't be created for some reason. A stack instance is associated with only one stack set. Each stack instance contains the ID of its associated stack set, as well as the ID of the actual stack and the stack status. ",
    ),
  ),
  v.metadata({ ref: 'StackInstance' }),
)

export type StackInstance = v.InferOutput<typeof StackInstanceSchema>

export const StackInstancesSchema = v.pipe(
  v.array(StackInstanceSchema),
  v.metadata({ ref: 'StackInstances' }),
)

export type StackInstances = v.InferOutput<typeof StackInstancesSchema>

export const ListStackInstancesForProvisionedProductOutputSchema = v.pipe(
  v.partial(
    v.object({
      StackInstances: v.intersect([
        StackInstancesSchema,
        v.pipe(v.any(), v.description('List of stack instances.')),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListStackInstancesForProvisionedProductOutput' }),
)

export type ListStackInstancesForProvisionedProductOutput = v.InferOutput<
  typeof ListStackInstancesForProvisionedProductOutputSchema
>

export const ListStackInstancesForProvisionedProductInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ProvisionedProductId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The identifier of the provisioned product.')),
    ]),
    PageToken: v.optional(
      v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    ),
    PageSize: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListStackInstancesForProvisionedProductInput' }),
)

export type ListStackInstancesForProvisionedProductInput = v.InferOutput<
  typeof ListStackInstancesForProvisionedProductInputSchema
>

export const ListTagOptionsOutputSchema = v.pipe(
  v.partial(
    v.object({
      TagOptionDetails: v.intersect([
        TagOptionDetailsSchema,
        v.pipe(v.any(), v.description('Information about the TagOptions.')),
      ]),
      PageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagOptionsOutput' }),
)

export type ListTagOptionsOutput = v.InferOutput<typeof ListTagOptionsOutputSchema>

export const ListTagOptionsFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          TagOptionKeySchema,
          v.pipe(v.any(), v.description('The TagOption key.')),
        ]),
        Value: v.intersect([
          TagOptionValueSchema,
          v.pipe(v.any(), v.description('The TagOption value.')),
        ]),
        Active: v.intersect([
          TagOptionActiveSchema,
          v.pipe(v.any(), v.description('The active state.')),
        ]),
      }),
    ),
    v.description('Filters to use when listing TagOptions.'),
  ),
  v.metadata({ ref: 'ListTagOptionsFilters' }),
)

export type ListTagOptionsFilters = v.InferOutput<typeof ListTagOptionsFiltersSchema>

export const ListTagOptionsInputSchema = v.pipe(
  v.partial(
    v.object({
      Filters: v.intersect([
        ListTagOptionsFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The search filters. If no search filters are specified, the output includes all TagOptions.',
          ),
        ),
      ]),
      PageSize: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
      PageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagOptionsInput' }),
)

export type ListTagOptionsInput = v.InferOutput<typeof ListTagOptionsInputSchema>

export const NotifyProvisionProductEngineWorkflowResultOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'NotifyProvisionProductEngineWorkflowResultOutput' }),
)

export type NotifyProvisionProductEngineWorkflowResultOutput = v.InferOutput<
  typeof NotifyProvisionProductEngineWorkflowResultOutputSchema
>

export const EngineWorkflowTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9A-Za-z+\/=]+/), v.minCodePoints(1), v.maxCodePoints(20000)),
  v.metadata({ ref: 'EngineWorkflowToken' }),
)

export type EngineWorkflowToken = v.InferOutput<typeof EngineWorkflowTokenSchema>

export const EngineWorkflowStatusSchema = v.pipe(
  v.picklist(['SUCCEEDED', 'FAILED']),
  v.metadata({ ref: 'EngineWorkflowStatus' }),
)

export type EngineWorkflowStatus = v.InferOutput<typeof EngineWorkflowStatusSchema>

export const EngineWorkflowFailureReasonSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000a\u000d\u0020-\uD7FF\uE000-\uFFFD]*/),
    v.minCodePoints(1),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'EngineWorkflowFailureReason' }),
)

export type EngineWorkflowFailureReason = v.InferOutput<typeof EngineWorkflowFailureReasonSchema>

export const UniqueTagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'UniqueTagKey' }),
)

export type UniqueTagKey = v.InferOutput<typeof UniqueTagKeySchema>

export const UniqueTagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'UniqueTagValue' }),
)

export type UniqueTagValue = v.InferOutput<typeof UniqueTagValueSchema>

export const UniqueTagResourceIdentifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          UniqueTagKeySchema,
          v.pipe(v.any(), v.description(" A unique key that's attached to a resource. ")),
        ]),
        Value: v.intersect([
          UniqueTagValueSchema,
          v.pipe(v.any(), v.description(" A unique value that's attached to a resource. ")),
        ]),
      }),
    ),
    v.description(
      ' The unique key-value pair for a tag that identifies provisioned product resources. ',
    ),
  ),
  v.metadata({ ref: 'UniqueTagResourceIdentifier' }),
)

export type UniqueTagResourceIdentifier = v.InferOutput<typeof UniqueTagResourceIdentifierSchema>

export const EngineWorkflowResourceIdentifierSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UniqueTag: v.intersect([
          UniqueTagResourceIdentifierSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The unique key-value pair for a tag that identifies provisioned product resources. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' The ID for the provisioned product resources that are part of a resource group. ',
    ),
  ),
  v.metadata({ ref: 'EngineWorkflowResourceIdentifier' }),
)

export type EngineWorkflowResourceIdentifier = v.InferOutput<
  typeof EngineWorkflowResourceIdentifierSchema
>

export const NotifyProvisionProductEngineWorkflowResultInputSchema = v.pipe(
  v.object({
    WorkflowToken: v.intersect([
      EngineWorkflowTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The encrypted contents of the provisioning engine execution payload that Service Catalog sends after the Terraform product provisioning workflow starts. ',
        ),
      ),
    ]),
    RecordId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description(' The identifier of the record. ')),
    ]),
    Status: v.intersect([
      EngineWorkflowStatusSchema,
      v.pipe(v.any(), v.description(' The status of the provisioning engine execution. ')),
    ]),
    FailureReason: v.optional(
      v.intersect([
        EngineWorkflowFailureReasonSchema,
        v.pipe(
          v.any(),
          v.description(' The reason why the provisioning engine execution failed. '),
        ),
      ]),
    ),
    ResourceIdentifier: v.optional(
      v.intersect([
        EngineWorkflowResourceIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The ID for the provisioned product resources that are part of a resource group. ',
          ),
        ),
      ]),
    ),
    Outputs: v.optional(
      v.intersect([
        RecordOutputsSchema,
        v.pipe(v.any(), v.description(' The output of the provisioning engine execution. ')),
      ]),
    ),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(' The idempotency token that identifies the provisioning engine execution. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'NotifyProvisionProductEngineWorkflowResultInput' }),
)

export type NotifyProvisionProductEngineWorkflowResultInput = v.InferOutput<
  typeof NotifyProvisionProductEngineWorkflowResultInputSchema
>

export const NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'NotifyTerminateProvisionedProductEngineWorkflowResultOutput' }),
)

export type NotifyTerminateProvisionedProductEngineWorkflowResultOutput = v.InferOutput<
  typeof NotifyTerminateProvisionedProductEngineWorkflowResultOutputSchema
>

export const NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema = v.pipe(
  v.object({
    WorkflowToken: v.intersect([
      EngineWorkflowTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The encrypted contents of the terminate engine execution payload that Service Catalog sends after the Terraform product terminate workflow starts. ',
        ),
      ),
    ]),
    RecordId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description(' The identifier of the record. ')),
    ]),
    Status: v.intersect([
      EngineWorkflowStatusSchema,
      v.pipe(v.any(), v.description(' The status of the terminate engine execution. ')),
    ]),
    FailureReason: v.optional(
      v.intersect([
        EngineWorkflowFailureReasonSchema,
        v.pipe(v.any(), v.description(' The reason why the terminate engine execution failed. ')),
      ]),
    ),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(' The idempotency token that identifies the terminate engine execution. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'NotifyTerminateProvisionedProductEngineWorkflowResultInput' }),
)

export type NotifyTerminateProvisionedProductEngineWorkflowResultInput = v.InferOutput<
  typeof NotifyTerminateProvisionedProductEngineWorkflowResultInputSchema
>

export const NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'NotifyUpdateProvisionedProductEngineWorkflowResultOutput' }),
)

export type NotifyUpdateProvisionedProductEngineWorkflowResultOutput = v.InferOutput<
  typeof NotifyUpdateProvisionedProductEngineWorkflowResultOutputSchema
>

export const NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema = v.pipe(
  v.object({
    WorkflowToken: v.intersect([
      EngineWorkflowTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The encrypted contents of the update engine execution payload that Service Catalog sends after the Terraform product update workflow starts. ',
        ),
      ),
    ]),
    RecordId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description(' The identifier of the record. ')),
    ]),
    Status: v.intersect([
      EngineWorkflowStatusSchema,
      v.pipe(v.any(), v.description(' The status of the update engine execution. ')),
    ]),
    FailureReason: v.optional(
      v.intersect([
        EngineWorkflowFailureReasonSchema,
        v.pipe(v.any(), v.description(' The reason why the update engine execution failed. ')),
      ]),
    ),
    Outputs: v.optional(
      v.intersect([
        RecordOutputsSchema,
        v.pipe(v.any(), v.description(' The output of the update engine execution. ')),
      ]),
    ),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(' The idempotency token that identifies the update engine execution. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'NotifyUpdateProvisionedProductEngineWorkflowResultInput' }),
)

export type NotifyUpdateProvisionedProductEngineWorkflowResultInput = v.InferOutput<
  typeof NotifyUpdateProvisionedProductEngineWorkflowResultInputSchema
>

export const ProvisionProductOutputSchema = v.pipe(
  v.partial(
    v.object({
      RecordDetail: v.intersect([
        RecordDetailSchema,
        v.pipe(v.any(), v.description('Information about the result of provisioning the product.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ProvisionProductOutput' }),
)

export type ProvisionProductOutput = v.InferOutput<typeof ProvisionProductOutputSchema>

export const ProvisioningParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          ParameterKeySchema,
          v.pipe(v.any(), v.description('The parameter key.')),
        ]),
        Value: v.intersect([
          ParameterValueSchema,
          v.pipe(v.any(), v.description('The parameter value.')),
        ]),
      }),
    ),
    v.description('Information about a parameter used to provision a product.'),
  ),
  v.metadata({ ref: 'ProvisioningParameter' }),
)

export type ProvisioningParameter = v.InferOutput<typeof ProvisioningParameterSchema>

export const ProvisioningParametersSchema = v.pipe(
  v.array(ProvisioningParameterSchema),
  v.metadata({ ref: 'ProvisioningParameters' }),
)

export type ProvisioningParameters = v.InferOutput<typeof ProvisioningParametersSchema>

export const StackSetFailureToleranceCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'StackSetFailureToleranceCount' }),
)

export type StackSetFailureToleranceCount = v.InferOutput<
  typeof StackSetFailureToleranceCountSchema
>

export const StackSetFailureTolerancePercentageSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'StackSetFailureTolerancePercentage' }),
)

export type StackSetFailureTolerancePercentage = v.InferOutput<
  typeof StackSetFailureTolerancePercentageSchema
>

export const StackSetMaxConcurrencyCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'StackSetMaxConcurrencyCount' }),
)

export type StackSetMaxConcurrencyCount = v.InferOutput<typeof StackSetMaxConcurrencyCountSchema>

export const StackSetMaxConcurrencyPercentageSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'StackSetMaxConcurrencyPercentage' }),
)

export type StackSetMaxConcurrencyPercentage = v.InferOutput<
  typeof StackSetMaxConcurrencyPercentageSchema
>

export const ProvisioningPreferencesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StackSetAccounts: v.intersect([
          StackSetAccountsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more Amazon Web Services accounts where the provisioned product will be available.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The specified accounts should be within the list of accounts from the <code>STACKSET</code> constraint. To get the list of accounts in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all acounts from the <code>STACKSET</code> constraint.</p>',
            ),
          ),
        ]),
        StackSetRegions: v.intersect([
          StackSetRegionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more Amazon Web Services Regions where the provisioned product will be available.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The specified Regions should be within the list of Regions from the <code>STACKSET</code> constraint. To get the list of Regions in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all Regions from the <code>STACKSET</code> constraint.</p>',
            ),
          ),
        ]),
        StackSetFailureToleranceCount: v.intersect([
          StackSetFailureToleranceCountSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The number of accounts, per Region, for which this operation can fail before Service Catalog stops the operation in that Region. If the operation is stopped in a Region, Service Catalog doesn't attempt the operation in any subsequent Regions.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetFailureToleranceCount</code> or <code>StackSetFailureTolerancePercentage</code>, but not both.</p> <p>The default value is <code>0</code> if no value is specified.</p>",
            ),
          ),
        ]),
        StackSetFailureTolerancePercentage: v.intersect([
          StackSetFailureTolerancePercentageSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The percentage of accounts, per Region, for which this stack operation can fail before Service Catalog stops the operation in that Region. If the operation is stopped in a Region, Service Catalog doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, Service Catalog rounds down to the next whole number.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetFailureToleranceCount</code> or <code>StackSetFailureTolerancePercentage</code>, but not both.</p>",
            ),
          ),
        ]),
        StackSetMaxConcurrencyCount: v.intersect([
          StackSetMaxConcurrencyCountSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>StackSetFailureToleranceCount</code>. <code>StackSetMaxConcurrentCount</code> is at most one more than the <code>StackSetFailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the maximum for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetMaxConcurrentCount</code> or <code>StackSetMaxConcurrentPercentage</code>, but not both.</p>',
            ),
          ),
        ]),
        StackSetMaxConcurrencyPercentage: v.intersect([
          StackSetMaxConcurrencyPercentageSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, Service Catalog rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, Service Catalog sets the number as <code>1</code> instead.</p> <p>Note that this setting lets you specify the maximum for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetMaxConcurrentCount</code> or <code>StackSetMaxConcurrentPercentage</code>, but not both.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The user-defined preferences that will be applied when updating a provisioned product. Not all preferences are applicable to all provisioned product type</p> <p>One or more Amazon Web Services accounts that will have access to the provisioned product.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The Amazon Web Services accounts specified should be within the list of accounts in the <code>STACKSET</code> constraint. To get the list of accounts in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all accounts from the <code>STACKSET</code> constraint.</p>',
    ),
  ),
  v.metadata({ ref: 'ProvisioningPreferences' }),
)

export type ProvisioningPreferences = v.InferOutput<typeof ProvisioningPreferencesSchema>

export const ProvisionProductInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ProductId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('The product identifier. You must provide the name or ID, but not both.'),
        ),
      ]),
    ),
    ProductName: v.optional(
      v.intersect([
        ProductViewNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the product. You must provide the name or ID, but not both.'),
        ),
      ]),
    ),
    ProvisioningArtifactId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the provisioning artifact. You must provide the name or ID, but not both.',
          ),
        ),
      ]),
    ),
    ProvisioningArtifactName: v.optional(
      v.intersect([
        ProvisioningArtifactNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the provisioning artifact. You must provide the name or ID, but not both.',
          ),
        ),
      ]),
    ),
    PathId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>. You must provide the name or ID, but not both.',
          ),
        ),
      ]),
    ),
    PathName: v.optional(
      v.intersect([
        PortfolioDisplayNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the path. You must provide the name or ID, but not both.'),
        ),
      ]),
    ),
    ProvisionedProductName: v.intersect([
      ProvisionedProductNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A user-friendly name for the provisioned product. This value must be unique for the Amazon Web Services account and cannot be updated after the product is provisioned.',
        ),
      ),
    ]),
    ProvisioningParameters: v.optional(
      v.intersect([
        ProvisioningParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Parameters specified by the administrator that are required for provisioning the product.',
          ),
        ),
      ]),
    ),
    ProvisioningPreferences: v.optional(
      v.intersect([
        ProvisioningPreferencesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about the provisioning preferences for a stack set.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([TagsSchema, v.pipe(v.any(), v.description('One or more tags.'))]),
    ),
    NotificationArns: v.optional(
      v.intersect([
        NotificationArnsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Passed to CloudFormation. The SNS topic ARNs to which to publish stack-related events.',
          ),
        ),
      ]),
    ),
    ProvisionToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description('An idempotency token that uniquely identifies the provisioning request.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'ProvisionProductInput' }),
)

export type ProvisionProductInput = v.InferOutput<typeof ProvisionProductInputSchema>

export const RejectPortfolioShareOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RejectPortfolioShareOutput' }),
)

export type RejectPortfolioShareOutput = v.InferOutput<typeof RejectPortfolioShareOutputSchema>

export const RejectPortfolioShareInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PortfolioId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The portfolio identifier.')),
    ]),
    PortfolioShareType: v.optional(
      v.intersect([
        PortfolioShareTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of shared portfolios to reject. The default is to reject imported portfolios.</p> <ul> <li> <p> <code>AWS_ORGANIZATIONS</code> - Reject portfolios shared by the management account of your organization.</p> </li> <li> <p> <code>IMPORTED</code> - Reject imported portfolios.</p> </li> <li> <p> <code>AWS_SERVICECATALOG</code> - Not supported. (Throws ResourceNotFoundException.)</p> </li> </ul> <p>For example, <code>aws servicecatalog reject-portfolio-share --portfolio-id "port-2qwzkwxt3y5fk" --portfolio-share-type AWS_ORGANIZATIONS</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'RejectPortfolioShareInput' }),
)

export type RejectPortfolioShareInput = v.InferOutput<typeof RejectPortfolioShareInputSchema>

export const ProvisionedProductDetailsSchema = v.pipe(
  v.array(ProvisionedProductDetailSchema),
  v.metadata({ ref: 'ProvisionedProductDetails' }),
)

export type ProvisionedProductDetails = v.InferOutput<typeof ProvisionedProductDetailsSchema>

export const ScanProvisionedProductsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProvisionedProducts: v.intersect([
        ProvisionedProductDetailsSchema,
        v.pipe(v.any(), v.description('Information about the provisioned products.')),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ScanProvisionedProductsOutput' }),
)

export type ScanProvisionedProductsOutput = v.InferOutput<
  typeof ScanProvisionedProductsOutputSchema
>

export const ScanProvisionedProductsInputSchema = v.pipe(
  v.partial(
    v.object({
      AcceptLanguage: v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
      AccessLevelFilter: v.intersect([
        AccessLevelFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The access level to use to obtain results. The default is <code>User</code>.',
          ),
        ),
      ]),
      PageSize: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
      PageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ScanProvisionedProductsInput' }),
)

export type ScanProvisionedProductsInput = v.InferOutput<typeof ScanProvisionedProductsInputSchema>

export const ProductViewSummariesSchema = v.pipe(
  v.array(ProductViewSummarySchema),
  v.metadata({ ref: 'ProductViewSummaries' }),
)

export type ProductViewSummaries = v.InferOutput<typeof ProductViewSummariesSchema>

export const AttributeValueSchema = v.pipe(v.string(), v.metadata({ ref: 'AttributeValue' }))

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const ApproximateCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ApproximateCount' }),
)

export type ApproximateCount = v.InferOutput<typeof ApproximateCountSchema>

export const ProductViewAggregationValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          AttributeValueSchema,
          v.pipe(v.any(), v.description('The value of the product view aggregation.')),
        ]),
        ApproximateCount: v.intersect([
          ApproximateCountSchema,
          v.pipe(
            v.any(),
            v.description('An approximate count of the products that match the value.'),
          ),
        ]),
      }),
    ),
    v.description(
      'A single product view aggregation value/count pair, containing metadata about each product to which the calling user has access.',
    ),
  ),
  v.metadata({ ref: 'ProductViewAggregationValue' }),
)

export type ProductViewAggregationValue = v.InferOutput<typeof ProductViewAggregationValueSchema>

export const ProductViewAggregationValuesSchema = v.pipe(
  v.array(ProductViewAggregationValueSchema),
  v.metadata({ ref: 'ProductViewAggregationValues' }),
)

export type ProductViewAggregationValues = v.InferOutput<typeof ProductViewAggregationValuesSchema>

export const ProductViewAggregationsSchema = v.pipe(
  v.record(v.string(), ProductViewAggregationValuesSchema),
  v.metadata({ ref: 'ProductViewAggregations' }),
)

export type ProductViewAggregations = v.InferOutput<typeof ProductViewAggregationsSchema>

export const SearchProductsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProductViewSummaries: v.intersect([
        ProductViewSummariesSchema,
        v.pipe(v.any(), v.description('Information about the product views.')),
      ]),
      ProductViewAggregations: v.intersect([
        ProductViewAggregationsSchema,
        v.pipe(v.any(), v.description('The product view aggregations.')),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchProductsOutput' }),
)

export type SearchProductsOutput = v.InferOutput<typeof SearchProductsOutputSchema>

export const ProductViewFilterValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ProductViewFilterValue' }),
)

export type ProductViewFilterValue = v.InferOutput<typeof ProductViewFilterValueSchema>

export const ProductViewFilterValuesSchema = v.pipe(
  v.array(ProductViewFilterValueSchema),
  v.metadata({ ref: 'ProductViewFilterValues' }),
)

export type ProductViewFilterValues = v.InferOutput<typeof ProductViewFilterValuesSchema>

export const ProductViewFiltersSchema = v.pipe(
  v.record(v.string(), ProductViewFilterValuesSchema),
  v.metadata({ ref: 'ProductViewFilters' }),
)

export type ProductViewFilters = v.InferOutput<typeof ProductViewFiltersSchema>

export const ProductViewSortBySchema = v.pipe(
  v.picklist(['Title', 'VersionCount', 'CreationDate']),
  v.metadata({ ref: 'ProductViewSortBy' }),
)

export type ProductViewSortBy = v.InferOutput<typeof ProductViewSortBySchema>

export const SortOrderSchema = v.pipe(
  v.picklist(['ASCENDING', 'DESCENDING']),
  v.metadata({ ref: 'SortOrder' }),
)

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const SearchProductsInputSchema = v.pipe(
  v.partial(
    v.object({
      AcceptLanguage: v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
      Filters: v.intersect([
        ProductViewFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The search filters. If no search filters are specified, the output includes all products to which the caller has access.',
          ),
        ),
      ]),
      PageSize: v.intersect([
        PageSizeMax100Schema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
      SortBy: v.intersect([
        ProductViewSortBySchema,
        v.pipe(
          v.any(),
          v.description('The sort field. If no value is specified, the results are not sorted.'),
        ),
      ]),
      SortOrder: v.intersect([
        SortOrderSchema,
        v.pipe(
          v.any(),
          v.description('The sort order. If no value is specified, the results are not sorted.'),
        ),
      ]),
      PageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchProductsInput' }),
)

export type SearchProductsInput = v.InferOutput<typeof SearchProductsInputSchema>

export const ProductViewDetailsSchema = v.pipe(
  v.array(ProductViewDetailSchema),
  v.metadata({ ref: 'ProductViewDetails' }),
)

export type ProductViewDetails = v.InferOutput<typeof ProductViewDetailsSchema>

export const SearchProductsAsAdminOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProductViewDetails: v.intersect([
        ProductViewDetailsSchema,
        v.pipe(v.any(), v.description('Information about the product views.')),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchProductsAsAdminOutput' }),
)

export type SearchProductsAsAdminOutput = v.InferOutput<typeof SearchProductsAsAdminOutputSchema>

export const ProductSourceSchema = v.pipe(
  v.literal('ACCOUNT'),
  v.metadata({ ref: 'ProductSource' }),
)

export type ProductSource = v.InferOutput<typeof ProductSourceSchema>

export const SearchProductsAsAdminInputSchema = v.pipe(
  v.partial(
    v.object({
      AcceptLanguage: v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
      PortfolioId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The portfolio identifier.')),
      ]),
      Filters: v.intersect([
        ProductViewFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The search filters. If no search filters are specified, the output includes all products to which the administrator has access.',
          ),
        ),
      ]),
      SortBy: v.intersect([
        ProductViewSortBySchema,
        v.pipe(
          v.any(),
          v.description('The sort field. If no value is specified, the results are not sorted.'),
        ),
      ]),
      SortOrder: v.intersect([
        SortOrderSchema,
        v.pipe(
          v.any(),
          v.description('The sort order. If no value is specified, the results are not sorted.'),
        ),
      ]),
      PageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
      PageSize: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
      ProductSource: v.intersect([
        ProductSourceSchema,
        v.pipe(v.any(), v.description('Access level of the source of the product.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchProductsAsAdminInput' }),
)

export type SearchProductsAsAdminInput = v.InferOutput<typeof SearchProductsAsAdminInputSchema>

export const UserArnSchema = v.pipe(v.string(), v.metadata({ ref: 'UserArn' }))

export type UserArn = v.InferOutput<typeof UserArnSchema>

export const UserArnSessionSchema = v.pipe(v.string(), v.metadata({ ref: 'UserArnSession' }))

export type UserArnSession = v.InferOutput<typeof UserArnSessionSchema>

export const ProvisionedProductAttributeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          ProvisionedProductNameOrArnSchema,
          v.pipe(v.any(), v.description('The user-friendly name of the provisioned product.')),
        ]),
        Arn: v.intersect([
          ProvisionedProductNameOrArnSchema,
          v.pipe(v.any(), v.description('The ARN of the provisioned product.')),
        ]),
        Type: v.intersect([
          ProvisionedProductTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of provisioned product. The supported values are <code>CFN_STACK</code> and <code>CFN_STACKSET</code>.',
            ),
          ),
        ]),
        Id: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The identifier of the provisioned product.')),
        ]),
        Status: v.intersect([
          ProvisionedProductStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The current status of the provisioned product.</p> <ul> <li> <p> <code>AVAILABLE</code> - Stable state, ready to perform any operation. The most recent operation succeeded and completed.</p> </li> <li> <p> <code>UNDER_CHANGE</code> - Transitive state. Operations performed might not have valid results. Wait for an <code>AVAILABLE</code> status before performing operations.</p> </li> <li> <p> <code>TAINTED</code> - Stable state, ready to perform any operation. The stack has completed the requested operation but is not exactly what was requested. For example, a request to update to a new version failed and the stack rolled back to the current version.</p> </li> <li> <p> <code>ERROR</code> - An unexpected error occurred. The provisioned product exists but the stack is not running. For example, CloudFormation received a parameter value that was not valid and could not launch the stack.</p> </li> <li> <p> <code>PLAN_IN_PROGRESS</code> - Transitive state. The plan operations were performed to provision a new product, but resources have not yet been created. After reviewing the list of resources to be created, execute the plan. Wait for an <code>AVAILABLE</code> status before performing operations.</p> </li> </ul>',
            ),
          ),
        ]),
        StatusMessage: v.intersect([
          ProvisionedProductStatusMessageSchema,
          v.pipe(v.any(), v.description('The current status message of the provisioned product.')),
        ]),
        CreatedTime: v.intersect([
          CreatedTimeSchema,
          v.pipe(v.any(), v.description('The UTC time stamp of the creation time.')),
        ]),
        IdempotencyToken: v.intersect([
          IdempotencyTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.',
            ),
          ),
        ]),
        LastRecordId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The record identifier of the last request performed on this provisioned product.',
            ),
          ),
        ]),
        LastProvisioningRecordId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The record identifier of the last request performed on this provisioned product of the following types:</p> <ul> <li> <p> ProvisionedProduct </p> </li> <li> <p> UpdateProvisionedProduct </p> </li> <li> <p> ExecuteProvisionedProductPlan </p> </li> <li> <p> TerminateProvisionedProduct </p> </li> </ul>',
            ),
          ),
        ]),
        LastSuccessfulProvisioningRecordId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The record identifier of the last successful request performed on this provisioned product of the following types:</p> <ul> <li> <p> ProvisionedProduct </p> </li> <li> <p> UpdateProvisionedProduct </p> </li> <li> <p> ExecuteProvisionedProductPlan </p> </li> <li> <p> TerminateProvisionedProduct </p> </li> </ul>',
            ),
          ),
        ]),
        Tags: v.intersect([TagsSchema, v.pipe(v.any(), v.description('One or more tags.'))]),
        PhysicalId: v.intersect([
          PhysicalIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The assigned identifier for the resource, such as an EC2 instance ID or an S3 bucket name.',
            ),
          ),
        ]),
        ProductId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The product identifier.')),
        ]),
        ProductName: v.intersect([
          ProductViewNameSchema,
          v.pipe(v.any(), v.description('The name of the product.')),
        ]),
        ProvisioningArtifactId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The identifier of the provisioning artifact.')),
        ]),
        ProvisioningArtifactName: v.intersect([
          ProvisioningArtifactNameSchema,
          v.pipe(v.any(), v.description('The name of the provisioning artifact.')),
        ]),
        UserArn: v.intersect([
          UserArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the user.')),
        ]),
        UserArnSession: v.intersect([
          UserArnSessionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the user in the session. This ARN might contain a session ID.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about a provisioned product.'),
  ),
  v.metadata({ ref: 'ProvisionedProductAttribute' }),
)

export type ProvisionedProductAttribute = v.InferOutput<typeof ProvisionedProductAttributeSchema>

export const ProvisionedProductAttributesSchema = v.pipe(
  v.array(ProvisionedProductAttributeSchema),
  v.metadata({ ref: 'ProvisionedProductAttributes' }),
)

export type ProvisionedProductAttributes = v.InferOutput<typeof ProvisionedProductAttributesSchema>

export const TotalResultsCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'TotalResultsCount' }),
)

export type TotalResultsCount = v.InferOutput<typeof TotalResultsCountSchema>

export const SearchProvisionedProductsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProvisionedProducts: v.intersect([
        ProvisionedProductAttributesSchema,
        v.pipe(v.any(), v.description('Information about the provisioned products.')),
      ]),
      TotalResultsCount: v.intersect([
        TotalResultsCountSchema,
        v.pipe(v.any(), v.description('The number of provisioned products found.')),
      ]),
      NextPageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token to use to retrieve the next set of results. If there are no additional results, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchProvisionedProductsOutput' }),
)

export type SearchProvisionedProductsOutput = v.InferOutput<
  typeof SearchProvisionedProductsOutputSchema
>

export const ProvisionedProductViewFilterValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ProvisionedProductViewFilterValue' }),
)

export type ProvisionedProductViewFilterValue = v.InferOutput<
  typeof ProvisionedProductViewFilterValueSchema
>

export const ProvisionedProductViewFilterValuesSchema = v.pipe(
  v.array(ProvisionedProductViewFilterValueSchema),
  v.metadata({ ref: 'ProvisionedProductViewFilterValues' }),
)

export type ProvisionedProductViewFilterValues = v.InferOutput<
  typeof ProvisionedProductViewFilterValuesSchema
>

export const ProvisionedProductFiltersSchema = v.pipe(
  v.record(v.string(), ProvisionedProductViewFilterValuesSchema),
  v.metadata({ ref: 'ProvisionedProductFilters' }),
)

export type ProvisionedProductFilters = v.InferOutput<typeof ProvisionedProductFiltersSchema>

export const SortFieldSchema = v.pipe(v.string(), v.metadata({ ref: 'SortField' }))

export type SortField = v.InferOutput<typeof SortFieldSchema>

export const SearchProvisionedProductsPageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'SearchProvisionedProductsPageSize' }),
)

export type SearchProvisionedProductsPageSize = v.InferOutput<
  typeof SearchProvisionedProductsPageSizeSchema
>

export const SearchProvisionedProductsInputSchema = v.pipe(
  v.partial(
    v.object({
      AcceptLanguage: v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
      AccessLevelFilter: v.intersect([
        AccessLevelFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The access level to use to obtain results. The default is <code>User</code>.',
          ),
        ),
      ]),
      Filters: v.intersect([
        ProvisionedProductFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The search filters.</p> <p>When the key is <code>SearchQuery</code>, the searchable fields are <code>arn</code>, <code>createdTime</code>, <code>id</code>, <code>lastRecordId</code>, <code>idempotencyToken</code>, <code>name</code>, <code>physicalId</code>, <code>productId</code>, <code>provisioningArtifact</code>, <code>type</code>, <code>status</code>, <code>tags</code>, <code>userArn</code>, <code>userArnSession</code>, <code>lastProvisioningRecordId</code>, <code>lastSuccessfulProvisioningRecordId</code>, <code>productName</code>, and <code>provisioningArtifactName</code>.</p> <p>Example: <code>"SearchQuery":["status:AVAILABLE"]</code> </p>',
          ),
        ),
      ]),
      SortBy: v.intersect([
        SortFieldSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sort field. If no value is specified, the results are not sorted. The valid values are <code>arn</code>, <code>id</code>, <code>name</code>, and <code>lastRecordId</code>.',
          ),
        ),
      ]),
      SortOrder: v.intersect([
        SortOrderSchema,
        v.pipe(
          v.any(),
          v.description('The sort order. If no value is specified, the results are not sorted.'),
        ),
      ]),
      PageSize: v.intersect([
        SearchProvisionedProductsPageSizeSchema,
        v.pipe(v.any(), v.description('The maximum number of items to return with this call.')),
      ]),
      PageToken: v.intersect([
        PageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The page token for the next set of results. To retrieve the first set of results, use null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SearchProvisionedProductsInput' }),
)

export type SearchProvisionedProductsInput = v.InferOutput<
  typeof SearchProvisionedProductsInputSchema
>

export const TerminateProvisionedProductOutputSchema = v.pipe(
  v.partial(
    v.object({
      RecordDetail: v.intersect([
        RecordDetailSchema,
        v.pipe(v.any(), v.description('Information about the result of this request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'TerminateProvisionedProductOutput' }),
)

export type TerminateProvisionedProductOutput = v.InferOutput<
  typeof TerminateProvisionedProductOutputSchema
>

export const RetainPhysicalResourcesSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'RetainPhysicalResources' }),
)

export type RetainPhysicalResources = v.InferOutput<typeof RetainPhysicalResourcesSchema>

export const TerminateProvisionedProductInputSchema = v.pipe(
  v.object({
    ProvisionedProductName: v.optional(
      v.intersect([
        ProvisionedProductNameOrArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the provisioned product. You cannot specify both <code>ProvisionedProductName</code> and <code>ProvisionedProductId</code>.',
          ),
        ),
      ]),
    ),
    ProvisionedProductId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the provisioned product. You cannot specify both <code>ProvisionedProductName</code> and <code>ProvisionedProductId</code>.',
          ),
        ),
      ]),
    ),
    TerminateToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An idempotency token that uniquely identifies the termination request. This token is only valid during the termination process. After the provisioned product is terminated, subsequent requests to terminate the same provisioned product always return <b>ResourceNotFound</b>.',
        ),
      ),
    ]),
    IgnoreErrors: v.optional(
      v.intersect([
        IgnoreErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to true, Service Catalog stops managing the specified provisioned product even if it cannot delete the underlying resources.',
          ),
        ),
      ]),
    ),
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    RetainPhysicalResources: v.optional(
      v.intersect([
        RetainPhysicalResourcesSchema,
        v.pipe(
          v.any(),
          v.description(
            'When this boolean parameter is set to true, the <code>TerminateProvisionedProduct</code> API deletes the Service Catalog provisioned product. However, it does not remove the CloudFormation stack, stack set, or the underlying resources of the deleted provisioned product. The default value is false.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'TerminateProvisionedProductInput' }),
)

export type TerminateProvisionedProductInput = v.InferOutput<
  typeof TerminateProvisionedProductInputSchema
>

export const UpdateConstraintOutputSchema = v.pipe(
  v.partial(
    v.object({
      ConstraintDetail: v.intersect([
        ConstraintDetailSchema,
        v.pipe(v.any(), v.description('Information about the constraint.')),
      ]),
      ConstraintParameters: v.intersect([
        ConstraintParametersSchema,
        v.pipe(v.any(), v.description('The constraint parameters.')),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(v.any(), v.description('The status of the current request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateConstraintOutput' }),
)

export type UpdateConstraintOutput = v.InferOutput<typeof UpdateConstraintOutputSchema>

export const UpdateConstraintInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The identifier of the constraint.')),
    ]),
    Description: v.optional(
      v.intersect([
        ConstraintDescriptionSchema,
        v.pipe(v.any(), v.description('The updated description of the constraint.')),
      ]),
    ),
    Parameters: v.optional(
      v.intersect([
        ConstraintParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The constraint parameters, in JSON format. The syntax depends on the constraint type as follows:</p> <dl> <dt>LAUNCH</dt> <dd> <p>You are required to specify either the <code>RoleArn</code> or the <code>LocalRoleName</code> but can\'t use both.</p> <p>Specify the <code>RoleArn</code> property as follows:</p> <p> <code>{"RoleArn" : "arn:aws:iam::123456789012:role/LaunchRole"}</code> </p> <p>Specify the <code>LocalRoleName</code> property as follows:</p> <p> <code>{"LocalRoleName": "SCBasicLaunchRole"}</code> </p> <p>If you specify the <code>LocalRoleName</code> property, when an account uses the launch constraint, the IAM role with that name in the account will be used. This allows launch-role constraints to be account-agnostic so the administrator can create fewer resources per shared account.</p> <note> <p>The given role name must exist in the account used to create the launch constraint and the account of the user who launches a product with this launch constraint.</p> </note> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>LAUNCH</code> constraint on a product and portfolio.</p> </dd> <dt>NOTIFICATION</dt> <dd> <p>Specify the <code>NotificationArns</code> property as follows:</p> <p> <code>{"NotificationArns" : ["arn:aws:sns:us-east-1:123456789012:Topic"]}</code> </p> </dd> <dt>RESOURCE_UPDATE</dt> <dd> <p>Specify the <code>TagUpdatesOnProvisionedProduct</code> property as follows:</p> <p> <code>{"Version":"2.0","Properties":{"TagUpdateOnProvisionedProduct":"String"}}</code> </p> <p>The <code>TagUpdatesOnProvisionedProduct</code> property accepts a string value of <code>ALLOWED</code> or <code>NOT_ALLOWED</code>.</p> </dd> <dt>STACKSET</dt> <dd> <p>Specify the <code>Parameters</code> property as follows:</p> <p> <code>{"Version": "String", "Properties": {"AccountList": [ "String" ], "RegionList": [ "String" ], "AdminRole": "String", "ExecutionRole": "String"}}</code> </p> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>STACKSET</code> constraint on a product and portfolio.</p> <p>Products with a <code>STACKSET</code> constraint will launch an CloudFormation stack set.</p> </dd> <dt>TEMPLATE</dt> <dd> <p>Specify the <code>Rules</code> property. For more information, see <a href="http://docs.aws.amazon.com/servicecatalog/latest/adminguide/reference-template_constraint_rules.html">Template Constraint Rules</a>.</p> </dd> </dl>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateConstraintInput' }),
)

export type UpdateConstraintInput = v.InferOutput<typeof UpdateConstraintInputSchema>

export const UpdatePortfolioOutputSchema = v.pipe(
  v.partial(
    v.object({
      PortfolioDetail: v.intersect([
        PortfolioDetailSchema,
        v.pipe(v.any(), v.description('Information about the portfolio.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Information about the tags associated with the portfolio.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdatePortfolioOutput' }),
)

export type UpdatePortfolioOutput = v.InferOutput<typeof UpdatePortfolioOutputSchema>

export const TagKeysSchema = v.pipe(v.array(TagKeySchema), v.metadata({ ref: 'TagKeys' }))

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const UpdatePortfolioInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Id: v.intersect([IdSchema, v.pipe(v.any(), v.description('The portfolio identifier.'))]),
    DisplayName: v.optional(
      v.intersect([
        PortfolioDisplayNameSchema,
        v.pipe(v.any(), v.description('The name to use for display purposes.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        PortfolioDescriptionSchema,
        v.pipe(v.any(), v.description('The updated description of the portfolio.')),
      ]),
    ),
    ProviderName: v.optional(
      v.intersect([
        ProviderNameSchema,
        v.pipe(v.any(), v.description('The updated name of the portfolio provider.')),
      ]),
    ),
    AddTags: v.optional(
      v.intersect([AddTagsSchema, v.pipe(v.any(), v.description('The tags to add.'))]),
    ),
    RemoveTags: v.optional(
      v.intersect([TagKeysSchema, v.pipe(v.any(), v.description('The tags to remove.'))]),
    ),
  }),
  v.metadata({ ref: 'UpdatePortfolioInput' }),
)

export type UpdatePortfolioInput = v.InferOutput<typeof UpdatePortfolioInputSchema>

export const UpdatePortfolioShareOutputSchema = v.pipe(
  v.partial(
    v.object({
      PortfolioShareToken: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token that tracks the status of the <code>UpdatePortfolioShare</code> operation for external account to account or organizational type sharing.',
          ),
        ),
      ]),
      Status: v.intersect([
        ShareStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of <code>UpdatePortfolioShare</code> operation. You can also obtain the operation status using <code>DescribePortfolioShareStatus</code> API. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdatePortfolioShareOutput' }),
)

export type UpdatePortfolioShareOutput = v.InferOutput<typeof UpdatePortfolioShareOutputSchema>

export const NullableBooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'NullableBoolean' }))

export type NullableBoolean = v.InferOutput<typeof NullableBooleanSchema>

export const UpdatePortfolioShareInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PortfolioId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of the portfolio for which the share will be updated.',
        ),
      ),
    ]),
    AccountId: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account Id of the recipient account. This field is required when updating an external account to account type share.',
          ),
        ),
      ]),
    ),
    OrganizationNode: v.optional(OrganizationNodeSchema),
    ShareTagOptions: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables or disables <code>TagOptions</code> sharing for the portfolio share. If this field is not provided, the current state of TagOptions sharing on the portfolio share will not be modified.',
          ),
        ),
      ]),
    ),
    SharePrincipals: v.optional(
      v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag to enables or disables <code>Principals</code> sharing in the portfolio. If this field is not provided, the current state of the <code>Principals</code> sharing on the portfolio share will not be modified. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdatePortfolioShareInput' }),
)

export type UpdatePortfolioShareInput = v.InferOutput<typeof UpdatePortfolioShareInputSchema>

export const UpdateProductOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProductViewDetail: v.intersect([
        ProductViewDetailSchema,
        v.pipe(v.any(), v.description('Information about the product view.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Information about the tags associated with the product.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateProductOutput' }),
)

export type UpdateProductOutput = v.InferOutput<typeof UpdateProductOutputSchema>

export const UpdateProductInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Id: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
    Name: v.optional(
      v.intersect([
        ProductViewNameSchema,
        v.pipe(v.any(), v.description('The updated product name.')),
      ]),
    ),
    Owner: v.optional(
      v.intersect([
        ProductViewOwnerSchema,
        v.pipe(v.any(), v.description('The updated owner of the product.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        ProductViewShortDescriptionSchema,
        v.pipe(v.any(), v.description('The updated description of the product.')),
      ]),
    ),
    Distributor: v.optional(
      v.intersect([
        ProductViewOwnerSchema,
        v.pipe(v.any(), v.description('The updated distributor of the product.')),
      ]),
    ),
    SupportDescription: v.optional(
      v.intersect([
        SupportDescriptionSchema,
        v.pipe(v.any(), v.description('The updated support description for the product.')),
      ]),
    ),
    SupportEmail: v.optional(
      v.intersect([
        SupportEmailSchema,
        v.pipe(v.any(), v.description('The updated support email for the product.')),
      ]),
    ),
    SupportUrl: v.optional(
      v.intersect([
        SupportUrlSchema,
        v.pipe(v.any(), v.description('The updated support URL for the product.')),
      ]),
    ),
    AddTags: v.optional(
      v.intersect([
        AddTagsSchema,
        v.pipe(v.any(), v.description('The tags to add to the product.')),
      ]),
    ),
    RemoveTags: v.optional(
      v.intersect([
        TagKeysSchema,
        v.pipe(v.any(), v.description('The tags to remove from the product.')),
      ]),
    ),
    SourceConnection: v.optional(
      v.intersect([
        SourceConnectionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies connection details for the updated product and syncs the product to the connection source artifact. This automatically manages the product's artifacts based on changes to the source. The <code>SourceConnection</code> parameter consists of the following sub-fields.</p> <ul> <li> <p> <code>Type</code> </p> </li> <li> <p> <code>ConnectionParamters</code> </p> </li> </ul>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateProductInput' }),
)

export type UpdateProductInput = v.InferOutput<typeof UpdateProductInputSchema>

export const UpdateProvisionedProductOutputSchema = v.pipe(
  v.partial(
    v.object({
      RecordDetail: v.intersect([
        RecordDetailSchema,
        v.pipe(v.any(), v.description('Information about the result of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateProvisionedProductOutput' }),
)

export type UpdateProvisionedProductOutput = v.InferOutput<
  typeof UpdateProvisionedProductOutputSchema
>

export const StackSetOperationTypeSchema = v.pipe(
  v.picklist(['CREATE', 'UPDATE', 'DELETE']),
  v.metadata({ ref: 'StackSetOperationType' }),
)

export type StackSetOperationType = v.InferOutput<typeof StackSetOperationTypeSchema>

export const UpdateProvisioningPreferencesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StackSetAccounts: v.intersect([
          StackSetAccountsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more Amazon Web Services accounts that will have access to the provisioned product.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The Amazon Web Services accounts specified should be within the list of accounts in the <code>STACKSET</code> constraint. To get the list of accounts in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all accounts from the <code>STACKSET</code> constraint.</p>',
            ),
          ),
        ]),
        StackSetRegions: v.intersect([
          StackSetRegionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more Amazon Web Services Regions where the provisioned product will be available.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>The specified Regions should be within the list of Regions from the <code>STACKSET</code> constraint. To get the list of Regions in the <code>STACKSET</code> constraint, use the <code>DescribeProvisioningParameters</code> operation.</p> <p>If no values are specified, the default value is all Regions from the <code>STACKSET</code> constraint.</p>',
            ),
          ),
        ]),
        StackSetFailureToleranceCount: v.intersect([
          StackSetFailureToleranceCountSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The number of accounts, per Region, for which this operation can fail before Service Catalog stops the operation in that Region. If the operation is stopped in a Region, Service Catalog doesn't attempt the operation in any subsequent Regions.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetFailureToleranceCount</code> or <code>StackSetFailureTolerancePercentage</code>, but not both.</p> <p>The default value is <code>0</code> if no value is specified.</p>",
            ),
          ),
        ]),
        StackSetFailureTolerancePercentage: v.intersect([
          StackSetFailureTolerancePercentageSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The percentage of accounts, per Region, for which this stack operation can fail before Service Catalog stops the operation in that Region. If the operation is stopped in a Region, Service Catalog doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, Service Catalog rounds down to the next whole number.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetFailureToleranceCount</code> or <code>StackSetFailureTolerancePercentage</code>, but not both.</p>",
            ),
          ),
        ]),
        StackSetMaxConcurrencyCount: v.intersect([
          StackSetMaxConcurrencyCountSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>StackSetFailureToleranceCount</code>. <code>StackSetMaxConcurrentCount</code> is at most one more than the <code>StackSetFailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the maximum for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetMaxConcurrentCount</code> or <code>StackSetMaxConcurrentPercentage</code>, but not both.</p>',
            ),
          ),
        ]),
        StackSetMaxConcurrencyPercentage: v.intersect([
          StackSetMaxConcurrencyPercentageSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, Service Catalog rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, Service Catalog sets the number as <code>1</code> instead.</p> <p>Note that this setting lets you specify the maximum for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <p>Conditional: You must specify either <code>StackSetMaxConcurrentCount</code> or <code>StackSetMaxConcurrentPercentage</code>, but not both.</p>',
            ),
          ),
        ]),
        StackSetOperationType: v.intersect([
          StackSetOperationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Determines what action Service Catalog performs to a stack set or a stack instance represented by the provisioned product. The default value is <code>UPDATE</code> if nothing is specified.</p> <p>Applicable only to a <code>CFN_STACKSET</code> provisioned product type.</p> <dl> <dt>CREATE</dt> <dd> <p>Creates a new stack instance in the stack set represented by the provisioned product. In this case, only new stack instances are created based on accounts and Regions; if new ProductId or ProvisioningArtifactID are passed, they will be ignored.</p> </dd> <dt>UPDATE</dt> <dd> <p>Updates the stack set represented by the provisioned product and also its stack instances.</p> </dd> <dt>DELETE</dt> <dd> <p>Deletes a stack instance in the stack set represented by the provisioned product.</p> </dd> </dl>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The user-defined preferences that will be applied when updating a provisioned product. Not all preferences are applicable to all provisioned product types.',
    ),
  ),
  v.metadata({ ref: 'UpdateProvisioningPreferences' }),
)

export type UpdateProvisioningPreferences = v.InferOutput<
  typeof UpdateProvisioningPreferencesSchema
>

export const UpdateProvisionedProductInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ProvisionedProductName: v.optional(
      v.intersect([
        ProvisionedProductNameOrArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the provisioned product. You cannot specify both <code>ProvisionedProductName</code> and <code>ProvisionedProductId</code>.',
          ),
        ),
      ]),
    ),
    ProvisionedProductId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the provisioned product. You must provide the name or ID, but not both.',
          ),
        ),
      ]),
    ),
    ProductId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the product. You must provide the name or ID, but not both.',
          ),
        ),
      ]),
    ),
    ProductName: v.optional(
      v.intersect([
        ProductViewNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the product. You must provide the name or ID, but not both.'),
        ),
      ]),
    ),
    ProvisioningArtifactId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the provisioning artifact.')),
      ]),
    ),
    ProvisioningArtifactName: v.optional(
      v.intersect([
        ProvisioningArtifactNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the provisioning artifact. You must provide the name or ID, but not both.',
          ),
        ),
      ]),
    ),
    PathId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path identifier. This value is optional if the product has a default path, and required if the product has more than one path. You must provide the name or ID, but not both.',
          ),
        ),
      ]),
    ),
    PathName: v.optional(
      v.intersect([
        PortfolioDisplayNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the path. You must provide the name or ID, but not both.'),
        ),
      ]),
    ),
    ProvisioningParameters: v.optional(
      v.intersect([
        UpdateProvisioningParametersSchema,
        v.pipe(v.any(), v.description('The new parameters.')),
      ]),
    ),
    ProvisioningPreferences: v.optional(
      v.intersect([
        UpdateProvisioningPreferencesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information about the provisioning preferences for a stack set.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more tags. Requires the product to have <code>RESOURCE_UPDATE</code> constraint with <code>TagUpdatesOnProvisionedProduct</code> set to <code>ALLOWED</code> to allow tag updates.',
          ),
        ),
      ]),
    ),
    UpdateToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The idempotency token that uniquely identifies the provisioning update request.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateProvisionedProductInput' }),
)

export type UpdateProvisionedProductInput = v.InferOutput<
  typeof UpdateProvisionedProductInputSchema
>

export const PropertyValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'PropertyValue' }),
)

export type PropertyValue = v.InferOutput<typeof PropertyValueSchema>

export const ProvisionedProductPropertiesSchema = v.pipe(
  v.record(v.string(), PropertyValueSchema),
  v.metadata({ ref: 'ProvisionedProductProperties' }),
)

export type ProvisionedProductProperties = v.InferOutput<typeof ProvisionedProductPropertiesSchema>

export const UpdateProvisionedProductPropertiesOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProvisionedProductId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The provisioned product identifier.')),
      ]),
      ProvisionedProductProperties: v.intersect([
        ProvisionedProductPropertiesSchema,
        v.pipe(v.any(), v.description('A map that contains the properties updated.')),
      ]),
      RecordId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of the record.')),
      ]),
      Status: v.intersect([
        RecordStatusSchema,
        v.pipe(v.any(), v.description('The status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateProvisionedProductPropertiesOutput' }),
)

export type UpdateProvisionedProductPropertiesOutput = v.InferOutput<
  typeof UpdateProvisionedProductPropertiesOutputSchema
>

export const UpdateProvisionedProductPropertiesInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ProvisionedProductId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The identifier of the provisioned product.')),
    ]),
    ProvisionedProductProperties: v.intersect([
      ProvisionedProductPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A map that contains the provisioned product properties to be updated.</p> <p>The <code>LAUNCH_ROLE</code> key accepts role ARNs. This key allows an administrator to call <code>UpdateProvisionedProductProperties</code> to update the launch role that is associated with a provisioned product. This role is used when an end user calls a provisioning operation such as <code>UpdateProvisionedProduct</code>, <code>TerminateProvisionedProduct</code>, or <code>ExecuteProvisionedProductServiceAction</code>. Only a role ARN is valid. A user ARN is invalid. </p> <p>The <code>OWNER</code> key accepts user ARNs, IAM role ARNs, and STS assumed-role ARNs. The owner is the user that has permission to see, update, terminate, and execute service actions in the provisioned product.</p> <p>The administrator can change the owner of a provisioned product to another IAM or STS entity within the same account. Both end user owners and administrators can see ownership history of the provisioned product using the <code>ListRecordHistory</code> API. The new owner can describe all past records for the provisioned product using the <code>DescribeRecord</code> API. The previous owner can no longer use <code>DescribeRecord</code>, but can still see the product's history from when he was an owner using <code>ListRecordHistory</code>.</p> <p>If a provisioned product ownership is assigned to an end user, they can see and perform any action through the API or Service Catalog console such as update, terminate, and execute service actions. If an end user provisions a product and the owner is updated to someone else, they will no longer be able to see or perform any actions through API or the Service Catalog console on that provisioned product.</p>",
        ),
      ),
    ]),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The idempotency token that uniquely identifies the provisioning product update request.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateProvisionedProductPropertiesInput' }),
)

export type UpdateProvisionedProductPropertiesInput = v.InferOutput<
  typeof UpdateProvisionedProductPropertiesInputSchema
>

export const UpdateProvisioningArtifactOutputSchema = v.pipe(
  v.partial(
    v.object({
      ProvisioningArtifactDetail: v.intersect([
        ProvisioningArtifactDetailSchema,
        v.pipe(v.any(), v.description('Information about the provisioning artifact.')),
      ]),
      Info: v.intersect([
        ProvisioningArtifactInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of the CloudFormation template in Amazon S3 or GitHub in JSON format.',
          ),
        ),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(v.any(), v.description('The status of the current request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateProvisioningArtifactOutput' }),
)

export type UpdateProvisioningArtifactOutput = v.InferOutput<
  typeof UpdateProvisioningArtifactOutputSchema
>

export const UpdateProvisioningArtifactInputSchema = v.pipe(
  v.object({
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ProductId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The product identifier.'))]),
    ProvisioningArtifactId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The identifier of the provisioning artifact.')),
    ]),
    Name: v.optional(
      v.intersect([
        ProvisioningArtifactNameSchema,
        v.pipe(v.any(), v.description('The updated name of the provisioning artifact.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        ProvisioningArtifactDescriptionSchema,
        v.pipe(v.any(), v.description('The updated description of the provisioning artifact.')),
      ]),
    ),
    Active: v.optional(
      v.intersect([
        ProvisioningArtifactActiveSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the product version is active.</p> <p>Inactive provisioning artifacts are invisible to end users. End users cannot launch or update a provisioned product from an inactive provisioning artifact.</p>',
          ),
        ),
      ]),
    ),
    Guidance: v.optional(
      v.intersect([
        ProvisioningArtifactGuidanceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Information set by the administrator to provide guidance to end users about which provisioning artifacts to use.</p> <p>The <code>DEFAULT</code> value indicates that the product version is active.</p> <p>The administrator can set the guidance to <code>DEPRECATED</code> to inform users that the product version is deprecated. Users are able to make updates to a provisioned product of a deprecated version but cannot launch new provisioned products using a deprecated version.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateProvisioningArtifactInput' }),
)

export type UpdateProvisioningArtifactInput = v.InferOutput<
  typeof UpdateProvisioningArtifactInputSchema
>

export const UpdateServiceActionOutputSchema = v.pipe(
  v.partial(
    v.object({
      ServiceActionDetail: v.intersect([
        ServiceActionDetailSchema,
        v.pipe(v.any(), v.description('Detailed information about the self-service action.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateServiceActionOutput' }),
)

export type UpdateServiceActionOutput = v.InferOutput<typeof UpdateServiceActionOutputSchema>

export const UpdateServiceActionInputSchema = v.pipe(
  v.object({
    Id: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The self-service action identifier.')),
    ]),
    Name: v.optional(
      v.intersect([
        ServiceActionNameSchema,
        v.pipe(v.any(), v.description('The self-service action name.')),
      ]),
    ),
    Definition: v.optional(
      v.intersect([
        ServiceActionDefinitionMapSchema,
        v.pipe(v.any(), v.description('A map that defines the self-service action.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        ServiceActionDescriptionSchema,
        v.pipe(v.any(), v.description('The self-service action description.')),
      ]),
    ),
    AcceptLanguage: v.optional(
      v.intersect([
        AcceptLanguageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateServiceActionInput' }),
)

export type UpdateServiceActionInput = v.InferOutput<typeof UpdateServiceActionInputSchema>

export const UpdateTagOptionOutputSchema = v.pipe(
  v.partial(
    v.object({
      TagOptionDetail: v.intersect([
        TagOptionDetailSchema,
        v.pipe(v.any(), v.description('Information about the TagOption.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateTagOptionOutput' }),
)

export type UpdateTagOptionOutput = v.InferOutput<typeof UpdateTagOptionOutputSchema>

export const UpdateTagOptionInputSchema = v.pipe(
  v.object({
    Id: v.intersect([
      TagOptionIdSchema,
      v.pipe(v.any(), v.description('The TagOption identifier.')),
    ]),
    Value: v.optional(
      v.intersect([TagOptionValueSchema, v.pipe(v.any(), v.description('The updated value.'))]),
    ),
    Active: v.optional(
      v.intersect([
        TagOptionActiveSchema,
        v.pipe(v.any(), v.description('The updated active state.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateTagOptionInput' }),
)

export type UpdateTagOptionInput = v.InferOutput<typeof UpdateTagOptionInputSchema>

export const ProductViewAggregationTypeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ProductViewAggregationType' }),
)

export type ProductViewAggregationType = v.InferOutput<typeof ProductViewAggregationTypeSchema>

export const ProductViewFilterBySchema = v.pipe(
  v.picklist(['FullTextSearch', 'Owner', 'ProductType', 'SourceProductId']),
  v.metadata({ ref: 'ProductViewFilterBy' }),
)

export type ProductViewFilterBy = v.InferOutput<typeof ProductViewFilterBySchema>

export const PropertyKeySchema = v.pipe(
  v.picklist(['OWNER', 'LAUNCH_ROLE']),
  v.metadata({ ref: 'PropertyKey' }),
)

export type PropertyKey = v.InferOutput<typeof PropertyKeySchema>

export const ProvisionedProductViewFilterBySchema = v.pipe(
  v.literal('SearchQuery'),
  v.metadata({ ref: 'ProvisionedProductViewFilterBy' }),
)

export type ProvisionedProductViewFilterBy = v.InferOutput<
  typeof ProvisionedProductViewFilterBySchema
>

export const ProvisioningArtifactInfoKeySchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ProvisioningArtifactInfoKey' }),
)

export type ProvisioningArtifactInfoKey = v.InferOutput<typeof ProvisioningArtifactInfoKeySchema>

export const ProvisioningArtifactPropertyNameSchema = v.pipe(
  v.literal('Id'),
  v.metadata({ ref: 'ProvisioningArtifactPropertyName' }),
)

export type ProvisioningArtifactPropertyName = v.InferOutput<
  typeof ProvisioningArtifactPropertyNameSchema
>

export const ServiceActionDefinitionKeySchema = v.pipe(
  v.picklist(['Name', 'Version', 'AssumeRole', 'Parameters']),
  v.metadata({ ref: 'ServiceActionDefinitionKey' }),
)

export type ServiceActionDefinitionKey = v.InferOutput<typeof ServiceActionDefinitionKeySchema>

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
