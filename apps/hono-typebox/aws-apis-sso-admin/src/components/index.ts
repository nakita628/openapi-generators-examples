import { Type, type Static } from 'typebox'

export const AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema = Type.Object({})

export type AttachCustomerManagedPolicyReferenceToPermissionSetResponse = Static<
  typeof AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema
>

export const InstanceArnSchema = Type.String({
  pattern:
    'arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::instance/(sso)?ins-[a-zA-Z0-9-.]{16}',
  minLength: 10,
  maxLength: 1224,
})

export type InstanceArn = Static<typeof InstanceArnSchema>

export const PermissionSetArnSchema = Type.String({
  pattern:
    'arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::permissionSet/(sso)?ins-[a-zA-Z0-9-.]{16}/ps-[a-zA-Z0-9-./]{16}',
  minLength: 10,
  maxLength: 1224,
})

export type PermissionSetArn = Static<typeof PermissionSetArnSchema>

export const ManagedPolicyNameSchema = Type.String({
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export type ManagedPolicyName = Static<typeof ManagedPolicyNameSchema>

export const ManagedPolicyPathSchema = Type.String({
  pattern: '((/[A-Za-z0-9\\.,\\+@=_-]+)*)/',
  minLength: 1,
  maxLength: 512,
})

export type ManagedPolicyPath = Static<typeof ManagedPolicyPathSchema>

export const CustomerManagedPolicyReferenceSchema = Type.Object(
  {
    Name: Type.Intersect([
      ManagedPolicyNameSchema,
      Type.Any({
        description:
          'The name of the IAM policy that you have configured in each account where you want to deploy your permission set.',
      }),
    ]),
    Path: Type.Optional(
      Type.Intersect([
        ManagedPolicyPathSchema,
        Type.Any({
          description:
            'The path to the IAM policy that you have configured in each account where you want to deploy your permission set. The default is <code>/</code>. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-friendly-names">Friendly names and paths</a> in the <i>IAM User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    description:
      'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
  },
)

export type CustomerManagedPolicyReference = Static<typeof CustomerManagedPolicyReferenceSchema>

export const AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
    }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({ description: 'The ARN of the <code>PermissionSet</code>.' }),
  ]),
  CustomerManagedPolicyReference: Type.Intersect([
    CustomerManagedPolicyReferenceSchema,
    Type.Any({
      description:
        'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
    }),
  ]),
})

export type AttachCustomerManagedPolicyReferenceToPermissionSetRequest = Static<
  typeof AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema
>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = Type.Any()

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any()

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any()

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = Type.Any()

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any()

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = Type.Any()

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const AttachManagedPolicyToPermissionSetResponseSchema = Type.Object({})

export type AttachManagedPolicyToPermissionSetResponse = Static<
  typeof AttachManagedPolicyToPermissionSetResponseSchema
>

export const ManagedPolicyArnSchema = Type.String({
  pattern:
    'arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):iam::aws:policy/[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]+',
  minLength: 20,
  maxLength: 2048,
})

export type ManagedPolicyArn = Static<typeof ManagedPolicyArnSchema>

export const AttachManagedPolicyToPermissionSetRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({
      description:
        'The ARN of the <a>PermissionSet</a> that the managed policy should be attached to.',
    }),
  ]),
  ManagedPolicyArn: Type.Intersect([
    ManagedPolicyArnSchema,
    Type.Any({ description: 'The AWS managed policy ARN to be attached to a permission set.' }),
  ]),
})

export type AttachManagedPolicyToPermissionSetRequest = Static<
  typeof AttachManagedPolicyToPermissionSetRequestSchema
>

export const StatusValuesSchema = Type.Union([
  Type.Literal('IN_PROGRESS'),
  Type.Literal('FAILED'),
  Type.Literal('SUCCEEDED'),
])

export type StatusValues = Static<typeof StatusValuesSchema>

export const UUIdSchema = Type.String({
  pattern: '\\b[0-9a-f]{8}\\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\\b[0-9a-f]{12}\\b',
  minLength: 36,
  maxLength: 36,
})

export type UUId = Static<typeof UUIdSchema>

export const ReasonSchema = Type.String({ pattern: '[\\p{L}\\p{M}\\p{Z}\\p{S}\\p{N}\\p{P}]*' })

export type Reason = Static<typeof ReasonSchema>

export const TargetIdSchema = Type.String({ pattern: '\\d{12}', minLength: 12, maxLength: 12 })

export type TargetId = Static<typeof TargetIdSchema>

export const TargetTypeSchema = Type.Literal('AWS_ACCOUNT')

export type TargetType = Static<typeof TargetTypeSchema>

export const PrincipalTypeSchema = Type.Union([Type.Literal('USER'), Type.Literal('GROUP')])

export type PrincipalType = Static<typeof PrincipalTypeSchema>

export const PrincipalIdSchema = Type.String({
  pattern:
    '^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$',
  minLength: 1,
  maxLength: 47,
})

export type PrincipalId = Static<typeof PrincipalIdSchema>

