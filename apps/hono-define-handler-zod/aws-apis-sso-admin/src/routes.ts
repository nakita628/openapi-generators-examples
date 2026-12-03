import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema = z.object({})

export type AttachCustomerManagedPolicyReferenceToPermissionSetResponse = z.infer<
  typeof AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema
>

export const InstanceArnSchema = z
  .string()
  .regex(
    /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::instance\/(sso)?ins-[a-zA-Z0-9-.]{16}/,
  )
  .min(10)
  .max(1224)

export type InstanceArn = z.infer<typeof InstanceArnSchema>

export const PermissionSetArnSchema = z
  .string()
  .regex(
    /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::permissionSet\/(sso)?ins-[a-zA-Z0-9-.]{16}\/ps-[a-zA-Z0-9-.\/]{16}/,
  )
  .min(10)
  .max(1224)

export type PermissionSetArn = z.infer<typeof PermissionSetArnSchema>

export const ManagedPolicyNameSchema = z
  .string()
  .regex(/[\w+=,.@-]+/)
  .min(1)
  .max(128)

export type ManagedPolicyName = z.infer<typeof ManagedPolicyNameSchema>

export const ManagedPolicyPathSchema = z
  .string()
  .regex(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//)
  .min(1)
  .max(512)

export type ManagedPolicyPath = z.infer<typeof ManagedPolicyPathSchema>

export const CustomerManagedPolicyReferenceSchema = z
  .object({
    Name: z.intersection(
      ManagedPolicyNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the IAM policy that you have configured in each account where you want to deploy your permission set.',
        }),
    ),
    Path: z
      .intersection(
        ManagedPolicyPathSchema,
        z
          .any()
          .meta({
            description:
              'The path to the IAM policy that you have configured in each account where you want to deploy your permission set. The default is <code>/</code>. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-friendly-names">Friendly names and paths</a> in the <i>IAM User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
  })

export type CustomerManagedPolicyReference = z.infer<typeof CustomerManagedPolicyReferenceSchema>

export const AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
      }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z.any().meta({ description: 'The ARN of the <code>PermissionSet</code>.' }),
  ),
  CustomerManagedPolicyReference: z.intersection(
    CustomerManagedPolicyReferenceSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
      }),
  ),
})

export type AttachCustomerManagedPolicyReferenceToPermissionSetRequest = z.infer<
  typeof AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema
>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const AttachManagedPolicyToPermissionSetResponseSchema = z.object({})

export type AttachManagedPolicyToPermissionSetResponse = z.infer<
  typeof AttachManagedPolicyToPermissionSetResponseSchema
>

export const ManagedPolicyArnSchema = z
  .string()
  .regex(
    /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):iam::aws:policy\/[\p{L}\p{M}\p{Z}\p{S}\p{N}\p{P}]+/u,
  )
  .min(20)
  .max(2048)

export type ManagedPolicyArn = z.infer<typeof ManagedPolicyArnSchema>

export const AttachManagedPolicyToPermissionSetRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the <a>PermissionSet</a> that the managed policy should be attached to.',
      }),
  ),
  ManagedPolicyArn: z.intersection(
    ManagedPolicyArnSchema,
    z.any().meta({ description: 'The AWS managed policy ARN to be attached to a permission set.' }),
  ),
})

export type AttachManagedPolicyToPermissionSetRequest = z.infer<
  typeof AttachManagedPolicyToPermissionSetRequestSchema
>

export const StatusValuesSchema = z.enum(['IN_PROGRESS', 'FAILED', 'SUCCEEDED'])

export type StatusValues = z.infer<typeof StatusValuesSchema>

export const UUIdSchema = z
  .string()
  .regex(/\b[0-9a-f]{8}\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\b[0-9a-f]{12}\b/)
  .length(36)

export type UUId = z.infer<typeof UUIdSchema>

export const ReasonSchema = z.string().regex(/[\p{L}\p{M}\p{Z}\p{S}\p{N}\p{P}]*/u)

export type Reason = z.infer<typeof ReasonSchema>

export const TargetIdSchema = z
  .string()
  .regex(/\d{12}/)
  .length(12)

export type TargetId = z.infer<typeof TargetIdSchema>

export const TargetTypeSchema = z.literal('AWS_ACCOUNT')

export type TargetType = z.infer<typeof TargetTypeSchema>

export const PrincipalTypeSchema = z.enum(['USER', 'GROUP'])

export type PrincipalType = z.infer<typeof PrincipalTypeSchema>

export const PrincipalIdSchema = z
  .string()
  .regex(
    /^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$/,
  )
  .min(1)
  .max(47)

export type PrincipalId = z.infer<typeof PrincipalIdSchema>

export const DateSchema = z.iso.datetime({ offset: true })

export type Date = z.infer<typeof DateSchema>

export const AccountAssignmentOperationStatusSchema = z
  .object({
    Status: z
      .intersection(
        StatusValuesSchema,
        z.any().meta({ description: 'The status of the permission set provisioning process.' }),
      )
      .exactOptional(),
    RequestId: z
      .intersection(
        UUIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
          }),
      )
      .exactOptional(),
    FailureReason: z
      .intersection(
        ReasonSchema,
        z
          .any()
          .meta({
            description:
              'The message that contains an error or exception in case of an operation failure.',
          }),
      )
      .exactOptional(),
    TargetId: z
      .intersection(
        TargetIdSchema,
        z
          .any()
          .meta({
            description:
              'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
          }),
      )
      .exactOptional(),
    TargetType: z
      .intersection(
        TargetTypeSchema,
        z.any().meta({ description: 'The entity type for which the assignment will be created.' }),
      )
      .exactOptional(),
    PermissionSetArn: z
      .intersection(
        PermissionSetArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the permission set. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          }),
      )
      .exactOptional(),
    PrincipalType: z
      .intersection(
        PrincipalTypeSchema,
        z.any().meta({ description: 'The entity type for which the assignment will be created.' }),
      )
      .exactOptional(),
    PrincipalId: z
      .intersection(
        PrincipalIdSchema,
        z
          .any()
          .meta({
            description:
              'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
          }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date that the permission set was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The status of the creation or deletion operation of an assignment that a principal needs to access an account.',
  })

export type AccountAssignmentOperationStatus = z.infer<
  typeof AccountAssignmentOperationStatusSchema
>

export const CreateAccountAssignmentResponseSchema = z.object({
  AccountAssignmentCreationStatus: z
    .intersection(
      AccountAssignmentOperationStatusSchema,
      z
        .any()
        .meta({ description: 'The status object for the account assignment creation operation.' }),
    )
    .exactOptional(),
})

export type CreateAccountAssignmentResponse = z.infer<typeof CreateAccountAssignmentResponseSchema>

