import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema = z
  .object({})
  .meta({ ref: 'AttachCustomerManagedPolicyReferenceToPermissionSetResponse' })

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
  .meta({ ref: 'InstanceArn' })

export type InstanceArn = z.infer<typeof InstanceArnSchema>

export const PermissionSetArnSchema = z
  .string()
  .regex(
    /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::permissionSet\/(sso)?ins-[a-zA-Z0-9-.]{16}\/ps-[a-zA-Z0-9-.\/]{16}/,
  )
  .min(10)
  .max(1224)
  .meta({ ref: 'PermissionSetArn' })

export type PermissionSetArn = z.infer<typeof PermissionSetArnSchema>

export const ManagedPolicyNameSchema = z
  .string()
  .regex(/[\w+=,.@-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'ManagedPolicyName' })

export type ManagedPolicyName = z.infer<typeof ManagedPolicyNameSchema>

export const ManagedPolicyPathSchema = z
  .string()
  .regex(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//)
  .min(1)
  .max(512)
  .meta({ ref: 'ManagedPolicyPath' })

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
  .meta({ ref: 'CustomerManagedPolicyReference' })

export type CustomerManagedPolicyReference = z.infer<typeof CustomerManagedPolicyReferenceSchema>

export const AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema = z
  .object({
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
  .meta({ ref: 'AttachCustomerManagedPolicyReferenceToPermissionSetRequest' })

export type AttachCustomerManagedPolicyReferenceToPermissionSetRequest = z.infer<
  typeof AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema
>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceQuotaExceededException' })

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const AttachManagedPolicyToPermissionSetResponseSchema = z
  .object({})
  .meta({ ref: 'AttachManagedPolicyToPermissionSetResponse' })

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
  .meta({ ref: 'ManagedPolicyArn' })

export type ManagedPolicyArn = z.infer<typeof ManagedPolicyArnSchema>

export const AttachManagedPolicyToPermissionSetRequestSchema = z
  .object({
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
      z
        .any()
        .meta({ description: 'The AWS managed policy ARN to be attached to a permission set.' }),
    ),
  })
  .meta({ ref: 'AttachManagedPolicyToPermissionSetRequest' })

export type AttachManagedPolicyToPermissionSetRequest = z.infer<
  typeof AttachManagedPolicyToPermissionSetRequestSchema
>

export const StatusValuesSchema = z
  .enum(['IN_PROGRESS', 'FAILED', 'SUCCEEDED'])
  .meta({ ref: 'StatusValues' })

export type StatusValues = z.infer<typeof StatusValuesSchema>

export const UUIdSchema = z
  .string()
  .regex(/\b[0-9a-f]{8}\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\b[0-9a-f]{12}\b/)
  .length(36)
  .meta({ ref: 'UUId' })

export type UUId = z.infer<typeof UUIdSchema>

export const ReasonSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{Z}\p{S}\p{N}\p{P}]*/u)
  .meta({ ref: 'Reason' })

export type Reason = z.infer<typeof ReasonSchema>

export const TargetIdSchema = z
  .string()
  .regex(/\d{12}/)
  .length(12)
  .meta({ ref: 'TargetId' })

export type TargetId = z.infer<typeof TargetIdSchema>

export const TargetTypeSchema = z.literal('AWS_ACCOUNT').meta({ ref: 'TargetType' })

export type TargetType = z.infer<typeof TargetTypeSchema>

export const PrincipalTypeSchema = z.enum(['USER', 'GROUP']).meta({ ref: 'PrincipalType' })

export type PrincipalType = z.infer<typeof PrincipalTypeSchema>

export const PrincipalIdSchema = z
  .string()
  .regex(
    /^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$/,
  )
  .min(1)
  .max(47)
  .meta({ ref: 'PrincipalId' })

export type PrincipalId = z.infer<typeof PrincipalIdSchema>

export const DateSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Date' })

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
  .meta({ ref: 'AccountAssignmentOperationStatus' })

export type AccountAssignmentOperationStatus = z.infer<
  typeof AccountAssignmentOperationStatusSchema
>