export const DateSchema = Type.String({ format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const AccountAssignmentOperationStatusSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusValuesSchema,
        Type.Any({ description: 'The status of the permission set provisioning process.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        UUIdSchema,
        Type.Any({
          description:
            'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        ReasonSchema,
        Type.Any({
          description:
            'The message that contains an error or exception in case of an operation failure.',
        }),
      ]),
    ),
    TargetId: Type.Optional(
      Type.Intersect([
        TargetIdSchema,
        Type.Any({
          description:
            'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
        }),
      ]),
    ),
    TargetType: Type.Optional(
      Type.Intersect([
        TargetTypeSchema,
        Type.Any({ description: 'The entity type for which the assignment will be created.' }),
      ]),
    ),
    PermissionSetArn: Type.Optional(
      Type.Intersect([
        PermissionSetArnSchema,
        Type.Any({
          description:
            'The ARN of the permission set. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        }),
      ]),
    ),
    PrincipalType: Type.Optional(
      Type.Intersect([
        PrincipalTypeSchema,
        Type.Any({ description: 'The entity type for which the assignment will be created.' }),
      ]),
    ),
    PrincipalId: Type.Optional(
      Type.Intersect([
        PrincipalIdSchema,
        Type.Any({
          description:
            'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date that the permission set was created.' }),
      ]),
    ),
  },
  {
    description:
      'The status of the creation or deletion operation of an assignment that a principal needs to access an account.',
  },
)

export type AccountAssignmentOperationStatus = Static<typeof AccountAssignmentOperationStatusSchema>

export const CreateAccountAssignmentResponseSchema = Type.Object({
  AccountAssignmentCreationStatus: Type.Optional(
    Type.Intersect([
      AccountAssignmentOperationStatusSchema,
      Type.Any({ description: 'The status object for the account assignment creation operation.' }),
    ]),
  ),
})

export type CreateAccountAssignmentResponse = Static<typeof CreateAccountAssignmentResponseSchema>

export const CreateAccountAssignmentRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  TargetId: Type.Intersect([
    TargetIdSchema,
    Type.Any({
      description:
        'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
    }),
  ]),
  TargetType: Type.Intersect([
    TargetTypeSchema,
    Type.Any({ description: 'The entity type for which the assignment will be created.' }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({
      description:
        'The ARN of the permission set that the admin wants to grant the principal access to.',
    }),
  ]),
  PrincipalType: Type.Intersect([
    PrincipalTypeSchema,
    Type.Any({ description: 'The entity type for which the assignment will be created.' }),
  ]),
  PrincipalId: Type.Intersect([
    PrincipalIdSchema,
    Type.Any({
      description:
        'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
    }),
  ]),
})

export type CreateAccountAssignmentRequest = Static<typeof CreateAccountAssignmentRequestSchema>

export const CreateInstanceAccessControlAttributeConfigurationResponseSchema = Type.Object({})

export type CreateInstanceAccessControlAttributeConfigurationResponse = Static<
  typeof CreateInstanceAccessControlAttributeConfigurationResponseSchema
>

export const AccessControlAttributeKeySchema = Type.String({
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@]+',
  minLength: 1,
  maxLength: 128,
})

export type AccessControlAttributeKey = Static<typeof AccessControlAttributeKeySchema>

export const AccessControlAttributeValueSourceSchema = Type.String({
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@\\[\\]\\{\\}\\$\\\\"]*',
  minLength: 0,
  maxLength: 256,
})

export type AccessControlAttributeValueSource = Static<
  typeof AccessControlAttributeValueSourceSchema
>

export const AccessControlAttributeValueSourceListSchema = Type.Array(
  AccessControlAttributeValueSourceSchema,
  { minItems: 1, maxItems: 1 },
)

export type AccessControlAttributeValueSourceList = Static<
  typeof AccessControlAttributeValueSourceListSchema
>

export const AccessControlAttributeValueSchema = Type.Object(
  {
    Source: Type.Intersect([
      AccessControlAttributeValueSourceListSchema,
      Type.Any({
        description:
          'The identity source to use when mapping a specified attribute to IAM Identity Center.',
      }),
    ]),
  },
  {
    description:
      'The value used for mapping a specified attribute to an identity source. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/attributemappingsconcept.html">Attribute mappings</a> in the <i>IAM Identity Center User Guide</i>.',
  },
)

export type AccessControlAttributeValue = Static<typeof AccessControlAttributeValueSchema>

export const AccessControlAttributeSchema = Type.Object(
  {
    Key: Type.Intersect([
      AccessControlAttributeKeySchema,
      Type.Any({
        description:
          'The name of the attribute associated with your identities in your identity source. This is used to map a specified attribute in your identity source with an attribute in IAM Identity Center.',
      }),
    ]),
    Value: Type.Intersect([
      AccessControlAttributeValueSchema,
      Type.Any({
        description: 'The value used for mapping a specified attribute to an identity source.',
      }),
    ]),
  },
  {
    description:
      'These are IAM Identity Center identity store attributes that you can configure for use in attributes-based access control (ABAC). You can create permissions policies that determine who can access your AWS resources based upon the configured attribute values. When you enable ABAC and specify <code>AccessControlAttributes</code>, IAM Identity Center passes the attribute values of the authenticated user into IAM for use in policy evaluation.',
  },
)

export type AccessControlAttribute = Static<typeof AccessControlAttributeSchema>

export const AccessControlAttributeListSchema = Type.Array(AccessControlAttributeSchema, {
  minItems: 0,
  maxItems: 50,
})

export type AccessControlAttributeList = Static<typeof AccessControlAttributeListSchema>

export const InstanceAccessControlAttributeConfigurationSchema = Type.Object(
  {
    AccessControlAttributes: Type.Intersect([
      AccessControlAttributeListSchema,
      Type.Any({
        description:
          'Lists the attributes that are configured for ABAC in the specified IAM Identity Center instance.',
      }),
    ]),
  },
  {
    description:
      'Specifies the attributes to add to your attribute-based access control (ABAC) configuration.',
  },
)

export type InstanceAccessControlAttributeConfiguration = Static<
  typeof InstanceAccessControlAttributeConfigurationSchema
>

export const CreateInstanceAccessControlAttributeConfigurationRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed.',
    }),
  ]),
  InstanceAccessControlAttributeConfiguration: Type.Intersect([
    InstanceAccessControlAttributeConfigurationSchema,
    Type.Any({
      description:
        'Specifies the IAM Identity Center identity store attributes to add to your ABAC configuration. When using an external identity provider as an identity source, you can pass attributes through the SAML assertion. Doing so provides an alternative to configuring attributes from the IAM Identity Center identity store. If a SAML assertion passes any of these attributes, IAM Identity Center will replace the attribute value with the value from the IAM Identity Center identity store.',
    }),
  ]),
})

export type CreateInstanceAccessControlAttributeConfigurationRequest = Static<
  typeof CreateInstanceAccessControlAttributeConfigurationRequestSchema
>

export const PermissionSetNameSchema = Type.String({
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 32,
})

export type PermissionSetName = Static<typeof PermissionSetNameSchema>

export const PermissionSetDescriptionSchema = Type.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A0-\\u00FF]*',
  minLength: 1,
  maxLength: 700,
})

export type PermissionSetDescription = Static<typeof PermissionSetDescriptionSchema>