export const CreateAccountAssignmentRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  TargetId: z.intersection(
    TargetIdSchema,
    z
      .any()
      .meta({
        description:
          'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
      }),
  ),
  TargetType: z.intersection(
    TargetTypeSchema,
    z.any().meta({ description: 'The entity type for which the assignment will be created.' }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the permission set that the admin wants to grant the principal access to.',
      }),
  ),
  PrincipalType: z.intersection(
    PrincipalTypeSchema,
    z.any().meta({ description: 'The entity type for which the assignment will be created.' }),
  ),
  PrincipalId: z.intersection(
    PrincipalIdSchema,
    z
      .any()
      .meta({
        description:
          'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
      }),
  ),
})

export type CreateAccountAssignmentRequest = z.infer<typeof CreateAccountAssignmentRequestSchema>

export const CreateInstanceAccessControlAttributeConfigurationResponseSchema = z.object({})

export type CreateInstanceAccessControlAttributeConfigurationResponse = z.infer<
  typeof CreateInstanceAccessControlAttributeConfigurationResponseSchema
>

export const AccessControlAttributeKeySchema = z
  .string()
  .regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]+/u)
  .min(1)
  .max(128)

export type AccessControlAttributeKey = z.infer<typeof AccessControlAttributeKeySchema>

export const AccessControlAttributeValueSourceSchema = z
  .string()
  .regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@\[\]\{\}\$\\"]*/u)
  .min(0)
  .max(256)

export type AccessControlAttributeValueSource = z.infer<
  typeof AccessControlAttributeValueSourceSchema
>

export const AccessControlAttributeValueSourceListSchema = z
  .array(AccessControlAttributeValueSourceSchema)
  .length(1)

export type AccessControlAttributeValueSourceList = z.infer<
  typeof AccessControlAttributeValueSourceListSchema
>

export const AccessControlAttributeValueSchema = z
  .object({
    Source: z.intersection(
      AccessControlAttributeValueSourceListSchema,
      z
        .any()
        .meta({
          description:
            'The identity source to use when mapping a specified attribute to IAM Identity Center.',
        }),
    ),
  })
  .meta({
    description:
      'The value used for mapping a specified attribute to an identity source. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/attributemappingsconcept.html">Attribute mappings</a> in the <i>IAM Identity Center User Guide</i>.',
  })

export type AccessControlAttributeValue = z.infer<typeof AccessControlAttributeValueSchema>

export const AccessControlAttributeSchema = z
  .object({
    Key: z.intersection(
      AccessControlAttributeKeySchema,
      z
        .any()
        .meta({
          description:
            'The name of the attribute associated with your identities in your identity source. This is used to map a specified attribute in your identity source with an attribute in IAM Identity Center.',
        }),
    ),
    Value: z.intersection(
      AccessControlAttributeValueSchema,
      z
        .any()
        .meta({
          description: 'The value used for mapping a specified attribute to an identity source.',
        }),
    ),
  })
  .meta({
    description:
      'These are IAM Identity Center identity store attributes that you can configure for use in attributes-based access control (ABAC). You can create permissions policies that determine who can access your AWS resources based upon the configured attribute values. When you enable ABAC and specify <code>AccessControlAttributes</code>, IAM Identity Center passes the attribute values of the authenticated user into IAM for use in policy evaluation.',
  })

export type AccessControlAttribute = z.infer<typeof AccessControlAttributeSchema>

export const AccessControlAttributeListSchema = z.array(AccessControlAttributeSchema).min(0).max(50)

export type AccessControlAttributeList = z.infer<typeof AccessControlAttributeListSchema>

export const InstanceAccessControlAttributeConfigurationSchema = z
  .object({
    AccessControlAttributes: z.intersection(
      AccessControlAttributeListSchema,
      z
        .any()
        .meta({
          description:
            'Lists the attributes that are configured for ABAC in the specified IAM Identity Center instance.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies the attributes to add to your attribute-based access control (ABAC) configuration.',
  })

export type InstanceAccessControlAttributeConfiguration = z.infer<
  typeof InstanceAccessControlAttributeConfigurationSchema
>

export const CreateInstanceAccessControlAttributeConfigurationRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed.',
      }),
  ),
  InstanceAccessControlAttributeConfiguration: z.intersection(
    InstanceAccessControlAttributeConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the IAM Identity Center identity store attributes to add to your ABAC configuration. When using an external identity provider as an identity source, you can pass attributes through the SAML assertion. Doing so provides an alternative to configuring attributes from the IAM Identity Center identity store. If a SAML assertion passes any of these attributes, IAM Identity Center will replace the attribute value with the value from the IAM Identity Center identity store.',
      }),
  ),
})

export type CreateInstanceAccessControlAttributeConfigurationRequest = z.infer<
  typeof CreateInstanceAccessControlAttributeConfigurationRequestSchema
>

export const PermissionSetNameSchema = z
  .string()
  .regex(/[\w+=,.@-]+/)
  .min(1)
  .max(32)

export type PermissionSetName = z.infer<typeof PermissionSetNameSchema>

export const PermissionSetDescriptionSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A0-\u00FF]*/)
  .min(1)
  .max(700)

export type PermissionSetDescription = z.infer<typeof PermissionSetDescriptionSchema>

export const DurationSchema = z
  .string()
  .regex(
    /^(-?)P(?=\d|T\d)(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)([DW]))?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$/,
  )
  .min(1)
  .max(100)

export type Duration = z.infer<typeof DurationSchema>