export const CreateAccountAssignmentResponseSchema = z
  .object({
    AccountAssignmentCreationStatus: z
      .intersection(
        AccountAssignmentOperationStatusSchema,
        z
          .any()
          .meta({
            description: 'The status object for the account assignment creation operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateAccountAssignmentResponse' })

export type CreateAccountAssignmentResponse = z.infer<typeof CreateAccountAssignmentResponseSchema>

export const CreateAccountAssignmentRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateAccountAssignmentRequest' })

export type CreateAccountAssignmentRequest = z.infer<typeof CreateAccountAssignmentRequestSchema>

export const CreateInstanceAccessControlAttributeConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'CreateInstanceAccessControlAttributeConfigurationResponse' })

export type CreateInstanceAccessControlAttributeConfigurationResponse = z.infer<
  typeof CreateInstanceAccessControlAttributeConfigurationResponseSchema
>

export const AccessControlAttributeKeySchema = z
  .string()
  .regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]+/u)
  .min(1)
  .max(128)
  .meta({ ref: 'AccessControlAttributeKey' })

export type AccessControlAttributeKey = z.infer<typeof AccessControlAttributeKeySchema>

export const AccessControlAttributeValueSourceSchema = z
  .string()
  .regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@\[\]\{\}\$\\"]*/u)
  .min(0)
  .max(256)
  .meta({ ref: 'AccessControlAttributeValueSource' })

export type AccessControlAttributeValueSource = z.infer<
  typeof AccessControlAttributeValueSourceSchema
>

export const AccessControlAttributeValueSourceListSchema = z
  .array(AccessControlAttributeValueSourceSchema)
  .length(1)
  .meta({ ref: 'AccessControlAttributeValueSourceList' })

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
  .meta({ ref: 'AccessControlAttributeValue' })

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
  .meta({ ref: 'AccessControlAttribute' })

export type AccessControlAttribute = z.infer<typeof AccessControlAttributeSchema>

export const AccessControlAttributeListSchema = z
  .array(AccessControlAttributeSchema)
  .min(0)
  .max(50)
  .meta({ ref: 'AccessControlAttributeList' })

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
  .meta({ ref: 'InstanceAccessControlAttributeConfiguration' })

export type InstanceAccessControlAttributeConfiguration = z.infer<
  typeof InstanceAccessControlAttributeConfigurationSchema
>

export const CreateInstanceAccessControlAttributeConfigurationRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateInstanceAccessControlAttributeConfigurationRequest' })

export type CreateInstanceAccessControlAttributeConfigurationRequest = z.infer<
  typeof CreateInstanceAccessControlAttributeConfigurationRequestSchema
>

export const PermissionSetNameSchema = z
  .string()
  .regex(/[\w+=,.@-]+/)
  .min(1)
  .max(32)
  .meta({ ref: 'PermissionSetName' })

export type PermissionSetName = z.infer<typeof PermissionSetNameSchema>

export const PermissionSetDescriptionSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A0-\u00FF]*/)
  .min(1)
  .max(700)
  .meta({ ref: 'PermissionSetDescription' })

export type PermissionSetDescription = z.infer<typeof PermissionSetDescriptionSchema>

export const DurationSchema = z
  .string()
  .regex(
    /^(-?)P(?=\d|T\d)(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)([DW]))?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$/,
  )
  .min(1)
  .max(100)
  .meta({ ref: 'Duration' })

export type Duration = z.infer<typeof DurationSchema>