export const DurationSchema = Type.String({
  pattern:
    '^(-?)P(?=\\d|T\\d)(?:(\\d+)Y)?(?:(\\d+)M)?(?:(\\d+)([DW]))?(?:T(?:(\\d+)H)?(?:(\\d+)M)?(?:(\\d+(?:\\.\\d+)?)S)?)?$',
  minLength: 1,
  maxLength: 100,
})

export type Duration = Static<typeof DurationSchema>

export const RelayStateSchema = Type.String({
  pattern: '[a-zA-Z0-9&$@#\\\\\\/%?=~\\-_\'"|!:,.;*+\\[\\]\\ \\(\\)\\{\\}]+',
  minLength: 1,
  maxLength: 240,
})

export type RelayState = Static<typeof RelayStateSchema>

export const PermissionSetSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        PermissionSetNameSchema,
        Type.Any({ description: 'The name of the permission set.' }),
      ]),
    ),
    PermissionSetArn: Type.Optional(
      Type.Intersect([
        PermissionSetArnSchema,
        Type.Any({
          description:
            'The ARN of the permission set. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        PermissionSetDescriptionSchema,
        Type.Any({ description: 'The description of the <a>PermissionSet</a>.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date that the permission set was created.' }),
      ]),
    ),
    SessionDuration: Type.Optional(
      Type.Intersect([
        DurationSchema,
        Type.Any({
          description:
            'The length of time that the application user sessions are valid for in the ISO-8601 standard.',
        }),
      ]),
    ),
    RelayState: Type.Optional(
      Type.Intersect([
        RelayStateSchema,
        Type.Any({
          description:
            'Used to redirect users within the application during the federation authentication process.',
        }),
      ]),
    ),
  },
  { description: 'An entity that contains IAM policies.' },
)

export type PermissionSet = Static<typeof PermissionSetSchema>

export const CreatePermissionSetResponseSchema = Type.Object({
  PermissionSet: Type.Optional(
    Type.Intersect([
      PermissionSetSchema,
      Type.Any({ description: 'Defines the level of access on an AWS account.' }),
    ]),
  ),
})

export type CreatePermissionSetResponse = Static<typeof CreatePermissionSetResponseSchema>

export const TagKeySchema = Type.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The key for the tag.' })]),
    Value: Type.Intersect([TagValueSchema, Type.Any({ description: 'The value of the tag.' })]),
  },
  {
    description:
      'A set of key-value pairs that are used to manage the resource. Tags can only be applied to permission sets and cannot be applied to corresponding roles that IAM Identity Center creates in AWS accounts.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { minItems: 0, maxItems: 50 })

export type TagList = Static<typeof TagListSchema>

export const CreatePermissionSetRequestSchema = Type.Object({
  Name: Type.Intersect([
    PermissionSetNameSchema,
    Type.Any({ description: 'The name of the <a>PermissionSet</a>.' }),
  ]),
  Description: Type.Optional(
    Type.Intersect([
      PermissionSetDescriptionSchema,
      Type.Any({ description: 'The description of the <a>PermissionSet</a>.' }),
    ]),
  ),
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  SessionDuration: Type.Optional(
    Type.Intersect([
      DurationSchema,
      Type.Any({
        description:
          'The length of time that the application user sessions are valid in the ISO-8601 standard.',
      }),
    ]),
  ),
  RelayState: Type.Optional(
    Type.Intersect([
      RelayStateSchema,
      Type.Any({
        description:
          'Used to redirect users within the application during the federation authentication process.',
      }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags to attach to the new <a>PermissionSet</a>.' }),
    ]),
  ),
})

export type CreatePermissionSetRequest = Static<typeof CreatePermissionSetRequestSchema>

export const DeleteAccountAssignmentResponseSchema = Type.Object({
  AccountAssignmentDeletionStatus: Type.Optional(
    Type.Intersect([
      AccountAssignmentOperationStatusSchema,
      Type.Any({ description: 'The status object for the account assignment deletion operation.' }),
    ]),
  ),
})

export type DeleteAccountAssignmentResponse = Static<typeof DeleteAccountAssignmentResponseSchema>

export const DeleteAccountAssignmentRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  TargetId: Type.Intersect([
    TargetIdSchema,
    Type.Any({
      description:
        'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
    }),
  ]),
  TargetType: Type.Intersect([
    TargetTypeSchema,
    Type.Any({ description: 'The entity type for which the assignment will be deleted.' }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({ description: 'The ARN of the permission set that will be used to remove access.' }),
  ]),
  PrincipalType: Type.Intersect([
    PrincipalTypeSchema,
    Type.Any({ description: 'The entity type for which the assignment will be deleted.' }),
  ]),
  PrincipalId: Type.Intersect([
    PrincipalIdSchema,
    Type.Any({
      description:
        'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
    }),
  ]),
})

export type DeleteAccountAssignmentRequest = Static<typeof DeleteAccountAssignmentRequestSchema>

export const DeleteInlinePolicyFromPermissionSetResponseSchema = Type.Object({})

export type DeleteInlinePolicyFromPermissionSetResponse = Static<
  typeof DeleteInlinePolicyFromPermissionSetResponseSchema
>

export const DeleteInlinePolicyFromPermissionSetRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({ description: 'The ARN of the permission set that will be used to remove access.' }),
  ]),
})

export type DeleteInlinePolicyFromPermissionSetRequest = Static<
  typeof DeleteInlinePolicyFromPermissionSetRequestSchema
>

export const DeleteInstanceAccessControlAttributeConfigurationResponseSchema = Type.Object({})

export type DeleteInstanceAccessControlAttributeConfigurationResponse = Static<
  typeof DeleteInstanceAccessControlAttributeConfigurationResponseSchema
>

export const DeleteInstanceAccessControlAttributeConfigurationRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed.',
    }),
  ]),
})

export type DeleteInstanceAccessControlAttributeConfigurationRequest = Static<
  typeof DeleteInstanceAccessControlAttributeConfigurationRequestSchema
>

export const DeletePermissionSetResponseSchema = Type.Object({})

export type DeletePermissionSetResponse = Static<typeof DeletePermissionSetResponseSchema>

export const DeletePermissionSetRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({ description: 'The ARN of the permission set that should be deleted.' }),
  ]),
})