export const RelayStateSchema = z
  .string()
  .regex(/[a-zA-Z0-9&$@#\\\/%?=~\-_'"|!:,.;*+\[\]\ \(\)\{\}]+/)
  .min(1)
  .max(240)

export type RelayState = z.infer<typeof RelayStateSchema>

export const PermissionSetSchema = z
  .object({
    Name: z
      .intersection(
        PermissionSetNameSchema,
        z.any().meta({ description: 'The name of the permission set.' }),
      )
      .exactOptional(),
    PermissionSetArn: z
      .intersection(
        PermissionSetArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the permission set. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        PermissionSetDescriptionSchema,
        z.any().meta({ description: 'The description of the <a>PermissionSet</a>.' }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date that the permission set was created.' }),
      )
      .exactOptional(),
    SessionDuration: z
      .intersection(
        DurationSchema,
        z
          .any()
          .meta({
            description:
              'The length of time that the application user sessions are valid for in the ISO-8601 standard.',
          }),
      )
      .exactOptional(),
    RelayState: z
      .intersection(
        RelayStateSchema,
        z
          .any()
          .meta({
            description:
              'Used to redirect users within the application during the federation authentication process.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An entity that contains IAM policies.' })

export type PermissionSet = z.infer<typeof PermissionSetSchema>

export const CreatePermissionSetResponseSchema = z.object({
  PermissionSet: z
    .intersection(
      PermissionSetSchema,
      z.any().meta({ description: 'Defines the level of access on an AWS account.' }),
    )
    .exactOptional(),
})

export type CreatePermissionSetResponse = z.infer<typeof CreatePermissionSetResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: 'The key for the tag.' })),
    Value: z.intersection(TagValueSchema, z.any().meta({ description: 'The value of the tag.' })),
  })
  .meta({
    description:
      'A set of key-value pairs that are used to manage the resource. Tags can only be applied to permission sets and cannot be applied to corresponding roles that IAM Identity Center creates in AWS accounts.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(50)

export type TagList = z.infer<typeof TagListSchema>

export const CreatePermissionSetRequestSchema = z.object({
  Name: z.intersection(
    PermissionSetNameSchema,
    z.any().meta({ description: 'The name of the <a>PermissionSet</a>.' }),
  ),
  Description: z
    .intersection(
      PermissionSetDescriptionSchema,
      z.any().meta({ description: 'The description of the <a>PermissionSet</a>.' }),
    )
    .exactOptional(),
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  SessionDuration: z
    .intersection(
      DurationSchema,
      z
        .any()
        .meta({
          description:
            'The length of time that the application user sessions are valid in the ISO-8601 standard.',
        }),
    )
    .exactOptional(),
  RelayState: z
    .intersection(
      RelayStateSchema,
      z
        .any()
        .meta({
          description:
            'Used to redirect users within the application during the federation authentication process.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to attach to the new <a>PermissionSet</a>.' }),
    )
    .exactOptional(),
})

export type CreatePermissionSetRequest = z.infer<typeof CreatePermissionSetRequestSchema>

export const DeleteAccountAssignmentResponseSchema = z.object({
  AccountAssignmentDeletionStatus: z
    .intersection(
      AccountAssignmentOperationStatusSchema,
      z
        .any()
        .meta({ description: 'The status object for the account assignment deletion operation.' }),
    )
    .exactOptional(),
})

export type DeleteAccountAssignmentResponse = z.infer<typeof DeleteAccountAssignmentResponseSchema>

export const DeleteAccountAssignmentRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  TargetId: z.intersection(
    TargetIdSchema,
    z
      .any()
      .meta({
        description:
          'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
      }),
  ),
  TargetType: z.intersection(
    TargetTypeSchema,
    z.any().meta({ description: 'The entity type for which the assignment will be deleted.' }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z
      .any()
      .meta({ description: 'The ARN of the permission set that will be used to remove access.' }),
  ),
  PrincipalType: z.intersection(
    PrincipalTypeSchema,
    z.any().meta({ description: 'The entity type for which the assignment will be deleted.' }),
  ),
  PrincipalId: z.intersection(
    PrincipalIdSchema,
    z
      .any()
      .meta({
        description:
          'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
      }),
  ),
})

export type DeleteAccountAssignmentRequest = z.infer<typeof DeleteAccountAssignmentRequestSchema>

export const DeleteInlinePolicyFromPermissionSetResponseSchema = z.object({})

export type DeleteInlinePolicyFromPermissionSetResponse = z.infer<
  typeof DeleteInlinePolicyFromPermissionSetResponseSchema
>

export const DeleteInlinePolicyFromPermissionSetRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z
      .any()
      .meta({ description: 'The ARN of the permission set that will be used to remove access.' }),
  ),
})

export type DeleteInlinePolicyFromPermissionSetRequest = z.infer<
  typeof DeleteInlinePolicyFromPermissionSetRequestSchema
>

export const DeleteInstanceAccessControlAttributeConfigurationResponseSchema = z.object({})

export type DeleteInstanceAccessControlAttributeConfigurationResponse = z.infer<
  typeof DeleteInstanceAccessControlAttributeConfigurationResponseSchema
>

export const DeleteInstanceAccessControlAttributeConfigurationRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed.',
      }),
  ),
})

export type DeleteInstanceAccessControlAttributeConfigurationRequest = z.infer<
  typeof DeleteInstanceAccessControlAttributeConfigurationRequestSchema
>

export const DeletePermissionSetResponseSchema = z.object({})

export type DeletePermissionSetResponse = z.infer<typeof DeletePermissionSetResponseSchema>

export const DeletePermissionSetRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z.any().meta({ description: 'The ARN of the permission set that should be deleted.' }),
  ),
})

export type DeletePermissionSetRequest = z.infer<typeof DeletePermissionSetRequestSchema>

export const DeletePermissionsBoundaryFromPermissionSetResponseSchema = z.object({})

export type DeletePermissionsBoundaryFromPermissionSetResponse = z.infer<
  typeof DeletePermissionsBoundaryFromPermissionSetResponseSchema
>

export const DeletePermissionsBoundaryFromPermissionSetRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
      }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z.any().meta({ description: 'The ARN of the <code>PermissionSet</code>.' }),
  ),
})

export type DeletePermissionsBoundaryFromPermissionSetRequest = z.infer<
  typeof DeletePermissionsBoundaryFromPermissionSetRequestSchema
>

export const DescribeAccountAssignmentCreationStatusResponseSchema = z.object({
  AccountAssignmentCreationStatus: z
    .intersection(
      AccountAssignmentOperationStatusSchema,
      z
        .any()
        .meta({ description: 'The status object for the account assignment creation operation.' }),
    )
    .exactOptional(),
})

export type DescribeAccountAssignmentCreationStatusResponse = z.infer<
  typeof DescribeAccountAssignmentCreationStatusResponseSchema
>

export const DescribeAccountAssignmentCreationStatusRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  AccountAssignmentCreationRequestId: z.intersection(
    UUIdSchema,
    z
      .any()
      .meta({
        description: 'The identifier that is used to track the request operation progress.',
      }),
  ),
})

export type DescribeAccountAssignmentCreationStatusRequest = z.infer<
  typeof DescribeAccountAssignmentCreationStatusRequestSchema
>

export const DescribeAccountAssignmentDeletionStatusResponseSchema = z.object({
  AccountAssignmentDeletionStatus: z
    .intersection(
      AccountAssignmentOperationStatusSchema,
      z
        .any()
        .meta({ description: 'The status object for the account assignment deletion operation.' }),
    )
    .exactOptional(),
})

export type DescribeAccountAssignmentDeletionStatusResponse = z.infer<
  typeof DescribeAccountAssignmentDeletionStatusResponseSchema
>

export const DescribeAccountAssignmentDeletionStatusRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  AccountAssignmentDeletionRequestId: z.intersection(
    UUIdSchema,
    z
      .any()
      .meta({
        description: 'The identifier that is used to track the request operation progress.',
      }),
  ),
})

export type DescribeAccountAssignmentDeletionStatusRequest = z.infer<
  typeof DescribeAccountAssignmentDeletionStatusRequestSchema
>

export const InstanceAccessControlAttributeConfigurationStatusSchema = z.enum([
  'ENABLED',
  'CREATION_IN_PROGRESS',
  'CREATION_FAILED',
])

export type InstanceAccessControlAttributeConfigurationStatus = z.infer<
  typeof InstanceAccessControlAttributeConfigurationStatusSchema