export const RelayStateSchema = z
  .string()
  .regex(/[a-zA-Z0-9&$@#\\\/%?=~\-_'"|!:,.;*+\[\]\ \(\)\{\}]+/)
  .min(1)
  .max(240)
  .meta({ ref: 'RelayState' })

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
  .meta({ ref: 'PermissionSet' })

export type PermissionSet = z.infer<typeof PermissionSetSchema>

export const CreatePermissionSetResponseSchema = z
  .object({
    PermissionSet: z
      .intersection(
        PermissionSetSchema,
        z.any().meta({ description: 'Defines the level of access on an AWS account.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreatePermissionSetResponse' })

export type CreatePermissionSetResponse = z.infer<typeof CreatePermissionSetResponseSchema>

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
  .min(0)
  .max(256)
  .meta({ ref: 'TagValue' })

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
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(50).meta({ ref: 'TagList' })

export type TagList = z.infer<typeof TagListSchema>

export const CreatePermissionSetRequestSchema = z
  .object({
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
  .meta({ ref: 'CreatePermissionSetRequest' })

export type CreatePermissionSetRequest = z.infer<typeof CreatePermissionSetRequestSchema>

export const DeleteAccountAssignmentResponseSchema = z
  .object({
    AccountAssignmentDeletionStatus: z
      .intersection(
        AccountAssignmentOperationStatusSchema,
        z
          .any()
          .meta({
            description: 'The status object for the account assignment deletion operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteAccountAssignmentResponse' })

export type DeleteAccountAssignmentResponse = z.infer<typeof DeleteAccountAssignmentResponseSchema>

export const DeleteAccountAssignmentRequestSchema = z
  .object({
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
  .meta({ ref: 'DeleteAccountAssignmentRequest' })

export type DeleteAccountAssignmentRequest = z.infer<typeof DeleteAccountAssignmentRequestSchema>

export const DeleteInlinePolicyFromPermissionSetResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteInlinePolicyFromPermissionSetResponse' })

export type DeleteInlinePolicyFromPermissionSetResponse = z.infer<
  typeof DeleteInlinePolicyFromPermissionSetResponseSchema
>

export const DeleteInlinePolicyFromPermissionSetRequestSchema = z
  .object({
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
  .meta({ ref: 'DeleteInlinePolicyFromPermissionSetRequest' })

export type DeleteInlinePolicyFromPermissionSetRequest = z.infer<
  typeof DeleteInlinePolicyFromPermissionSetRequestSchema
>

export const DeleteInstanceAccessControlAttributeConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteInstanceAccessControlAttributeConfigurationResponse' })

export type DeleteInstanceAccessControlAttributeConfigurationResponse = z.infer<
  typeof DeleteInstanceAccessControlAttributeConfigurationResponseSchema
>

export const DeleteInstanceAccessControlAttributeConfigurationRequestSchema = z
  .object({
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
  .meta({ ref: 'DeleteInstanceAccessControlAttributeConfigurationRequest' })

export type DeleteInstanceAccessControlAttributeConfigurationRequest = z.infer<
  typeof DeleteInstanceAccessControlAttributeConfigurationRequestSchema
>

export const DeletePermissionSetResponseSchema = z
  .object({})
  .meta({ ref: 'DeletePermissionSetResponse' })

export type DeletePermissionSetResponse = z.infer<typeof DeletePermissionSetResponseSchema>

export const DeletePermissionSetRequestSchema = z
  .object({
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
  .meta({ ref: 'DeletePermissionSetRequest' })

export type DeletePermissionSetRequest = z.infer<typeof DeletePermissionSetRequestSchema>

export const DeletePermissionsBoundaryFromPermissionSetResponseSchema = z
  .object({})
  .meta({ ref: 'DeletePermissionsBoundaryFromPermissionSetResponse' })

export type DeletePermissionsBoundaryFromPermissionSetResponse = z.infer<
  typeof DeletePermissionsBoundaryFromPermissionSetResponseSchema
>

export const DeletePermissionsBoundaryFromPermissionSetRequestSchema = z
  .object({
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
  .meta({ ref: 'DeletePermissionsBoundaryFromPermissionSetRequest' })

export type DeletePermissionsBoundaryFromPermissionSetRequest = z.infer<
  typeof DeletePermissionsBoundaryFromPermissionSetRequestSchema
>

export const DescribeAccountAssignmentCreationStatusResponseSchema = z
  .object({
    AccountAssignmentCreationStatus: z
      .intersection(
        AccountAssignmentOperationStatusSchema,
        z
          .any()
          .meta({
            description: 'The status object for the account assignment creation operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAccountAssignmentCreationStatusResponse' })

export type DescribeAccountAssignmentCreationStatusResponse = z.infer<
  typeof DescribeAccountAssignmentCreationStatusResponseSchema
>

export const DescribeAccountAssignmentCreationStatusRequestSchema = z
  .object({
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
  .meta({ ref: 'DescribeAccountAssignmentCreationStatusRequest' })

export type DescribeAccountAssignmentCreationStatusRequest = z.infer<
  typeof DescribeAccountAssignmentCreationStatusRequestSchema
>

export const DescribeAccountAssignmentDeletionStatusResponseSchema = z
  .object({
    AccountAssignmentDeletionStatus: z
      .intersection(
        AccountAssignmentOperationStatusSchema,
        z
          .any()
          .meta({
            description: 'The status object for the account assignment deletion operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAccountAssignmentDeletionStatusResponse' })

export type DescribeAccountAssignmentDeletionStatusResponse = z.infer<
  typeof DescribeAccountAssignmentDeletionStatusResponseSchema
>

export const DescribeAccountAssignmentDeletionStatusRequestSchema = z
  .object({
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
  .meta({ ref: 'DescribeAccountAssignmentDeletionStatusRequest' })

export type DescribeAccountAssignmentDeletionStatusRequest = z.infer<
  typeof DescribeAccountAssignmentDeletionStatusRequestSchema
>

export const InstanceAccessControlAttributeConfigurationStatusSchema = z
  .enum(['ENABLED', 'CREATION_IN_PROGRESS', 'CREATION_FAILED'])
  .meta({ ref: 'InstanceAccessControlAttributeConfigurationStatus' })

export type InstanceAccessControlAttributeConfigurationStatus = z.infer<
  typeof InstanceAccessControlAttributeConfigurationStatusSchema
>

export const InstanceAccessControlAttributeConfigurationStatusReasonSchema = z
  .string()
  .meta({ ref: 'InstanceAccessControlAttributeConfigurationStatusReason' })

export type InstanceAccessControlAttributeConfigurationStatusReason = z.infer<
  typeof InstanceAccessControlAttributeConfigurationStatusReasonSchema
>

export const DescribeInstanceAccessControlAttributeConfigurationResponseSchema = z
  .object({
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
            description:
              'Provides more details about the current status of the specified attribute.',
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
  .meta({ ref: 'DescribeInstanceAccessControlAttributeConfigurationResponse' })

export type DescribeInstanceAccessControlAttributeConfigurationResponse = z.infer<
  typeof DescribeInstanceAccessControlAttributeConfigurationResponseSchema
>

export const DescribeInstanceAccessControlAttributeConfigurationRequestSchema = z
  .object({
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
  .meta({ ref: 'DescribeInstanceAccessControlAttributeConfigurationRequest' })

export type DescribeInstanceAccessControlAttributeConfigurationRequest = z.infer<
  typeof DescribeInstanceAccessControlAttributeConfigurationRequestSchema
>

export const DescribePermissionSetResponseSchema = z
  .object({
    PermissionSet: z
      .intersection(
        PermissionSetSchema,
        z.any().meta({ description: 'Describes the level of access on an AWS account.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribePermissionSetResponse' })

export type DescribePermissionSetResponse = z.infer<typeof DescribePermissionSetResponseSchema>

export const DescribePermissionSetRequestSchema = z
  .object({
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
  .meta({ ref: 'DescribePermissionSetRequest' })

export type DescribePermissionSetRequest = z.infer<typeof DescribePermissionSetRequestSchema>

export const AccountIdSchema = z
  .string()
  .regex(/\d{12}/)
  .length(12)
  .meta({ ref: 'AccountId' })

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
  .meta({ ref: 'PermissionSetProvisioningStatus' })

export type PermissionSetProvisioningStatus = z.infer<typeof PermissionSetProvisioningStatusSchema>

export const DescribePermissionSetProvisioningStatusResponseSchema = z
  .object({
    PermissionSetProvisioningStatus: z
      .intersection(
        PermissionSetProvisioningStatusSchema,
        z
          .any()
          .meta({
            description: 'The status object for the permission set provisioning operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribePermissionSetProvisioningStatusResponse' })

export type DescribePermissionSetProvisioningStatusResponse = z.infer<
  typeof DescribePermissionSetProvisioningStatusResponseSchema
>

export const DescribePermissionSetProvisioningStatusRequestSchema = z
  .object({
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
  .meta({ ref: 'DescribePermissionSetProvisioningStatusRequest' })

export type DescribePermissionSetProvisioningStatusRequest = z.infer<
  typeof DescribePermissionSetProvisioningStatusRequestSchema
>

export const DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema = z
  .object({})
  .meta({ ref: 'DetachCustomerManagedPolicyReferenceFromPermissionSetResponse' })

export type DetachCustomerManagedPolicyReferenceFromPermissionSetResponse = z.infer<
  typeof DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema
>

export const DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema = z
  .object({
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
  .meta({ ref: 'DetachCustomerManagedPolicyReferenceFromPermissionSetRequest' })

export type DetachCustomerManagedPolicyReferenceFromPermissionSetRequest = z.infer<
  typeof DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema
>

export const DetachManagedPolicyFromPermissionSetResponseSchema = z
  .object({})
  .meta({ ref: 'DetachManagedPolicyFromPermissionSetResponse' })

export type DetachManagedPolicyFromPermissionSetResponse = z.infer<
  typeof DetachManagedPolicyFromPermissionSetResponseSchema
>

export const DetachManagedPolicyFromPermissionSetRequestSchema = z
  .object({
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
  .meta({ ref: 'DetachManagedPolicyFromPermissionSetRequest' })

export type DetachManagedPolicyFromPermissionSetRequest = z.infer<
  typeof DetachManagedPolicyFromPermissionSetRequestSchema
>

export const PermissionSetPolicyDocumentSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .min(1)
  .max(10240)
  .meta({ ref: 'PermissionSetPolicyDocument' })

export type PermissionSetPolicyDocument = z.infer<typeof PermissionSetPolicyDocumentSchema>

export const GetInlinePolicyForPermissionSetResponseSchema = z
  .object({
    InlinePolicy: z
      .intersection(
        PermissionSetPolicyDocumentSchema,
        z.any().meta({ description: 'The inline policy that is attached to the permission set.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetInlinePolicyForPermissionSetResponse' })

export type GetInlinePolicyForPermissionSetResponse = z.infer<
  typeof GetInlinePolicyForPermissionSetResponseSchema
>

export const GetInlinePolicyForPermissionSetRequestSchema = z
  .object({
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
  .meta({ ref: 'GetInlinePolicyForPermissionSetRequest' })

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
  .meta({ ref: 'PermissionsBoundary' })

export type PermissionsBoundary = z.infer<typeof PermissionsBoundarySchema>

export const GetPermissionsBoundaryForPermissionSetResponseSchema = z
  .object({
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
  .meta({ ref: 'GetPermissionsBoundaryForPermissionSetResponse' })

export type GetPermissionsBoundaryForPermissionSetResponse = z.infer<
  typeof GetPermissionsBoundaryForPermissionSetResponseSchema
>

export const GetPermissionsBoundaryForPermissionSetRequestSchema = z
  .object({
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
  .meta({ ref: 'GetPermissionsBoundaryForPermissionSetRequest' })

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
  .meta({ ref: 'AccountAssignmentOperationStatusMetadata' })

export type AccountAssignmentOperationStatusMetadata = z.infer<
  typeof AccountAssignmentOperationStatusMetadataSchema
>

export const AccountAssignmentOperationStatusListSchema = z
  .array(AccountAssignmentOperationStatusMetadataSchema)
  .meta({ ref: 'AccountAssignmentOperationStatusList' })

export type AccountAssignmentOperationStatusList = z.infer<
  typeof AccountAssignmentOperationStatusListSchema
>

export const TokenSchema = z
  .string()
  .regex(/^[-a-zA-Z0-9+=\/_]*/)
  .max(2048)
  .meta({ ref: 'Token' })

export type Token = z.infer<typeof TokenSchema>

export const ListAccountAssignmentCreationStatusResponseSchema = z
  .object({
    AccountAssignmentsCreationStatus: z
      .intersection(
        AccountAssignmentOperationStatusListSchema,
        z
          .any()
          .meta({
            description: 'The status object for the account assignment creation operation.',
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
  .meta({ ref: 'ListAccountAssignmentCreationStatusResponse' })

export type ListAccountAssignmentCreationStatusResponse = z.infer<
  typeof ListAccountAssignmentCreationStatusResponseSchema
>

export const MaxResultsSchema = z.int().min(1).max(100).meta({ ref: 'MaxResults' })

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
  .meta({ ref: 'OperationStatusFilter' })

export type OperationStatusFilter = z.infer<typeof OperationStatusFilterSchema>

export const ListAccountAssignmentCreationStatusRequestSchema = z
  .object({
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
        z
          .any()
          .meta({ description: 'The maximum number of results to display for the assignment.' }),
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
  .meta({ ref: 'ListAccountAssignmentCreationStatusRequest' })

export type ListAccountAssignmentCreationStatusRequest = z.infer<
  typeof ListAccountAssignmentCreationStatusRequestSchema
>

export const ListAccountAssignmentDeletionStatusResponseSchema = z
  .object({
    AccountAssignmentsDeletionStatus: z
      .intersection(
        AccountAssignmentOperationStatusListSchema,
        z
          .any()
          .meta({
            description: 'The status object for the account assignment deletion operation.',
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
  .meta({ ref: 'ListAccountAssignmentDeletionStatusResponse' })

export type ListAccountAssignmentDeletionStatusResponse = z.infer<
  typeof ListAccountAssignmentDeletionStatusResponseSchema
>

export const ListAccountAssignmentDeletionStatusRequestSchema = z
  .object({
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
        z
          .any()
          .meta({ description: 'The maximum number of results to display for the assignment.' }),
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
  .meta({ ref: 'ListAccountAssignmentDeletionStatusRequest' })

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
  .meta({ ref: 'AccountAssignment' })

export type AccountAssignment = z.infer<typeof AccountAssignmentSchema>

export const AccountAssignmentListSchema = z
  .array(AccountAssignmentSchema)
  .meta({ ref: 'AccountAssignmentList' })

export type AccountAssignmentList = z.infer<typeof AccountAssignmentListSchema>

export const ListAccountAssignmentsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListAccountAssignmentsResponse' })

export type ListAccountAssignmentsResponse = z.infer<typeof ListAccountAssignmentsResponseSchema>

export const ListAccountAssignmentsRequestSchema = z
  .object({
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
      z
        .any()
        .meta({ description: 'The ARN of the permission set from which to list assignments.' }),
    ),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({ description: 'The maximum number of results to display for the assignment.' }),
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
  .meta({ ref: 'ListAccountAssignmentsRequest' })

export type ListAccountAssignmentsRequest = z.infer<typeof ListAccountAssignmentsRequestSchema>

export const AccountListSchema = z.array(AccountIdSchema).meta({ ref: 'AccountList' })

export type AccountList = z.infer<typeof AccountListSchema>

export const ListAccountsForProvisionedPermissionSetResponseSchema = z
  .object({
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
  .meta({ ref: 'ListAccountsForProvisionedPermissionSetResponse' })

export type ListAccountsForProvisionedPermissionSetResponse = z.infer<
  typeof ListAccountsForProvisionedPermissionSetResponseSchema
>

export const ProvisioningStatusSchema = z
  .enum(['LATEST_PERMISSION_SET_PROVISIONED', 'LATEST_PERMISSION_SET_NOT_PROVISIONED'])
  .meta({ ref: 'ProvisioningStatus' })

export type ProvisioningStatus = z.infer<typeof ProvisioningStatusSchema>

export const ListAccountsForProvisionedPermissionSetRequestSchema = z
  .object({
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
  .meta({ ref: 'ListAccountsForProvisionedPermissionSetRequest' })

export type ListAccountsForProvisionedPermissionSetRequest = z.infer<
  typeof ListAccountsForProvisionedPermissionSetRequestSchema
>

export const CustomerManagedPolicyReferenceListSchema = z
  .array(CustomerManagedPolicyReferenceSchema)
  .meta({ ref: 'CustomerManagedPolicyReferenceList' })

export type CustomerManagedPolicyReferenceList = z.infer<
  typeof CustomerManagedPolicyReferenceListSchema
>

export const ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema = z
  .object({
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
  .meta({ ref: 'ListCustomerManagedPolicyReferencesInPermissionSetResponse' })

export type ListCustomerManagedPolicyReferencesInPermissionSetResponse = z.infer<
  typeof ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema
>

export const ListCustomerManagedPolicyReferencesInPermissionSetRequestSchema = z
  .object({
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
        z
          .any()
          .meta({ description: 'The maximum number of results to display for the list call.' }),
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
  .meta({ ref: 'ListCustomerManagedPolicyReferencesInPermissionSetRequest' })

export type ListCustomerManagedPolicyReferencesInPermissionSetRequest = z.infer<
  typeof ListCustomerManagedPolicyReferencesInPermissionSetRequestSchema
>

export const IdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-]*/)
  .min(1)
  .max(64)
  .meta({ ref: 'Id' })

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
  .meta({ ref: 'InstanceMetadata' })

export type InstanceMetadata = z.infer<typeof InstanceMetadataSchema>

export const InstanceListSchema = z.array(InstanceMetadataSchema).meta({ ref: 'InstanceList' })

export type InstanceList = z.infer<typeof InstanceListSchema>

export const ListInstancesResponseSchema = z
  .object({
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
  .meta({ ref: 'ListInstancesResponse' })

export type ListInstancesResponse = z.infer<typeof ListInstancesResponseSchema>

export const ListInstancesRequestSchema = z
  .object({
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
  .meta({ ref: 'ListInstancesRequest' })

export type ListInstancesRequest = z.infer<typeof ListInstancesRequestSchema>

export const NameSchema = z.string().min(1).max(100).meta({ ref: 'Name' })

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
  .meta({ ref: 'AttachedManagedPolicy' })

export type AttachedManagedPolicy = z.infer<typeof AttachedManagedPolicySchema>

export const AttachedManagedPolicyListSchema = z
  .array(AttachedManagedPolicySchema)
  .meta({ ref: 'AttachedManagedPolicyList' })

export type AttachedManagedPolicyList = z.infer<typeof AttachedManagedPolicyListSchema>

export const ListManagedPoliciesInPermissionSetResponseSchema = z
  .object({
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
  .meta({ ref: 'ListManagedPoliciesInPermissionSetResponse' })

export type ListManagedPoliciesInPermissionSetResponse = z.infer<
  typeof ListManagedPoliciesInPermissionSetResponseSchema
>

export const ListManagedPoliciesInPermissionSetRequestSchema = z
  .object({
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
  .meta({ ref: 'ListManagedPoliciesInPermissionSetRequest' })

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
  .meta({ ref: 'PermissionSetProvisioningStatusMetadata' })

export type PermissionSetProvisioningStatusMetadata = z.infer<
  typeof PermissionSetProvisioningStatusMetadataSchema
>

export const PermissionSetProvisioningStatusListSchema = z
  .array(PermissionSetProvisioningStatusMetadataSchema)
  .meta({ ref: 'PermissionSetProvisioningStatusList' })

export type PermissionSetProvisioningStatusList = z.infer<
  typeof PermissionSetProvisioningStatusListSchema
>

export const ListPermissionSetProvisioningStatusResponseSchema = z
  .object({
    PermissionSetsProvisioningStatus: z
      .intersection(
        PermissionSetProvisioningStatusListSchema,
        z
          .any()
          .meta({
            description: 'The status object for the permission set provisioning operation.',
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
  .meta({ ref: 'ListPermissionSetProvisioningStatusResponse' })

export type ListPermissionSetProvisioningStatusResponse = z.infer<
  typeof ListPermissionSetProvisioningStatusResponseSchema
>

export const ListPermissionSetProvisioningStatusRequestSchema = z
  .object({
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
        z
          .any()
          .meta({ description: 'The maximum number of results to display for the assignment.' }),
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
  .meta({ ref: 'ListPermissionSetProvisioningStatusRequest' })

export type ListPermissionSetProvisioningStatusRequest = z.infer<
  typeof ListPermissionSetProvisioningStatusRequestSchema
>

export const PermissionSetListSchema = z
  .array(PermissionSetArnSchema)
  .meta({ ref: 'PermissionSetList' })

export type PermissionSetList = z.infer<typeof PermissionSetListSchema>

export const ListPermissionSetsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListPermissionSetsResponse' })

export type ListPermissionSetsResponse = z.infer<typeof ListPermissionSetsResponseSchema>

export const ListPermissionSetsRequestSchema = z
  .object({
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
        z
          .any()
          .meta({ description: 'The maximum number of results to display for the assignment.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPermissionSetsRequest' })

export type ListPermissionSetsRequest = z.infer<typeof ListPermissionSetsRequestSchema>

export const ListPermissionSetsProvisionedToAccountResponseSchema = z
  .object({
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
  .meta({ ref: 'ListPermissionSetsProvisionedToAccountResponse' })

export type ListPermissionSetsProvisionedToAccountResponse = z.infer<
  typeof ListPermissionSetsProvisionedToAccountResponseSchema
>

export const ListPermissionSetsProvisionedToAccountRequestSchema = z
  .object({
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
          .meta({
            description: 'The status object for the permission set provisioning operation.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({ description: 'The maximum number of results to display for the assignment.' }),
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
  .meta({ ref: 'ListPermissionSetsProvisionedToAccountRequest' })

export type ListPermissionSetsProvisionedToAccountRequest = z.infer<
  typeof ListPermissionSetsProvisionedToAccountRequestSchema
>

export const ListTagsForResourceResponseSchema = z
  .object({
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
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const TaggableResourceArnSchema = z
  .string()
  .regex(
    /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::permissionSet\/(sso)?ins-[a-zA-Z0-9-.]{16}\/ps-[a-zA-Z0-9-.\/]{16}/,
  )
  .min(10)
  .max(2048)
  .meta({ ref: 'TaggableResourceArn' })

export type TaggableResourceArn = z.infer<typeof TaggableResourceArnSchema>

export const ListTagsForResourceRequestSchema = z
  .object({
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
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ProvisionPermissionSetResponseSchema = z
  .object({
    PermissionSetProvisioningStatus: z
      .intersection(
        PermissionSetProvisioningStatusSchema,
        z
          .any()
          .meta({
            description: 'The status object for the permission set provisioning operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ProvisionPermissionSetResponse' })

export type ProvisionPermissionSetResponse = z.infer<typeof ProvisionPermissionSetResponseSchema>

export const ProvisionTargetTypeSchema = z
  .enum(['AWS_ACCOUNT', 'ALL_PROVISIONED_ACCOUNTS'])
  .meta({ ref: 'ProvisionTargetType' })

export type ProvisionTargetType = z.infer<typeof ProvisionTargetTypeSchema>

export const ProvisionPermissionSetRequestSchema = z
  .object({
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
  .meta({ ref: 'ProvisionPermissionSetRequest' })

export type ProvisionPermissionSetRequest = z.infer<typeof ProvisionPermissionSetRequestSchema>

export const PutInlinePolicyToPermissionSetResponseSchema = z
  .object({})
  .meta({ ref: 'PutInlinePolicyToPermissionSetResponse' })

export type PutInlinePolicyToPermissionSetResponse = z.infer<
  typeof PutInlinePolicyToPermissionSetResponseSchema
>

export const PutInlinePolicyToPermissionSetRequestSchema = z
  .object({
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
  .meta({ ref: 'PutInlinePolicyToPermissionSetRequest' })

export type PutInlinePolicyToPermissionSetRequest = z.infer<
  typeof PutInlinePolicyToPermissionSetRequestSchema
>

export const PutPermissionsBoundaryToPermissionSetResponseSchema = z
  .object({})
  .meta({ ref: 'PutPermissionsBoundaryToPermissionSetResponse' })

export type PutPermissionsBoundaryToPermissionSetResponse = z.infer<
  typeof PutPermissionsBoundaryToPermissionSetResponseSchema
>

export const PutPermissionsBoundaryToPermissionSetRequestSchema = z
  .object({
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
  .meta({ ref: 'PutPermissionsBoundaryToPermissionSetRequest' })

export type PutPermissionsBoundaryToPermissionSetRequest = z.infer<
  typeof PutPermissionsBoundaryToPermissionSetRequestSchema
>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z
  .object({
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
      z
        .any()
        .meta({ description: 'A set of key-value pairs that are used to manage the resource.' }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z
  .object({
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
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateInstanceAccessControlAttributeConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateInstanceAccessControlAttributeConfigurationResponse' })

export type UpdateInstanceAccessControlAttributeConfigurationResponse = z.infer<
  typeof UpdateInstanceAccessControlAttributeConfigurationResponseSchema
>

export const UpdateInstanceAccessControlAttributeConfigurationRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateInstanceAccessControlAttributeConfigurationRequest' })

export type UpdateInstanceAccessControlAttributeConfigurationRequest = z.infer<
  typeof UpdateInstanceAccessControlAttributeConfigurationRequestSchema
>

export const UpdatePermissionSetResponseSchema = z
  .object({})
  .meta({ ref: 'UpdatePermissionSetResponse' })

export type UpdatePermissionSetResponse = z.infer<typeof UpdatePermissionSetResponseSchema>

export const UpdatePermissionSetRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdatePermissionSetRequest' })

export type UpdatePermissionSetRequest = z.infer<typeof UpdatePermissionSetRequestSchema>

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