export type DeletePermissionSetRequest = Static<typeof DeletePermissionSetRequestSchema>

export const DeletePermissionsBoundaryFromPermissionSetResponseSchema = Type.Object({})

export type DeletePermissionsBoundaryFromPermissionSetResponse = Static<
  typeof DeletePermissionsBoundaryFromPermissionSetResponseSchema
>

export const DeletePermissionsBoundaryFromPermissionSetRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
    }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({ description: 'The ARN of the <code>PermissionSet</code>.' }),
  ]),
})

export type DeletePermissionsBoundaryFromPermissionSetRequest = Static<
  typeof DeletePermissionsBoundaryFromPermissionSetRequestSchema
>

export const DescribeAccountAssignmentCreationStatusResponseSchema = Type.Object({
  AccountAssignmentCreationStatus: Type.Optional(
    Type.Intersect([
      AccountAssignmentOperationStatusSchema,
      Type.Any({ description: 'The status object for the account assignment creation operation.' }),
    ]),
  ),
})

export type DescribeAccountAssignmentCreationStatusResponse = Static<
  typeof DescribeAccountAssignmentCreationStatusResponseSchema
>

export const DescribeAccountAssignmentCreationStatusRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  AccountAssignmentCreationRequestId: Type.Intersect([
    UUIdSchema,
    Type.Any({
      description: 'The identifier that is used to track the request operation progress.',
    }),
  ]),
})

export type DescribeAccountAssignmentCreationStatusRequest = Static<
  typeof DescribeAccountAssignmentCreationStatusRequestSchema
>

export const DescribeAccountAssignmentDeletionStatusResponseSchema = Type.Object({
  AccountAssignmentDeletionStatus: Type.Optional(
    Type.Intersect([
      AccountAssignmentOperationStatusSchema,
      Type.Any({ description: 'The status object for the account assignment deletion operation.' }),
    ]),
  ),
})

export type DescribeAccountAssignmentDeletionStatusResponse = Static<
  typeof DescribeAccountAssignmentDeletionStatusResponseSchema
>

export const DescribeAccountAssignmentDeletionStatusRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  AccountAssignmentDeletionRequestId: Type.Intersect([
    UUIdSchema,
    Type.Any({
      description: 'The identifier that is used to track the request operation progress.',
    }),
  ]),
})

export type DescribeAccountAssignmentDeletionStatusRequest = Static<
  typeof DescribeAccountAssignmentDeletionStatusRequestSchema
>

export const InstanceAccessControlAttributeConfigurationStatusSchema = Type.Union([
  Type.Literal('ENABLED'),
  Type.Literal('CREATION_IN_PROGRESS'),
  Type.Literal('CREATION_FAILED'),
])

export type InstanceAccessControlAttributeConfigurationStatus = Static<
  typeof InstanceAccessControlAttributeConfigurationStatusSchema
>

export const InstanceAccessControlAttributeConfigurationStatusReasonSchema = Type.String()

export type InstanceAccessControlAttributeConfigurationStatusReason = Static<
  typeof InstanceAccessControlAttributeConfigurationStatusReasonSchema
>

export const DescribeInstanceAccessControlAttributeConfigurationResponseSchema = Type.Object({
  Status: Type.Optional(
    Type.Intersect([
      InstanceAccessControlAttributeConfigurationStatusSchema,
      Type.Any({ description: 'The status of the attribute configuration process.' }),
    ]),
  ),
  StatusReason: Type.Optional(
    Type.Intersect([
      InstanceAccessControlAttributeConfigurationStatusReasonSchema,
      Type.Any({
        description: 'Provides more details about the current status of the specified attribute.',
      }),
    ]),
  ),
  InstanceAccessControlAttributeConfiguration: Type.Optional(
    Type.Intersect([
      InstanceAccessControlAttributeConfigurationSchema,
      Type.Any({
        description:
          'Gets the list of IAM Identity Center identity store attributes that have been added to your ABAC configuration.',
      }),
    ]),
  ),
})

export type DescribeInstanceAccessControlAttributeConfigurationResponse = Static<
  typeof DescribeInstanceAccessControlAttributeConfigurationResponseSchema
>

export const DescribeInstanceAccessControlAttributeConfigurationRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed.',
    }),
  ]),
})

export type DescribeInstanceAccessControlAttributeConfigurationRequest = Static<
  typeof DescribeInstanceAccessControlAttributeConfigurationRequestSchema
>

export const DescribePermissionSetResponseSchema = Type.Object({
  PermissionSet: Type.Optional(
    Type.Intersect([
      PermissionSetSchema,
      Type.Any({ description: 'Describes the level of access on an AWS account.' }),
    ]),
  ),
})

export type DescribePermissionSetResponse = Static<typeof DescribePermissionSetResponseSchema>

export const DescribePermissionSetRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({ description: 'The ARN of the permission set. ' }),
  ]),
})

export type DescribePermissionSetRequest = Static<typeof DescribePermissionSetRequestSchema>

export const AccountIdSchema = Type.String({ pattern: '\\d{12}', minLength: 12, maxLength: 12 })

export type AccountId = Static<typeof AccountIdSchema>

export const PermissionSetProvisioningStatusSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusValuesSchema,
        Type.Any({ description: 'The status of the permission set provisioning process.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        UUIdSchema,
        Type.Any({
          description:
            'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
        }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The identifier of the AWS account from which to list the assignments.',
        }),
      ]),
    ),
    PermissionSetArn: Type.Optional(
      Type.Intersect([
        PermissionSetArnSchema,
        Type.Any({
          description:
            'The ARN of the permission set that is being provisioned. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        ReasonSchema,
        Type.Any({
          description:
            'The message that contains an error or exception in case of an operation failure.',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date that the permission set was created.' }),
      ]),
    ),
  },
  {
    description:
      'A structure that is used to provide the status of the provisioning operation for a specified permission set.',
  },
)

export type PermissionSetProvisioningStatus = Static<typeof PermissionSetProvisioningStatusSchema>

export const DescribePermissionSetProvisioningStatusResponseSchema = Type.Object({
  PermissionSetProvisioningStatus: Type.Optional(
    Type.Intersect([
      PermissionSetProvisioningStatusSchema,
      Type.Any({ description: 'The status object for the permission set provisioning operation.' }),
    ]),
  ),
})

export type DescribePermissionSetProvisioningStatusResponse = Static<
  typeof DescribePermissionSetProvisioningStatusResponseSchema
>

export const DescribePermissionSetProvisioningStatusRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  ProvisionPermissionSetRequestId: Type.Intersect([
    UUIdSchema,
    Type.Any({
      description:
        'The identifier that is provided by the <a>ProvisionPermissionSet</a> call to retrieve the current status of the provisioning workflow.',
    }),
  ]),
})