>

export const InstanceAccessControlAttributeConfigurationStatusReasonSchema = z.string()

export type InstanceAccessControlAttributeConfigurationStatusReason = z.infer<
  typeof InstanceAccessControlAttributeConfigurationStatusReasonSchema
>

export const DescribeInstanceAccessControlAttributeConfigurationResponseSchema = z.object({
  Status: z
    .intersection(
      InstanceAccessControlAttributeConfigurationStatusSchema,
      z.any().meta({ description: 'The status of the attribute configuration process.' }),
    )
    .exactOptional(),
  StatusReason: z
    .intersection(
      InstanceAccessControlAttributeConfigurationStatusReasonSchema,
      z
        .any()
        .meta({
          description: 'Provides more details about the current status of the specified attribute.',
        }),
    )
    .exactOptional(),
  InstanceAccessControlAttributeConfiguration: z
    .intersection(
      InstanceAccessControlAttributeConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Gets the list of IAM Identity Center identity store attributes that have been added to your ABAC configuration.',
        }),
    )
    .exactOptional(),
})

export type DescribeInstanceAccessControlAttributeConfigurationResponse = z.infer<
  typeof DescribeInstanceAccessControlAttributeConfigurationResponseSchema
>

export const DescribeInstanceAccessControlAttributeConfigurationRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed.',
      }),
  ),
})

export type DescribeInstanceAccessControlAttributeConfigurationRequest = z.infer<
  typeof DescribeInstanceAccessControlAttributeConfigurationRequestSchema
>

export const DescribePermissionSetResponseSchema = z.object({
  PermissionSet: z
    .intersection(
      PermissionSetSchema,
      z.any().meta({ description: 'Describes the level of access on an AWS account.' }),
    )
    .exactOptional(),
})

export type DescribePermissionSetResponse = z.infer<typeof DescribePermissionSetResponseSchema>

export const DescribePermissionSetRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z.any().meta({ description: 'The ARN of the permission set. ' }),
  ),
})

export type DescribePermissionSetRequest = z.infer<typeof DescribePermissionSetRequestSchema>

export const AccountIdSchema = z
  .string()
  .regex(/\d{12}/)
  .length(12)

export type AccountId = z.infer<typeof AccountIdSchema>

export const PermissionSetProvisioningStatusSchema = z
  .object({
    Status: z
      .intersection(
        StatusValuesSchema,
        z.any().meta({ description: 'The status of the permission set provisioning process.' }),
      )
      .exactOptional(),
    RequestId: z
      .intersection(
        UUIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
          }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the AWS account from which to list the assignments.',
          }),
      )
      .exactOptional(),
    PermissionSetArn: z
      .intersection(
        PermissionSetArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the permission set that is being provisioned. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          }),
      )
      .exactOptional(),
    FailureReason: z
      .intersection(
        ReasonSchema,
        z
          .any()
          .meta({
            description:
              'The message that contains an error or exception in case of an operation failure.',
          }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date that the permission set was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure that is used to provide the status of the provisioning operation for a specified permission set.',
  })

export type PermissionSetProvisioningStatus = z.infer<typeof PermissionSetProvisioningStatusSchema>

export const DescribePermissionSetProvisioningStatusResponseSchema = z.object({
  PermissionSetProvisioningStatus: z
    .intersection(
      PermissionSetProvisioningStatusSchema,
      z
        .any()
        .meta({ description: 'The status object for the permission set provisioning operation.' }),
    )
    .exactOptional(),
})

export type DescribePermissionSetProvisioningStatusResponse = z.infer<
  typeof DescribePermissionSetProvisioningStatusResponseSchema
>

export const DescribePermissionSetProvisioningStatusRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  ProvisionPermissionSetRequestId: z.intersection(
    UUIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier that is provided by the <a>ProvisionPermissionSet</a> call to retrieve the current status of the provisioning workflow.',
      }),
  ),
})

export type DescribePermissionSetProvisioningStatusRequest = z.infer<
  typeof DescribePermissionSetProvisioningStatusRequestSchema
>

export const DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema = z.object({})

export type DetachCustomerManagedPolicyReferenceFromPermissionSetResponse = z.infer<
  typeof DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema
>

export const DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
      }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z.any().meta({ description: 'The ARN of the <code>PermissionSet</code>.' }),
  ),
  CustomerManagedPolicyReference: z.intersection(
    CustomerManagedPolicyReferenceSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
      }),
  ),
})

export type DetachCustomerManagedPolicyReferenceFromPermissionSetRequest = z.infer<
  typeof DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema
>

export const DetachManagedPolicyFromPermissionSetResponseSchema = z.object({})

export type DetachManagedPolicyFromPermissionSetResponse = z.infer<
  typeof DetachManagedPolicyFromPermissionSetResponseSchema
>

export const DetachManagedPolicyFromPermissionSetRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the <a>PermissionSet</a> from which the policy should be detached.',
      }),
  ),
  ManagedPolicyArn: z.intersection(
    ManagedPolicyArnSchema,
    z
      .any()
      .meta({ description: 'The AWS managed policy ARN to be detached from a permission set.' }),
  ),
})

export type DetachManagedPolicyFromPermissionSetRequest = z.infer<
  typeof DetachManagedPolicyFromPermissionSetRequestSchema
>

export const PermissionSetPolicyDocumentSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .min(1)
  .max(10240)

export type PermissionSetPolicyDocument = z.infer<typeof PermissionSetPolicyDocumentSchema>

export const GetInlinePolicyForPermissionSetResponseSchema = z.object({
  InlinePolicy: z
    .intersection(
      PermissionSetPolicyDocumentSchema,
      z.any().meta({ description: 'The inline policy that is attached to the permission set.' }),
    )
    .exactOptional(),
})

export type GetInlinePolicyForPermissionSetResponse = z.infer<
  typeof GetInlinePolicyForPermissionSetResponseSchema
>

export const GetInlinePolicyForPermissionSetRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z.any().meta({ description: 'The ARN of the permission set.' }),
  ),
})

export type GetInlinePolicyForPermissionSetRequest = z.infer<
  typeof GetInlinePolicyForPermissionSetRequestSchema
>

export const PermissionsBoundarySchema = z
  .object({
    CustomerManagedPolicyReference: z
      .intersection(
        CustomerManagedPolicyReferenceSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
          }),
      )
      .exactOptional(),
    ManagedPolicyArn: z
      .intersection(
        ManagedPolicyArnSchema,
        z
          .any()
          .meta({
            description:
              'The AWS managed policy ARN that you want to attach to a permission set as a permissions boundary.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Specifies the configuration of the AWS managed or customer managed policy that you want to set as a permissions boundary. Specify either <code>CustomerManagedPolicyReference</code> to use the name and path of a customer managed policy, or <code>ManagedPolicyArn</code> to use the ARN of an AWS managed policy. A permissions boundary represents the maximum permissions that any policy can grant your role. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <important> <p>Policies used as permissions boundaries don\'t provide permissions. You must also attach an IAM policy to the role. To learn how the effective permissions for a role are evaluated, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html">IAM JSON policy evaluation logic</a> in the <i>IAM User Guide</i>.</p> </important>',
  })

export type PermissionsBoundary = z.infer<typeof PermissionsBoundarySchema>

export const GetPermissionsBoundaryForPermissionSetResponseSchema = z.object({
  PermissionsBoundary: z
    .intersection(
      PermissionsBoundarySchema,
      z
        .any()
        .meta({
          description: 'The permissions boundary attached to the specified permission set.',
        }),
    )
    .exactOptional(),
})

export type GetPermissionsBoundaryForPermissionSetResponse = z.infer<
  typeof GetPermissionsBoundaryForPermissionSetResponseSchema
>

export const GetPermissionsBoundaryForPermissionSetRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
      }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z.any().meta({ description: 'The ARN of the <code>PermissionSet</code>.' }),
  ),
})

export type GetPermissionsBoundaryForPermissionSetRequest = z.infer<
  typeof GetPermissionsBoundaryForPermissionSetRequestSchema
>

export const AccountAssignmentOperationStatusMetadataSchema = z
  .object({
    Status: z
      .intersection(
        StatusValuesSchema,
        z.any().meta({ description: 'The status of the permission set provisioning process.' }),
      )
      .exactOptional(),
    RequestId: z
      .intersection(
        UUIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
          }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date that the permission set was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Provides information about the <a>AccountAssignment</a> creation request.',
  })

export type AccountAssignmentOperationStatusMetadata = z.infer<
  typeof AccountAssignmentOperationStatusMetadataSchema
>

export const AccountAssignmentOperationStatusListSchema = z.array(
  AccountAssignmentOperationStatusMetadataSchema,
)

export type AccountAssignmentOperationStatusList = z.infer<
  typeof AccountAssignmentOperationStatusListSchema
>

export const TokenSchema = z
  .string()
  .regex(/^[-a-zA-Z0-9+=\/_]*/)
  .max(2048)

export type Token = z.infer<typeof TokenSchema>