export type DescribePermissionSetProvisioningStatusRequest = Static<
  typeof DescribePermissionSetProvisioningStatusRequestSchema
>

export const DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema = Type.Object({})

export type DetachCustomerManagedPolicyReferenceFromPermissionSetResponse = Static<
  typeof DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema
>

export const DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
    }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({ description: 'The ARN of the <code>PermissionSet</code>.' }),
  ]),
  CustomerManagedPolicyReference: Type.Intersect([
    CustomerManagedPolicyReferenceSchema,
    Type.Any({
      description:
        'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
    }),
  ]),
})

export type DetachCustomerManagedPolicyReferenceFromPermissionSetRequest = Static<
  typeof DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema
>

export const DetachManagedPolicyFromPermissionSetResponseSchema = Type.Object({})

export type DetachManagedPolicyFromPermissionSetResponse = Static<
  typeof DetachManagedPolicyFromPermissionSetResponseSchema
>

export const DetachManagedPolicyFromPermissionSetRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({
      description: 'The ARN of the <a>PermissionSet</a> from which the policy should be detached.',
    }),
  ]),
  ManagedPolicyArn: Type.Intersect([
    ManagedPolicyArnSchema,
    Type.Any({ description: 'The AWS managed policy ARN to be detached from a permission set.' }),
  ]),
})

export type DetachManagedPolicyFromPermissionSetRequest = Static<
  typeof DetachManagedPolicyFromPermissionSetRequestSchema
>

export const PermissionSetPolicyDocumentSchema = Type.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 10240,
})

export type PermissionSetPolicyDocument = Static<typeof PermissionSetPolicyDocumentSchema>

export const GetInlinePolicyForPermissionSetResponseSchema = Type.Object({
  InlinePolicy: Type.Optional(
    Type.Intersect([
      PermissionSetPolicyDocumentSchema,
      Type.Any({ description: 'The inline policy that is attached to the permission set.' }),
    ]),
  ),
})

export type GetInlinePolicyForPermissionSetResponse = Static<
  typeof GetInlinePolicyForPermissionSetResponseSchema
>

export const GetInlinePolicyForPermissionSetRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({ description: 'The ARN of the permission set.' }),
  ]),
})

export type GetInlinePolicyForPermissionSetRequest = Static<
  typeof GetInlinePolicyForPermissionSetRequestSchema
>

export const PermissionsBoundarySchema = Type.Object(
  {
    CustomerManagedPolicyReference: Type.Optional(
      Type.Intersect([
        CustomerManagedPolicyReferenceSchema,
        Type.Any({
          description:
            'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
        }),
      ]),
    ),
    ManagedPolicyArn: Type.Optional(
      Type.Intersect([
        ManagedPolicyArnSchema,
        Type.Any({
          description:
            'The AWS managed policy ARN that you want to attach to a permission set as a permissions boundary.',
        }),
      ]),
    ),
  },
  {
    description:
      '<p>Specifies the configuration of the AWS managed or customer managed policy that you want to set as a permissions boundary. Specify either <code>CustomerManagedPolicyReference</code> to use the name and path of a customer managed policy, or <code>ManagedPolicyArn</code> to use the ARN of an AWS managed policy. A permissions boundary represents the maximum permissions that any policy can grant your role. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <important> <p>Policies used as permissions boundaries don\'t provide permissions. You must also attach an IAM policy to the role. To learn how the effective permissions for a role are evaluated, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html">IAM JSON policy evaluation logic</a> in the <i>IAM User Guide</i>.</p> </important>',
  },
)

export type PermissionsBoundary = Static<typeof PermissionsBoundarySchema>

export const GetPermissionsBoundaryForPermissionSetResponseSchema = Type.Object({
  PermissionsBoundary: Type.Optional(
    Type.Intersect([
      PermissionsBoundarySchema,
      Type.Any({
        description: 'The permissions boundary attached to the specified permission set.',
      }),
    ]),
  ),
})

export type GetPermissionsBoundaryForPermissionSetResponse = Static<
  typeof GetPermissionsBoundaryForPermissionSetResponseSchema
>

export const GetPermissionsBoundaryForPermissionSetRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
    }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({ description: 'The ARN of the <code>PermissionSet</code>.' }),
  ]),
})

export type GetPermissionsBoundaryForPermissionSetRequest = Static<
  typeof GetPermissionsBoundaryForPermissionSetRequestSchema
>

export const AccountAssignmentOperationStatusMetadataSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusValuesSchema,
        Type.Any({ description: 'The status of the permission set provisioning process.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        UUIdSchema,
        Type.Any({
          description:
            'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date that the permission set was created.' }),
      ]),
    ),
  },
  { description: 'Provides information about the <a>AccountAssignment</a> creation request.' },
)

export type AccountAssignmentOperationStatusMetadata = Static<
  typeof AccountAssignmentOperationStatusMetadataSchema
>

export const AccountAssignmentOperationStatusListSchema = Type.Array(
  AccountAssignmentOperationStatusMetadataSchema,
)

export type AccountAssignmentOperationStatusList = Static<
  typeof AccountAssignmentOperationStatusListSchema
>

export const TokenSchema = Type.String({ pattern: '^[-a-zA-Z0-9+=/_]*', maxLength: 2048 })

export type Token = Static<typeof TokenSchema>

export const ListAccountAssignmentCreationStatusResponseSchema = Type.Object({
  AccountAssignmentsCreationStatus: Type.Optional(
    Type.Intersect([
      AccountAssignmentOperationStatusListSchema,
      Type.Any({ description: 'The status object for the account assignment creation operation.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
})

export type ListAccountAssignmentCreationStatusResponse = Static<
  typeof ListAccountAssignmentCreationStatusResponseSchema
>

export const MaxResultsSchema = Type.Integer({ minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const OperationStatusFilterSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusValuesSchema,
        Type.Any({
          description: 'Filters the list operations result based on the status attribute.',
        }),
      ]),
    ),
  },
  { description: 'Filters he operation status list based on the passed attribute value.' },
)

export type OperationStatusFilter = Static<typeof OperationStatusFilterSchema>

export const ListAccountAssignmentCreationStatusRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum number of results to display for the assignment.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
  Filter: Type.Optional(
    Type.Intersect([
      OperationStatusFilterSchema,
      Type.Any({ description: 'Filters results based on the passed attribute value.' }),
    ]),
  ),
})

export type ListAccountAssignmentCreationStatusRequest = Static<
  typeof ListAccountAssignmentCreationStatusRequestSchema
>

export const ListAccountAssignmentDeletionStatusResponseSchema = Type.Object({
  AccountAssignmentsDeletionStatus: Type.Optional(
    Type.Intersect([
      AccountAssignmentOperationStatusListSchema,
      Type.Any({ description: 'The status object for the account assignment deletion operation.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
})

export type ListAccountAssignmentDeletionStatusResponse = Static<
  typeof ListAccountAssignmentDeletionStatusResponseSchema
>

export const ListAccountAssignmentDeletionStatusRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum number of results to display for the assignment.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
  Filter: Type.Optional(
    Type.Intersect([
      OperationStatusFilterSchema,
      Type.Any({ description: 'Filters results based on the passed attribute value.' }),
    ]),
  ),
})

export type ListAccountAssignmentDeletionStatusRequest = Static<
  typeof ListAccountAssignmentDeletionStatusRequestSchema
>

export const AccountAssignmentSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The identifier of the AWS account.' }),
      ]),
    ),
    PermissionSetArn: Type.Optional(
      Type.Intersect([
        PermissionSetArnSchema,
        Type.Any({
          description:
            'The ARN of the permission set. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        }),
      ]),
    ),
    PrincipalType: Type.Optional(
      Type.Intersect([
        PrincipalTypeSchema,
        Type.Any({ description: 'The entity type for which the assignment will be created.' }),
      ]),
    ),
    PrincipalId: Type.Optional(
      Type.Intersect([
        PrincipalIdSchema,
        Type.Any({
          description:
            'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
        }),
      ]),
    ),
  },
  {
    description:
      "<p>The assignment that indicates a principal's limited access to a specified AWS account with a specified permission set.</p> <note> <p>The term <i>principal</i> here refers to a user or group that is defined in IAM Identity Center.</p> </note>",
  },
)

export type AccountAssignment = Static<typeof AccountAssignmentSchema>

export const AccountAssignmentListSchema = Type.Array(AccountAssignmentSchema)

export type AccountAssignmentList = Static<typeof AccountAssignmentListSchema>