export const ListAccountAssignmentCreationStatusResponseSchema = z.object({
  AccountAssignmentsCreationStatus: z
    .intersection(
      AccountAssignmentOperationStatusListSchema,
      z
        .any()
        .meta({ description: 'The status object for the account assignment creation operation.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
})

export type ListAccountAssignmentCreationStatusResponse = z.infer<
  typeof ListAccountAssignmentCreationStatusResponseSchema
>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const OperationStatusFilterSchema = z
  .object({
    Status: z
      .intersection(
        StatusValuesSchema,
        z
          .any()
          .meta({
            description: 'Filters the list operations result based on the status attribute.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Filters he operation status list based on the passed attribute value.' })

export type OperationStatusFilter = z.infer<typeof OperationStatusFilterSchema>

export const ListAccountAssignmentCreationStatusRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to display for the assignment.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
  Filter: z
    .intersection(
      OperationStatusFilterSchema,
      z.any().meta({ description: 'Filters results based on the passed attribute value.' }),
    )
    .exactOptional(),
})

export type ListAccountAssignmentCreationStatusRequest = z.infer<
  typeof ListAccountAssignmentCreationStatusRequestSchema
>

export const ListAccountAssignmentDeletionStatusResponseSchema = z.object({
  AccountAssignmentsDeletionStatus: z
    .intersection(
      AccountAssignmentOperationStatusListSchema,
      z
        .any()
        .meta({ description: 'The status object for the account assignment deletion operation.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
})

export type ListAccountAssignmentDeletionStatusResponse = z.infer<
  typeof ListAccountAssignmentDeletionStatusResponseSchema
>

export const ListAccountAssignmentDeletionStatusRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to display for the assignment.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
  Filter: z
    .intersection(
      OperationStatusFilterSchema,
      z.any().meta({ description: 'Filters results based on the passed attribute value.' }),
    )
    .exactOptional(),
})

export type ListAccountAssignmentDeletionStatusRequest = z.infer<
  typeof ListAccountAssignmentDeletionStatusRequestSchema
>

export const AccountAssignmentSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The identifier of the AWS account.' }),
      )
      .exactOptional(),
    PermissionSetArn: z
      .intersection(
        PermissionSetArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the permission set. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          }),
      )
      .exactOptional(),
    PrincipalType: z
      .intersection(
        PrincipalTypeSchema,
        z.any().meta({ description: 'The entity type for which the assignment will be created.' }),
      )
      .exactOptional(),
    PrincipalId: z
      .intersection(
        PrincipalIdSchema,
        z
          .any()
          .meta({
            description:
              'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The assignment that indicates a principal's limited access to a specified AWS account with a specified permission set.</p> <note> <p>The term <i>principal</i> here refers to a user or group that is defined in IAM Identity Center.</p> </note>",
  })

export type AccountAssignment = z.infer<typeof AccountAssignmentSchema>

export const AccountAssignmentListSchema = z.array(AccountAssignmentSchema)

export type AccountAssignmentList = z.infer<typeof AccountAssignmentListSchema>

export const ListAccountAssignmentsResponseSchema = z.object({
  AccountAssignments: z
    .intersection(
      AccountAssignmentListSchema,
      z
        .any()
        .meta({
          description:
            'The list of assignments that match the input AWS account and permission set.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
})

export type ListAccountAssignmentsResponse = z.infer<typeof ListAccountAssignmentsResponseSchema>

export const ListAccountAssignmentsRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  AccountId: z.intersection(
    TargetIdSchema,
    z
      .any()
      .meta({
        description: 'The identifier of the AWS account from which to list the assignments.',
      }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z.any().meta({ description: 'The ARN of the permission set from which to list assignments.' }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to display for the assignment.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
})

export type ListAccountAssignmentsRequest = z.infer<typeof ListAccountAssignmentsRequestSchema>

export const AccountListSchema = z.array(AccountIdSchema)

export type AccountList = z.infer<typeof AccountListSchema>

export const ListAccountsForProvisionedPermissionSetResponseSchema = z.object({
  AccountIds: z
    .intersection(
      AccountListSchema,
      z.any().meta({ description: 'The list of AWS <code>AccountIds</code>.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
})

export type ListAccountsForProvisionedPermissionSetResponse = z.infer<
  typeof ListAccountsForProvisionedPermissionSetResponseSchema
>

export const ProvisioningStatusSchema = z.enum([
  'LATEST_PERMISSION_SET_PROVISIONED',
  'LATEST_PERMISSION_SET_NOT_PROVISIONED',
])

export type ProvisioningStatus = z.infer<typeof ProvisioningStatusSchema>

export const ListAccountsForProvisionedPermissionSetRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the <a>PermissionSet</a> from which the associated AWS accounts will be listed.',
      }),
  ),
  ProvisioningStatus: z
    .intersection(
      ProvisioningStatusSchema,
      z.any().meta({ description: 'The permission set provisioning status for an AWS account.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of results to display for the <a>PermissionSet</a>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
})

export type ListAccountsForProvisionedPermissionSetRequest = z.infer<
  typeof ListAccountsForProvisionedPermissionSetRequestSchema
>

export const CustomerManagedPolicyReferenceListSchema = z.array(
  CustomerManagedPolicyReferenceSchema,
)

export type CustomerManagedPolicyReferenceList = z.infer<
  typeof CustomerManagedPolicyReferenceListSchema
>

export const ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema = z.object({
  CustomerManagedPolicyReferences: z
    .intersection(
      CustomerManagedPolicyReferenceListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the names and paths of the customer managed policies that you have attached to your permission set.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
})

export type ListCustomerManagedPolicyReferencesInPermissionSetResponse = z.infer<
  typeof ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema
>

export const ListCustomerManagedPolicyReferencesInPermissionSetRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
      }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z.any().meta({ description: 'The ARN of the <code>PermissionSet</code>. ' }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to display for the list call.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
})

export type ListCustomerManagedPolicyReferencesInPermissionSetRequest = z.infer<
  typeof ListCustomerManagedPolicyReferencesInPermissionSetRequestSchema
>

export const IdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-]*/)
  .min(1)
  .max(64)

export type Id = z.infer<typeof IdSchema>

export const InstanceMetadataSchema = z
  .object({
    InstanceArn: z
      .intersection(
        InstanceArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          }),
      )
      .exactOptional(),
    IdentityStoreId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the identity store that is connected to the IAM Identity Center instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about the IAM Identity Center instance.' })

export type InstanceMetadata = z.infer<typeof InstanceMetadataSchema>

export const InstanceListSchema = z.array(InstanceMetadataSchema)

export type InstanceList = z.infer<typeof InstanceListSchema>

export const ListInstancesResponseSchema = z.object({
  Instances: z
    .intersection(
      InstanceListSchema,
      z
        .any()
        .meta({
          description: 'Lists the IAM Identity Center instances that the caller has access to.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
})

export type ListInstancesResponse = z.infer<typeof ListInstancesResponseSchema>

export const ListInstancesRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to display for the instance.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
})

export type ListInstancesRequest = z.infer<typeof ListInstancesRequestSchema>

export const NameSchema = z.string().min(1).max(100)

export type Name = z.infer<typeof NameSchema>

export const AttachedManagedPolicySchema = z
  .object({
    Name: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the AWS managed policy.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ManagedPolicyArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the AWS managed policy. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure that stores the details of the AWS managed policy.' })

export type AttachedManagedPolicy = z.infer<typeof AttachedManagedPolicySchema>

export const AttachedManagedPolicyListSchema = z.array(AttachedManagedPolicySchema)

export type AttachedManagedPolicyList = z.infer<typeof AttachedManagedPolicyListSchema>

export const ListManagedPoliciesInPermissionSetResponseSchema = z.object({
  AttachedManagedPolicies: z
    .intersection(
      AttachedManagedPolicyListSchema,
      z
        .any()
        .meta({ description: 'An array of the <a>AttachedManagedPolicy</a> data type object.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
})

export type ListManagedPoliciesInPermissionSetResponse = z.infer<
  typeof ListManagedPoliciesInPermissionSetResponseSchema
>

export const ListManagedPoliciesInPermissionSetRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN of the <a>PermissionSet</a> whose managed policies will be listed.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of results to display for the <a>PermissionSet</a>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
})

export type ListManagedPoliciesInPermissionSetRequest = z.infer<
  typeof ListManagedPoliciesInPermissionSetRequestSchema
>

export const PermissionSetProvisioningStatusMetadataSchema = z
  .object({
    Status: z
      .intersection(
        StatusValuesSchema,
        z.any().meta({ description: 'The status of the permission set provisioning process.' }),
      )
      .exactOptional(),
    RequestId: z
      .intersection(
        UUIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
          }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date that the permission set was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about the permission set provisioning status.' })

export type PermissionSetProvisioningStatusMetadata = z.infer<
  typeof PermissionSetProvisioningStatusMetadataSchema
>

export const PermissionSetProvisioningStatusListSchema = z.array(
  PermissionSetProvisioningStatusMetadataSchema,
)

export type PermissionSetProvisioningStatusList = z.infer<
  typeof PermissionSetProvisioningStatusListSchema
>

export const ListPermissionSetProvisioningStatusResponseSchema = z.object({
  PermissionSetsProvisioningStatus: z
    .intersection(
      PermissionSetProvisioningStatusListSchema,
      z
        .any()
        .meta({ description: 'The status object for the permission set provisioning operation.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
})

export type ListPermissionSetProvisioningStatusResponse = z.infer<
  typeof ListPermissionSetProvisioningStatusResponseSchema
>

export const ListPermissionSetProvisioningStatusRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to display for the assignment.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
  Filter: z
    .intersection(
      OperationStatusFilterSchema,
      z.any().meta({ description: 'Filters results based on the passed attribute value.' }),
    )
    .exactOptional(),
})

export type ListPermissionSetProvisioningStatusRequest = z.infer<
  typeof ListPermissionSetProvisioningStatusRequestSchema
>

export const PermissionSetListSchema = z.array(PermissionSetArnSchema)

export type PermissionSetList = z.infer<typeof PermissionSetListSchema>

export const ListPermissionSetsResponseSchema = z.object({
  PermissionSets: z
    .intersection(
      PermissionSetListSchema,
      z.any().meta({ description: 'Defines the level of access on an AWS account.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
})

export type ListPermissionSetsResponse = z.infer<typeof ListPermissionSetsResponseSchema>

export const ListPermissionSetsRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to display for the assignment.' }),
    )
    .exactOptional(),
})

export type ListPermissionSetsRequest = z.infer<typeof ListPermissionSetsRequestSchema>

export const ListPermissionSetsProvisionedToAccountResponseSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
  PermissionSets: z
    .intersection(
      PermissionSetListSchema,
      z.any().meta({ description: 'Defines the level of access that an AWS account has.' }),
    )
    .exactOptional(),
})

export type ListPermissionSetsProvisionedToAccountResponse = z.infer<
  typeof ListPermissionSetsProvisionedToAccountResponseSchema
>

export const ListPermissionSetsProvisionedToAccountRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  AccountId: z.intersection(
    AccountIdSchema,
    z
      .any()
      .meta({
        description: 'The identifier of the AWS account from which to list the assignments.',
      }),
  ),
  ProvisioningStatus: z
    .intersection(
      ProvisioningStatusSchema,
      z
        .any()
        .meta({ description: 'The status object for the permission set provisioning operation.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to display for the assignment.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
})

export type ListPermissionSetsProvisionedToAccountRequest = z.infer<
  typeof ListPermissionSetsProvisionedToAccountRequestSchema
>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({ description: 'A set of key-value pairs that are used to manage the resource.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const TaggableResourceArnSchema = z
  .string()
  .regex(
    /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::permissionSet\/(sso)?ins-[a-zA-Z0-9-.]{16}\/ps-[a-zA-Z0-9-.\/]{16}/,
  )
  .min(10)
  .max(2048)

export type TaggableResourceArn = z.infer<typeof TaggableResourceArnSchema>

export const ListTagsForResourceRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  ResourceArn: z.intersection(
    TaggableResourceArnSchema,
    z.any().meta({ description: 'The ARN of the resource with the tags to be listed.' }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ProvisionPermissionSetResponseSchema = z.object({
  PermissionSetProvisioningStatus: z
    .intersection(
      PermissionSetProvisioningStatusSchema,
      z
        .any()
        .meta({ description: 'The status object for the permission set provisioning operation.' }),
    )
    .exactOptional(),
})

export type ProvisionPermissionSetResponse = z.infer<typeof ProvisionPermissionSetResponseSchema>

export const ProvisionTargetTypeSchema = z.enum(['AWS_ACCOUNT', 'ALL_PROVISIONED_ACCOUNTS'])

export type ProvisionTargetType = z.infer<typeof ProvisionTargetTypeSchema>

export const ProvisionPermissionSetRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z.any().meta({ description: 'The ARN of the permission set.' }),
  ),
  TargetId: z
    .intersection(
      TargetIdSchema,
      z
        .any()
        .meta({
          description:
            'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
        }),
    )
    .exactOptional(),
  TargetType: z.intersection(
    ProvisionTargetTypeSchema,
    z.any().meta({ description: 'The entity type for which the assignment will be created.' }),
  ),
})

export type ProvisionPermissionSetRequest = z.infer<typeof ProvisionPermissionSetRequestSchema>

export const PutInlinePolicyToPermissionSetResponseSchema = z.object({})

export type PutInlinePolicyToPermissionSetResponse = z.infer<
  typeof PutInlinePolicyToPermissionSetResponseSchema
>

export const PutInlinePolicyToPermissionSetRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z.any().meta({ description: 'The ARN of the permission set.' }),
  ),
  InlinePolicy: z.intersection(
    PermissionSetPolicyDocumentSchema,
    z.any().meta({ description: 'The inline policy to attach to a <a>PermissionSet</a>.' }),
  ),
})

export type PutInlinePolicyToPermissionSetRequest = z.infer<
  typeof PutInlinePolicyToPermissionSetRequestSchema
>

export const PutPermissionsBoundaryToPermissionSetResponseSchema = z.object({})

export type PutPermissionsBoundaryToPermissionSetResponse = z.infer<
  typeof PutPermissionsBoundaryToPermissionSetResponseSchema
>

export const PutPermissionsBoundaryToPermissionSetRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
      }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z.any().meta({ description: 'The ARN of the <code>PermissionSet</code>.' }),
  ),
  PermissionsBoundary: z.intersection(
    PermissionsBoundarySchema,
    z
      .any()
      .meta({
        description:
          'The permissions boundary that you want to attach to a <code>PermissionSet</code>.',
      }),
  ),
})

export type PutPermissionsBoundaryToPermissionSetRequest = z.infer<
  typeof PutPermissionsBoundaryToPermissionSetRequestSchema
>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  ResourceArn: z.intersection(
    TaggableResourceArnSchema,
    z.any().meta({ description: 'The ARN of the resource with the tags to be listed.' }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'A set of key-value pairs that are used to manage the resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  ResourceArn: z.intersection(
    TaggableResourceArnSchema,
    z.any().meta({ description: 'The ARN of the resource with the tags to be listed.' }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'The keys of tags that are attached to the resource.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateInstanceAccessControlAttributeConfigurationResponseSchema = z.object({})

export type UpdateInstanceAccessControlAttributeConfigurationResponse = z.infer<
  typeof UpdateInstanceAccessControlAttributeConfigurationResponseSchema
>

export const UpdateInstanceAccessControlAttributeConfigurationRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed.',
      }),
  ),
  InstanceAccessControlAttributeConfiguration: z.intersection(
    InstanceAccessControlAttributeConfigurationSchema,
    z.any().meta({ description: 'Updates the attributes for your ABAC configuration.' }),
  ),
})

export type UpdateInstanceAccessControlAttributeConfigurationRequest = z.infer<
  typeof UpdateInstanceAccessControlAttributeConfigurationRequestSchema
>

export const UpdatePermissionSetResponseSchema = z.object({})

export type UpdatePermissionSetResponse = z.infer<typeof UpdatePermissionSetResponseSchema>

export const UpdatePermissionSetRequestSchema = z.object({
  InstanceArn: z.intersection(
    InstanceArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
      }),
  ),
  PermissionSetArn: z.intersection(
    PermissionSetArnSchema,
    z.any().meta({ description: 'The ARN of the permission set.' }),
  ),
  Description: z
    .intersection(
      PermissionSetDescriptionSchema,
      z.any().meta({ description: 'The description of the <a>PermissionSet</a>.' }),
    )
    .exactOptional(),
  SessionDuration: z
    .intersection(
      DurationSchema,
      z
        .any()
        .meta({
          description:
            'The length of time that the application user sessions are valid for in the ISO-8601 standard.',
        }),
    )
    .exactOptional(),
  RelayState: z
    .intersection(
      RelayStateSchema,
      z
        .any()
        .meta({
          description:
            'Used to redirect users within the application during the federation authentication process.',
        }),
    )
    .exactOptional(),
})

export type UpdatePermissionSetRequest = z.infer<typeof UpdatePermissionSetRequestSchema>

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

export const postXAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSetHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet',
      ),
    }),
    json: AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema,
    response: AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSetHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SWBExternalService.AttachManagedPolicyToPermissionSet'),
    }),
    json: AttachManagedPolicyToPermissionSetRequestSchema,
    response: AttachManagedPolicyToPermissionSetResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceCreateAccountAssignmentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SWBExternalService.CreateAccountAssignment'),
  }),
  json: CreateAccountAssignmentRequestSchema,
  response: CreateAccountAssignmentResponseSchema,
})