export const ListAccountAssignmentsResponseSchema = Type.Object({
  AccountAssignments: Type.Optional(
    Type.Intersect([
      AccountAssignmentListSchema,
      Type.Any({
        description: 'The list of assignments that match the input AWS account and permission set.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
})

export type ListAccountAssignmentsResponse = Static<typeof ListAccountAssignmentsResponseSchema>

export const ListAccountAssignmentsRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  AccountId: Type.Intersect([
    TargetIdSchema,
    Type.Any({
      description: 'The identifier of the AWS account from which to list the assignments.',
    }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({ description: 'The ARN of the permission set from which to list assignments.' }),
  ]),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum number of results to display for the assignment.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
})

export type ListAccountAssignmentsRequest = Static<typeof ListAccountAssignmentsRequestSchema>

export const AccountListSchema = Type.Array(AccountIdSchema)

export type AccountList = Static<typeof AccountListSchema>

export const ListAccountsForProvisionedPermissionSetResponseSchema = Type.Object({
  AccountIds: Type.Optional(
    Type.Intersect([
      AccountListSchema,
      Type.Any({ description: 'The list of AWS <code>AccountIds</code>.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
})

export type ListAccountsForProvisionedPermissionSetResponse = Static<
  typeof ListAccountsForProvisionedPermissionSetResponseSchema
>

export const ProvisioningStatusSchema = Type.Union([
  Type.Literal('LATEST_PERMISSION_SET_PROVISIONED'),
  Type.Literal('LATEST_PERMISSION_SET_NOT_PROVISIONED'),
])

export type ProvisioningStatus = Static<typeof ProvisioningStatusSchema>

export const ListAccountsForProvisionedPermissionSetRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({
      description:
        'The ARN of the <a>PermissionSet</a> from which the associated AWS accounts will be listed.',
    }),
  ]),
  ProvisioningStatus: Type.Optional(
    Type.Intersect([
      ProvisioningStatusSchema,
      Type.Any({ description: 'The permission set provisioning status for an AWS account.' }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description: 'The maximum number of results to display for the <a>PermissionSet</a>.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
})

export type ListAccountsForProvisionedPermissionSetRequest = Static<
  typeof ListAccountsForProvisionedPermissionSetRequestSchema
>

export const CustomerManagedPolicyReferenceListSchema = Type.Array(
  CustomerManagedPolicyReferenceSchema,
)

export type CustomerManagedPolicyReferenceList = Static<
  typeof CustomerManagedPolicyReferenceListSchema
>

export const ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema = Type.Object({
  CustomerManagedPolicyReferences: Type.Optional(
    Type.Intersect([
      CustomerManagedPolicyReferenceListSchema,
      Type.Any({
        description:
          'Specifies the names and paths of the customer managed policies that you have attached to your permission set.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
})

export type ListCustomerManagedPolicyReferencesInPermissionSetResponse = Static<
  typeof ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema
>

export const ListCustomerManagedPolicyReferencesInPermissionSetRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
    }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({ description: 'The ARN of the <code>PermissionSet</code>. ' }),
  ]),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum number of results to display for the list call.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
})

export type ListCustomerManagedPolicyReferencesInPermissionSetRequest = Static<
  typeof ListCustomerManagedPolicyReferencesInPermissionSetRequestSchema
>

export const IdSchema = Type.String({ pattern: '^[a-zA-Z0-9-]*', minLength: 1, maxLength: 64 })

export type Id = Static<typeof IdSchema>

export const InstanceMetadataSchema = Type.Object(
  {
    InstanceArn: Type.Optional(
      Type.Intersect([
        InstanceArnSchema,
        Type.Any({
          description:
            'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        }),
      ]),
    ),
    IdentityStoreId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of the identity store that is connected to the IAM Identity Center instance.',
        }),
      ]),
    ),
  },
  { description: 'Provides information about the IAM Identity Center instance.' },
)

export type InstanceMetadata = Static<typeof InstanceMetadataSchema>

export const InstanceListSchema = Type.Array(InstanceMetadataSchema)

export type InstanceList = Static<typeof InstanceListSchema>

export const ListInstancesResponseSchema = Type.Object({
  Instances: Type.Optional(
    Type.Intersect([
      InstanceListSchema,
      Type.Any({
        description: 'Lists the IAM Identity Center instances that the caller has access to.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
})

export type ListInstancesResponse = Static<typeof ListInstancesResponseSchema>

export const ListInstancesRequestSchema = Type.Object({
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum number of results to display for the instance.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
})

export type ListInstancesRequest = Static<typeof ListInstancesRequestSchema>

export const NameSchema = Type.String({ minLength: 1, maxLength: 100 })

export type Name = Static<typeof NameSchema>

export const AttachedManagedPolicySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the AWS managed policy.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ManagedPolicyArnSchema,
        Type.Any({
          description:
            'The ARN of the AWS managed policy. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        }),
      ]),
    ),
  },
  { description: 'A structure that stores the details of the AWS managed policy.' },
)

export type AttachedManagedPolicy = Static<typeof AttachedManagedPolicySchema>

export const AttachedManagedPolicyListSchema = Type.Array(AttachedManagedPolicySchema)

export type AttachedManagedPolicyList = Static<typeof AttachedManagedPolicyListSchema>

export const ListManagedPoliciesInPermissionSetResponseSchema = Type.Object({
  AttachedManagedPolicies: Type.Optional(
    Type.Intersect([
      AttachedManagedPolicyListSchema,
      Type.Any({ description: 'An array of the <a>AttachedManagedPolicy</a> data type object.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
})

export type ListManagedPoliciesInPermissionSetResponse = Static<
  typeof ListManagedPoliciesInPermissionSetResponseSchema
>

export const ListManagedPoliciesInPermissionSetRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({
      description: 'The ARN of the <a>PermissionSet</a> whose managed policies will be listed.',
    }),
  ]),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description: 'The maximum number of results to display for the <a>PermissionSet</a>.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
})

export type ListManagedPoliciesInPermissionSetRequest = Static<
  typeof ListManagedPoliciesInPermissionSetRequestSchema
>

export const PermissionSetProvisioningStatusMetadataSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusValuesSchema,
        Type.Any({ description: 'The status of the permission set provisioning process.' }),
      ]),
    ),
    RequestId: Type.Optional(
      Type.Intersect([
        UUIdSchema,
        Type.Any({
          description:
            'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date that the permission set was created.' }),
      ]),
    ),
  },
  { description: 'Provides information about the permission set provisioning status.' },
)

export type PermissionSetProvisioningStatusMetadata = Static<
  typeof PermissionSetProvisioningStatusMetadataSchema
>

export const PermissionSetProvisioningStatusListSchema = Type.Array(
  PermissionSetProvisioningStatusMetadataSchema,
)

export type PermissionSetProvisioningStatusList = Static<
  typeof PermissionSetProvisioningStatusListSchema
>

export const ListPermissionSetProvisioningStatusResponseSchema = Type.Object({
  PermissionSetsProvisioningStatus: Type.Optional(
    Type.Intersect([
      PermissionSetProvisioningStatusListSchema,
      Type.Any({ description: 'The status object for the permission set provisioning operation.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
})

export type ListPermissionSetProvisioningStatusResponse = Static<
  typeof ListPermissionSetProvisioningStatusResponseSchema
>

export const ListPermissionSetProvisioningStatusRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum number of results to display for the assignment.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
  Filter: Type.Optional(
    Type.Intersect([
      OperationStatusFilterSchema,
      Type.Any({ description: 'Filters results based on the passed attribute value.' }),
    ]),
  ),
})

export type ListPermissionSetProvisioningStatusRequest = Static<
  typeof ListPermissionSetProvisioningStatusRequestSchema
>

export const PermissionSetListSchema = Type.Array(PermissionSetArnSchema)

export type PermissionSetList = Static<typeof PermissionSetListSchema>

export const ListPermissionSetsResponseSchema = Type.Object({
  PermissionSets: Type.Optional(
    Type.Intersect([
      PermissionSetListSchema,
      Type.Any({ description: 'Defines the level of access on an AWS account.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
})

export type ListPermissionSetsResponse = Static<typeof ListPermissionSetsResponseSchema>

export const ListPermissionSetsRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum number of results to display for the assignment.' }),
    ]),
  ),
})

export type ListPermissionSetsRequest = Static<typeof ListPermissionSetsRequestSchema>

export const ListPermissionSetsProvisionedToAccountResponseSchema = Type.Object({
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
  PermissionSets: Type.Optional(
    Type.Intersect([
      PermissionSetListSchema,
      Type.Any({ description: 'Defines the level of access that an AWS account has.' }),
    ]),
  ),
})

export type ListPermissionSetsProvisionedToAccountResponse = Static<
  typeof ListPermissionSetsProvisionedToAccountResponseSchema
>

export const ListPermissionSetsProvisionedToAccountRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  AccountId: Type.Intersect([
    AccountIdSchema,
    Type.Any({
      description: 'The identifier of the AWS account from which to list the assignments.',
    }),
  ]),
  ProvisioningStatus: Type.Optional(
    Type.Intersect([
      ProvisioningStatusSchema,
      Type.Any({ description: 'The status object for the permission set provisioning operation.' }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum number of results to display for the assignment.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
})

export type ListPermissionSetsProvisionedToAccountRequest = Static<
  typeof ListPermissionSetsProvisionedToAccountRequestSchema
>

export const ListTagsForResourceResponseSchema = Type.Object({
  Tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'A set of key-value pairs that are used to manage the resource.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
})

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TaggableResourceArnSchema = Type.String({
  pattern:
    'arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::permissionSet/(sso)?ins-[a-zA-Z0-9-.]{16}/ps-[a-zA-Z0-9-./]{16}',
  minLength: 10,
  maxLength: 2048,
})

export type TaggableResourceArn = Static<typeof TaggableResourceArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  ResourceArn: Type.Intersect([
    TaggableResourceArnSchema,
    Type.Any({ description: 'The ARN of the resource with the tags to be listed.' }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      TokenSchema,
      Type.Any({
        description:
          'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
      }),
    ]),
  ),
})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ProvisionPermissionSetResponseSchema = Type.Object({
  PermissionSetProvisioningStatus: Type.Optional(
    Type.Intersect([
      PermissionSetProvisioningStatusSchema,
      Type.Any({ description: 'The status object for the permission set provisioning operation.' }),
    ]),
  ),
})

export type ProvisionPermissionSetResponse = Static<typeof ProvisionPermissionSetResponseSchema>

export const ProvisionTargetTypeSchema = Type.Union([
  Type.Literal('AWS_ACCOUNT'),
  Type.Literal('ALL_PROVISIONED_ACCOUNTS'),
])

export type ProvisionTargetType = Static<typeof ProvisionTargetTypeSchema>

export const ProvisionPermissionSetRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({ description: 'The ARN of the permission set.' }),
  ]),
  TargetId: Type.Optional(
    Type.Intersect([
      TargetIdSchema,
      Type.Any({
        description:
          'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
      }),
    ]),
  ),
  TargetType: Type.Intersect([
    ProvisionTargetTypeSchema,
    Type.Any({ description: 'The entity type for which the assignment will be created.' }),
  ]),
})

export type ProvisionPermissionSetRequest = Static<typeof ProvisionPermissionSetRequestSchema>

export const PutInlinePolicyToPermissionSetResponseSchema = Type.Object({})

export type PutInlinePolicyToPermissionSetResponse = Static<
  typeof PutInlinePolicyToPermissionSetResponseSchema
>

export const PutInlinePolicyToPermissionSetRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({ description: 'The ARN of the permission set.' }),
  ]),
  InlinePolicy: Type.Intersect([
    PermissionSetPolicyDocumentSchema,
    Type.Any({ description: 'The inline policy to attach to a <a>PermissionSet</a>.' }),
  ]),
})