export const postXAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'SWBExternalService.CreateInstanceAccessControlAttributeConfiguration',
      ),
    }),
    json: CreateInstanceAccessControlAttributeConfigurationRequestSchema,
    response: CreateInstanceAccessControlAttributeConfigurationResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceCreatePermissionSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SWBExternalService.CreatePermissionSet'),
  }),
  json: CreatePermissionSetRequestSchema,
  response: CreatePermissionSetResponseSchema,
})

export const postXAmzTargetSWBExternalServiceDeleteAccountAssignmentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SWBExternalService.DeleteAccountAssignment'),
  }),
  json: DeleteAccountAssignmentRequestSchema,
  response: DeleteAccountAssignmentResponseSchema,
})

export const postXAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSetHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SWBExternalService.DeleteInlinePolicyFromPermissionSet'),
    }),
    json: DeleteInlinePolicyFromPermissionSetRequestSchema,
    response: DeleteInlinePolicyFromPermissionSetResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration',
      ),
    }),
    json: DeleteInstanceAccessControlAttributeConfigurationRequestSchema,
    response: DeleteInstanceAccessControlAttributeConfigurationResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceDeletePermissionSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SWBExternalService.DeletePermissionSet'),
  }),
  json: DeletePermissionSetRequestSchema,
  response: DeletePermissionSetResponseSchema,
})