export type PutInlinePolicyToPermissionSetRequest = Static<
  typeof PutInlinePolicyToPermissionSetRequestSchema
>

export const PutPermissionsBoundaryToPermissionSetResponseSchema = Type.Object({})

export type PutPermissionsBoundaryToPermissionSetResponse = Static<
  typeof PutPermissionsBoundaryToPermissionSetResponseSchema
>

export const PutPermissionsBoundaryToPermissionSetRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
    }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({ description: 'The ARN of the <code>PermissionSet</code>.' }),
  ]),
  PermissionsBoundary: Type.Intersect([
    PermissionsBoundarySchema,
    Type.Any({
      description:
        'The permissions boundary that you want to attach to a <code>PermissionSet</code>.',
    }),
  ]),
})

export type PutPermissionsBoundaryToPermissionSetRequest = Static<
  typeof PutPermissionsBoundaryToPermissionSetRequestSchema
>

export const TagResourceResponseSchema = Type.Object({})

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  ResourceArn: Type.Intersect([
    TaggableResourceArnSchema,
    Type.Any({ description: 'The ARN of the resource with the tags to be listed.' }),
  ]),
  Tags: Type.Intersect([
    TagListSchema,
    Type.Any({ description: 'A set of key-value pairs that are used to manage the resource.' }),
  ]),
})

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({})

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  ResourceArn: Type.Intersect([
    TaggableResourceArnSchema,
    Type.Any({ description: 'The ARN of the resource with the tags to be listed.' }),
  ]),
  TagKeys: Type.Intersect([
    TagKeyListSchema,
    Type.Any({ description: 'The keys of tags that are attached to the resource.' }),
  ]),
})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateInstanceAccessControlAttributeConfigurationResponseSchema = Type.Object({})

export type UpdateInstanceAccessControlAttributeConfigurationResponse = Static<
  typeof UpdateInstanceAccessControlAttributeConfigurationResponseSchema
>

export const UpdateInstanceAccessControlAttributeConfigurationRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed.',
    }),
  ]),
  InstanceAccessControlAttributeConfiguration: Type.Intersect([
    InstanceAccessControlAttributeConfigurationSchema,
    Type.Any({ description: 'Updates the attributes for your ABAC configuration.' }),
  ]),
})

export type UpdateInstanceAccessControlAttributeConfigurationRequest = Static<
  typeof UpdateInstanceAccessControlAttributeConfigurationRequestSchema
>

export const UpdatePermissionSetResponseSchema = Type.Object({})

export type UpdatePermissionSetResponse = Static<typeof UpdatePermissionSetResponseSchema>

export const UpdatePermissionSetRequestSchema = Type.Object({
  InstanceArn: Type.Intersect([
    InstanceArnSchema,
    Type.Any({
      description:
        'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
    }),
  ]),
  PermissionSetArn: Type.Intersect([
    PermissionSetArnSchema,
    Type.Any({ description: 'The ARN of the permission set.' }),
  ]),
  Description: Type.Optional(
    Type.Intersect([
      PermissionSetDescriptionSchema,
      Type.Any({ description: 'The description of the <a>PermissionSet</a>.' }),
    ]),
  ),
  SessionDuration: Type.Optional(
    Type.Intersect([
      DurationSchema,
      Type.Any({
        description:
          'The length of time that the application user sessions are valid for in the ISO-8601 standard.',
      }),
    ]),
  ),
  RelayState: Type.Optional(
    Type.Intersect([
      RelayStateSchema,
      Type.Any({
        description:
          'Used to redirect users within the application during the federation authentication process.',
      }),
    ]),
  ),
})

export type UpdatePermissionSetRequest = Static<typeof UpdatePermissionSetRequestSchema>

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