export const postXAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSetHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SWBExternalService.DeletePermissionsBoundaryFromPermissionSet'),
    }),
    json: DeletePermissionsBoundaryFromPermissionSetRequestSchema,
    response: DeletePermissionsBoundaryFromPermissionSetResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatusHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SWBExternalService.DescribeAccountAssignmentCreationStatus'),
    }),
    json: DescribeAccountAssignmentCreationStatusRequestSchema,
    response: DescribeAccountAssignmentCreationStatusResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatusHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SWBExternalService.DescribeAccountAssignmentDeletionStatus'),
    }),
    json: DescribeAccountAssignmentDeletionStatusRequestSchema,
    response: DescribeAccountAssignmentDeletionStatusResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration',
      ),
    }),
    json: DescribeInstanceAccessControlAttributeConfigurationRequestSchema,
    response: DescribeInstanceAccessControlAttributeConfigurationResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceDescribePermissionSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SWBExternalService.DescribePermissionSet'),
  }),
  json: DescribePermissionSetRequestSchema,
  response: DescribePermissionSetResponseSchema,
})

export const postXAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatusHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SWBExternalService.DescribePermissionSetProvisioningStatus'),
    }),
    json: DescribePermissionSetProvisioningStatusRequestSchema,
    response: DescribePermissionSetProvisioningStatusResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSetHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet',
      ),
    }),
    json: DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema,
    response: DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSetHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SWBExternalService.DetachManagedPolicyFromPermissionSet'),
    }),
    json: DetachManagedPolicyFromPermissionSetRequestSchema,
    response: DetachManagedPolicyFromPermissionSetResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSetHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SWBExternalService.GetInlinePolicyForPermissionSet'),
    }),
    json: GetInlinePolicyForPermissionSetRequestSchema,
    response: GetInlinePolicyForPermissionSetResponseSchema,
  },
)

export const postXAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSetHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SWBExternalService.GetPermissionsBoundaryForPermissionSet'),
    }),
    json: GetPermissionsBoundaryForPermissionSetRequestSchema,
    response: GetPermissionsBoundaryForPermissionSetResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceListAccountAssignmentCreationStatusHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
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
      'x-amz-target': z.literal('SWBExternalService.ListAccountAssignmentCreationStatus'),
    }),
    json: ListAccountAssignmentCreationStatusRequestSchema,
    response: ListAccountAssignmentCreationStatusResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceListAccountAssignmentDeletionStatusHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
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
      'x-amz-target': z.literal('SWBExternalService.ListAccountAssignmentDeletionStatus'),
    }),
    json: ListAccountAssignmentDeletionStatusRequestSchema,
    response: ListAccountAssignmentDeletionStatusResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceListAccountAssignmentsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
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
    'x-amz-target': z.literal('SWBExternalService.ListAccountAssignments'),
  }),
  json: ListAccountAssignmentsRequestSchema,
  response: ListAccountAssignmentsResponseSchema,
})

export const postXAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSetHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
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
      'x-amz-target': z.literal('SWBExternalService.ListAccountsForProvisionedPermissionSet'),
    }),
    json: ListAccountsForProvisionedPermissionSetRequestSchema,
    response: ListAccountsForProvisionedPermissionSetResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSetHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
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
      'x-amz-target': z.literal(
        'SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet',
      ),
    }),
    json: ListCustomerManagedPolicyReferencesInPermissionSetRequestSchema,
    response: ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceListInstancesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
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
    'x-amz-target': z.literal('SWBExternalService.ListInstances'),
  }),
  json: ListInstancesRequestSchema,
  response: ListInstancesResponseSchema,
})

export const postXAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSetHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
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
      'x-amz-target': z.literal('SWBExternalService.ListManagedPoliciesInPermissionSet'),
    }),
    json: ListManagedPoliciesInPermissionSetRequestSchema,
    response: ListManagedPoliciesInPermissionSetResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceListPermissionSetProvisioningStatusHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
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
      'x-amz-target': z.literal('SWBExternalService.ListPermissionSetProvisioningStatus'),
    }),
    json: ListPermissionSetProvisioningStatusRequestSchema,
    response: ListPermissionSetProvisioningStatusResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceListPermissionSetsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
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
    'x-amz-target': z.literal('SWBExternalService.ListPermissionSets'),
  }),
  json: ListPermissionSetsRequestSchema,
  response: ListPermissionSetsResponseSchema,
})

export const postXAmzTargetSWBExternalServiceListPermissionSetsProvisionedToAccountHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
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
      'x-amz-target': z.literal('SWBExternalService.ListPermissionSetsProvisionedToAccount'),
    }),
    json: ListPermissionSetsProvisionedToAccountRequestSchema,
    response: ListPermissionSetsProvisionedToAccountResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceListTagsForResourceHandler = defineHandler({
  query: z.object({ NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SWBExternalService.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetSWBExternalServiceProvisionPermissionSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SWBExternalService.ProvisionPermissionSet'),
  }),
  json: ProvisionPermissionSetRequestSchema,
  response: ProvisionPermissionSetResponseSchema,
})

export const postXAmzTargetSWBExternalServicePutInlinePolicyToPermissionSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SWBExternalService.PutInlinePolicyToPermissionSet'),
  }),
  json: PutInlinePolicyToPermissionSetRequestSchema,
  response: PutInlinePolicyToPermissionSetResponseSchema,
})

export const postXAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSetHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SWBExternalService.PutPermissionsBoundaryToPermissionSet'),
    }),
    json: PutPermissionsBoundaryToPermissionSetRequestSchema,
    response: PutPermissionsBoundaryToPermissionSetResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SWBExternalService.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetSWBExternalServiceUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SWBExternalService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration',
      ),
    }),
    json: UpdateInstanceAccessControlAttributeConfigurationRequestSchema,
    response: UpdateInstanceAccessControlAttributeConfigurationResponseSchema,
  })

export const postXAmzTargetSWBExternalServiceUpdatePermissionSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('SWBExternalService.UpdatePermissionSet'),
  }),
  json: UpdatePermissionSetRequestSchema,
  response: UpdatePermissionSetResponseSchema,
})
