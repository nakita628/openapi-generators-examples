import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AttachCustomerManagedPolicyReferenceToPermissionSetResponse' }),
)

export type AttachCustomerManagedPolicyReferenceToPermissionSetResponse = v.InferOutput<
  typeof AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema
>

export const InstanceArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::instance\/(sso)?ins-[a-zA-Z0-9-.]{16}/,
    ),
    v.minCodePoints(10),
    v.maxCodePoints(1224),
  ),
  v.metadata({ ref: 'InstanceArn' }),
)

export type InstanceArn = v.InferOutput<typeof InstanceArnSchema>

export const PermissionSetArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::permissionSet\/(sso)?ins-[a-zA-Z0-9-.]{16}\/ps-[a-zA-Z0-9-.\/]{16}/,
    ),
    v.minCodePoints(10),
    v.maxCodePoints(1224),
  ),
  v.metadata({ ref: 'PermissionSetArn' }),
)

export type PermissionSetArn = v.InferOutput<typeof PermissionSetArnSchema>

export const ManagedPolicyNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'ManagedPolicyName' }),
)

export type ManagedPolicyName = v.InferOutput<typeof ManagedPolicyNameSchema>

export const ManagedPolicyPathSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/((\/[A-Za-z0-9\.,\+@=_-]+)*)\//),
    v.minCodePoints(1),
    v.maxCodePoints(512),
  ),
  v.metadata({ ref: 'ManagedPolicyPath' }),
)

export type ManagedPolicyPath = v.InferOutput<typeof ManagedPolicyPathSchema>

export const CustomerManagedPolicyReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        ManagedPolicyNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the IAM policy that you have configured in each account where you want to deploy your permission set.',
          ),
        ),
      ]),
      Path: v.optional(
        v.intersect([
          ManagedPolicyPathSchema,
          v.pipe(
            v.any(),
            v.description(
              'The path to the IAM policy that you have configured in each account where you want to deploy your permission set. The default is <code>/</code>. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-friendly-names">Friendly names and paths</a> in the <i>IAM User Guide</i>.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
    ),
  ),
  v.metadata({ ref: 'CustomerManagedPolicyReference' }),
)

export type CustomerManagedPolicyReference = v.InferOutput<
  typeof CustomerManagedPolicyReferenceSchema
>

export const AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
        ),
      ),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the <code>PermissionSet</code>.')),
    ]),
    CustomerManagedPolicyReference: v.intersect([
      CustomerManagedPolicyReferenceSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'AttachCustomerManagedPolicyReferenceToPermissionSetRequest' }),
)

export type AttachCustomerManagedPolicyReferenceToPermissionSetRequest = v.InferOutput<
  typeof AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema
>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const AttachManagedPolicyToPermissionSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AttachManagedPolicyToPermissionSetResponse' }),
)

export type AttachManagedPolicyToPermissionSetResponse = v.InferOutput<
  typeof AttachManagedPolicyToPermissionSetResponseSchema
>

export const ManagedPolicyArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):iam::aws:policy\/[\p{L}\p{M}\p{Z}\p{S}\p{N}\p{P}]+/u,
    ),
    v.minCodePoints(20),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'ManagedPolicyArn' }),
)

export type ManagedPolicyArn = v.InferOutput<typeof ManagedPolicyArnSchema>

export const AttachManagedPolicyToPermissionSetRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the <a>PermissionSet</a> that the managed policy should be attached to.',
        ),
      ),
    ]),
    ManagedPolicyArn: v.intersect([
      ManagedPolicyArnSchema,
      v.pipe(
        v.any(),
        v.description('The AWS managed policy ARN to be attached to a permission set.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'AttachManagedPolicyToPermissionSetRequest' }),
)

export type AttachManagedPolicyToPermissionSetRequest = v.InferOutput<
  typeof AttachManagedPolicyToPermissionSetRequestSchema
>

export const StatusValuesSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'FAILED', 'SUCCEEDED']),
  v.metadata({ ref: 'StatusValues' }),
)

export type StatusValues = v.InferOutput<typeof StatusValuesSchema>

export const UUIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/\b[0-9a-f]{8}\b-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-\b[0-9a-f]{12}\b/),
    v.codePoints(36),
  ),
  v.metadata({ ref: 'UUId' }),
)

export type UUId = v.InferOutput<typeof UUIdSchema>

export const ReasonSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\p{L}\p{M}\p{Z}\p{S}\p{N}\p{P}]*/u)),
  v.metadata({ ref: 'Reason' }),
)

export type Reason = v.InferOutput<typeof ReasonSchema>

export const TargetIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\d{12}/), v.codePoints(12)),
  v.metadata({ ref: 'TargetId' }),
)

export type TargetId = v.InferOutput<typeof TargetIdSchema>

export const TargetTypeSchema = v.pipe(v.literal('AWS_ACCOUNT'), v.metadata({ ref: 'TargetType' }))

export type TargetType = v.InferOutput<typeof TargetTypeSchema>

export const PrincipalTypeSchema = v.pipe(
  v.picklist(['USER', 'GROUP']),
  v.metadata({ ref: 'PrincipalType' }),
)

export type PrincipalType = v.InferOutput<typeof PrincipalTypeSchema>

export const PrincipalIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(47),
  ),
  v.metadata({ ref: 'PrincipalId' }),
)

export type PrincipalId = v.InferOutput<typeof PrincipalIdSchema>

export const DateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Date' }),
)

export type Date = v.InferOutput<typeof DateSchema>

export const AccountAssignmentOperationStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          StatusValuesSchema,
          v.pipe(v.any(), v.description('The status of the permission set provisioning process.')),
        ]),
        RequestId: v.intersect([
          UUIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
            ),
          ),
        ]),
        FailureReason: v.intersect([
          ReasonSchema,
          v.pipe(
            v.any(),
            v.description(
              'The message that contains an error or exception in case of an operation failure.',
            ),
          ),
        ]),
        TargetId: v.intersect([
          TargetIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
            ),
          ),
        ]),
        TargetType: v.intersect([
          TargetTypeSchema,
          v.pipe(
            v.any(),
            v.description('The entity type for which the assignment will be created.'),
          ),
        ]),
        PermissionSetArn: v.intersect([
          PermissionSetArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the permission set. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
            ),
          ),
        ]),
        PrincipalType: v.intersect([
          PrincipalTypeSchema,
          v.pipe(
            v.any(),
            v.description('The entity type for which the assignment will be created.'),
          ),
        ]),
        PrincipalId: v.intersect([
          PrincipalIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
            ),
          ),
        ]),
        CreatedDate: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The date that the permission set was created.')),
        ]),
      }),
    ),
    v.description(
      'The status of the creation or deletion operation of an assignment that a principal needs to access an account.',
    ),
  ),
  v.metadata({ ref: 'AccountAssignmentOperationStatus' }),
)

export type AccountAssignmentOperationStatus = v.InferOutput<
  typeof AccountAssignmentOperationStatusSchema
>

export const CreateAccountAssignmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      AccountAssignmentCreationStatus: v.intersect([
        AccountAssignmentOperationStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status object for the account assignment creation operation.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAccountAssignmentResponse' }),
)

export type CreateAccountAssignmentResponse = v.InferOutput<
  typeof CreateAccountAssignmentResponseSchema
>

export const CreateAccountAssignmentRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    TargetId: v.intersect([
      TargetIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
        ),
      ),
    ]),
    TargetType: v.intersect([
      TargetTypeSchema,
      v.pipe(v.any(), v.description('The entity type for which the assignment will be created.')),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the permission set that the admin wants to grant the principal access to.',
        ),
      ),
    ]),
    PrincipalType: v.intersect([
      PrincipalTypeSchema,
      v.pipe(v.any(), v.description('The entity type for which the assignment will be created.')),
    ]),
    PrincipalId: v.intersect([
      PrincipalIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateAccountAssignmentRequest' }),
)

export type CreateAccountAssignmentRequest = v.InferOutput<
  typeof CreateAccountAssignmentRequestSchema
>

export const CreateInstanceAccessControlAttributeConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateInstanceAccessControlAttributeConfigurationResponse' }),
)

export type CreateInstanceAccessControlAttributeConfigurationResponse = v.InferOutput<
  typeof CreateInstanceAccessControlAttributeConfigurationResponseSchema
>

export const AccessControlAttributeKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]+/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'AccessControlAttributeKey' }),
)

export type AccessControlAttributeKey = v.InferOutput<typeof AccessControlAttributeKeySchema>

export const AccessControlAttributeValueSourceSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@\[\]\{\}\$\\"]*/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'AccessControlAttributeValueSource' }),
)

export type AccessControlAttributeValueSource = v.InferOutput<
  typeof AccessControlAttributeValueSourceSchema
>

export const AccessControlAttributeValueSourceListSchema = v.pipe(
  v.pipe(v.array(AccessControlAttributeValueSourceSchema), v.length(1)),
  v.metadata({ ref: 'AccessControlAttributeValueSourceList' }),
)

export type AccessControlAttributeValueSourceList = v.InferOutput<
  typeof AccessControlAttributeValueSourceListSchema
>

export const AccessControlAttributeValueSchema = v.pipe(
  v.pipe(
    v.object({
      Source: v.intersect([
        AccessControlAttributeValueSourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identity source to use when mapping a specified attribute to IAM Identity Center.',
          ),
        ),
      ]),
    }),
    v.description(
      'The value used for mapping a specified attribute to an identity source. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/attributemappingsconcept.html">Attribute mappings</a> in the <i>IAM Identity Center User Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'AccessControlAttributeValue' }),
)

export type AccessControlAttributeValue = v.InferOutput<typeof AccessControlAttributeValueSchema>

export const AccessControlAttributeSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        AccessControlAttributeKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the attribute associated with your identities in your identity source. This is used to map a specified attribute in your identity source with an attribute in IAM Identity Center.',
          ),
        ),
      ]),
      Value: v.intersect([
        AccessControlAttributeValueSchema,
        v.pipe(
          v.any(),
          v.description('The value used for mapping a specified attribute to an identity source.'),
        ),
      ]),
    }),
    v.description(
      'These are IAM Identity Center identity store attributes that you can configure for use in attributes-based access control (ABAC). You can create permissions policies that determine who can access your AWS resources based upon the configured attribute values. When you enable ABAC and specify <code>AccessControlAttributes</code>, IAM Identity Center passes the attribute values of the authenticated user into IAM for use in policy evaluation.',
    ),
  ),
  v.metadata({ ref: 'AccessControlAttribute' }),
)

export type AccessControlAttribute = v.InferOutput<typeof AccessControlAttributeSchema>

export const AccessControlAttributeListSchema = v.pipe(
  v.pipe(v.array(AccessControlAttributeSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'AccessControlAttributeList' }),
)

export type AccessControlAttributeList = v.InferOutput<typeof AccessControlAttributeListSchema>

export const InstanceAccessControlAttributeConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      AccessControlAttributes: v.intersect([
        AccessControlAttributeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lists the attributes that are configured for ABAC in the specified IAM Identity Center instance.',
          ),
        ),
      ]),
    }),
    v.description(
      'Specifies the attributes to add to your attribute-based access control (ABAC) configuration.',
    ),
  ),
  v.metadata({ ref: 'InstanceAccessControlAttributeConfiguration' }),
)

export type InstanceAccessControlAttributeConfiguration = v.InferOutput<
  typeof InstanceAccessControlAttributeConfigurationSchema
>

export const CreateInstanceAccessControlAttributeConfigurationRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed.',
        ),
      ),
    ]),
    InstanceAccessControlAttributeConfiguration: v.intersect([
      InstanceAccessControlAttributeConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the IAM Identity Center identity store attributes to add to your ABAC configuration. When using an external identity provider as an identity source, you can pass attributes through the SAML assertion. Doing so provides an alternative to configuring attributes from the IAM Identity Center identity store. If a SAML assertion passes any of these attributes, IAM Identity Center will replace the attribute value with the value from the IAM Identity Center identity store.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateInstanceAccessControlAttributeConfigurationRequest' }),
)

export type CreateInstanceAccessControlAttributeConfigurationRequest = v.InferOutput<
  typeof CreateInstanceAccessControlAttributeConfigurationRequestSchema
>

export const PermissionSetNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(32)),
  v.metadata({ ref: 'PermissionSetName' }),
)

export type PermissionSetName = v.InferOutput<typeof PermissionSetNameSchema>

export const PermissionSetDescriptionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A0-\u00FF]*/),
    v.minCodePoints(1),
    v.maxCodePoints(700),
  ),
  v.metadata({ ref: 'PermissionSetDescription' }),
)

export type PermissionSetDescription = v.InferOutput<typeof PermissionSetDescriptionSchema>

export const DurationSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(-?)P(?=\d|T\d)(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)([DW]))?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'Duration' }),
)

export type Duration = v.InferOutput<typeof DurationSchema>

export const RelayStateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[a-zA-Z0-9&$@#\\\/%?=~\-_'"|!:,.;*+\[\]\ \(\)\{\}]+/),
    v.minCodePoints(1),
    v.maxCodePoints(240),
  ),
  v.metadata({ ref: 'RelayState' }),
)

export type RelayState = v.InferOutput<typeof RelayStateSchema>

export const PermissionSetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          PermissionSetNameSchema,
          v.pipe(v.any(), v.description('The name of the permission set.')),
        ]),
        PermissionSetArn: v.intersect([
          PermissionSetArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the permission set. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
            ),
          ),
        ]),
        Description: v.intersect([
          PermissionSetDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the <a>PermissionSet</a>.')),
        ]),
        CreatedDate: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The date that the permission set was created.')),
        ]),
        SessionDuration: v.intersect([
          DurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The length of time that the application user sessions are valid for in the ISO-8601 standard.',
            ),
          ),
        ]),
        RelayState: v.intersect([
          RelayStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Used to redirect users within the application during the federation authentication process.',
            ),
          ),
        ]),
      }),
    ),
    v.description('An entity that contains IAM policies.'),
  ),
  v.metadata({ ref: 'PermissionSet' }),
)

export type PermissionSet = v.InferOutput<typeof PermissionSetSchema>

export const CreatePermissionSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      PermissionSet: v.intersect([
        PermissionSetSchema,
        v.pipe(v.any(), v.description('Defines the level of access on an AWS account.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreatePermissionSetResponse' }),
)

export type CreatePermissionSetResponse = v.InferOutput<typeof CreatePermissionSetResponseSchema>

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
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key for the tag.'))]),
      Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of the tag.'))]),
    }),
    v.description(
      'A set of key-value pairs that are used to manage the resource. Tags can only be applied to permission sets and cannot be applied to corresponding roles that IAM Identity Center creates in AWS accounts.',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreatePermissionSetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      PermissionSetNameSchema,
      v.pipe(v.any(), v.description('The name of the <a>PermissionSet</a>.')),
    ]),
    Description: v.optional(
      v.intersect([
        PermissionSetDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the <a>PermissionSet</a>.')),
      ]),
    ),
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    SessionDuration: v.optional(
      v.intersect([
        DurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The length of time that the application user sessions are valid in the ISO-8601 standard.',
          ),
        ),
      ]),
    ),
    RelayState: v.optional(
      v.intersect([
        RelayStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used to redirect users within the application during the federation authentication process.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags to attach to the new <a>PermissionSet</a>.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreatePermissionSetRequest' }),
)

export type CreatePermissionSetRequest = v.InferOutput<typeof CreatePermissionSetRequestSchema>

export const DeleteAccountAssignmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      AccountAssignmentDeletionStatus: v.intersect([
        AccountAssignmentOperationStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status object for the account assignment deletion operation.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteAccountAssignmentResponse' }),
)

export type DeleteAccountAssignmentResponse = v.InferOutput<
  typeof DeleteAccountAssignmentResponseSchema
>

export const DeleteAccountAssignmentRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    TargetId: v.intersect([
      TargetIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
        ),
      ),
    ]),
    TargetType: v.intersect([
      TargetTypeSchema,
      v.pipe(v.any(), v.description('The entity type for which the assignment will be deleted.')),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the permission set that will be used to remove access.'),
      ),
    ]),
    PrincipalType: v.intersect([
      PrincipalTypeSchema,
      v.pipe(v.any(), v.description('The entity type for which the assignment will be deleted.')),
    ]),
    PrincipalId: v.intersect([
      PrincipalIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteAccountAssignmentRequest' }),
)

export type DeleteAccountAssignmentRequest = v.InferOutput<
  typeof DeleteAccountAssignmentRequestSchema
>

export const DeleteInlinePolicyFromPermissionSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteInlinePolicyFromPermissionSetResponse' }),
)

export type DeleteInlinePolicyFromPermissionSetResponse = v.InferOutput<
  typeof DeleteInlinePolicyFromPermissionSetResponseSchema
>

export const DeleteInlinePolicyFromPermissionSetRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the permission set that will be used to remove access.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteInlinePolicyFromPermissionSetRequest' }),
)

export type DeleteInlinePolicyFromPermissionSetRequest = v.InferOutput<
  typeof DeleteInlinePolicyFromPermissionSetRequestSchema
>

export const DeleteInstanceAccessControlAttributeConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteInstanceAccessControlAttributeConfigurationResponse' }),
)

export type DeleteInstanceAccessControlAttributeConfigurationResponse = v.InferOutput<
  typeof DeleteInstanceAccessControlAttributeConfigurationResponseSchema
>

export const DeleteInstanceAccessControlAttributeConfigurationRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteInstanceAccessControlAttributeConfigurationRequest' }),
)

export type DeleteInstanceAccessControlAttributeConfigurationRequest = v.InferOutput<
  typeof DeleteInstanceAccessControlAttributeConfigurationRequestSchema
>

export const DeletePermissionSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeletePermissionSetResponse' }),
)

export type DeletePermissionSetResponse = v.InferOutput<typeof DeletePermissionSetResponseSchema>

export const DeletePermissionSetRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the permission set that should be deleted.')),
    ]),
  }),
  v.metadata({ ref: 'DeletePermissionSetRequest' }),
)

export type DeletePermissionSetRequest = v.InferOutput<typeof DeletePermissionSetRequestSchema>

export const DeletePermissionsBoundaryFromPermissionSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeletePermissionsBoundaryFromPermissionSetResponse' }),
)

export type DeletePermissionsBoundaryFromPermissionSetResponse = v.InferOutput<
  typeof DeletePermissionsBoundaryFromPermissionSetResponseSchema
>

export const DeletePermissionsBoundaryFromPermissionSetRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
        ),
      ),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the <code>PermissionSet</code>.')),
    ]),
  }),
  v.metadata({ ref: 'DeletePermissionsBoundaryFromPermissionSetRequest' }),
)

export type DeletePermissionsBoundaryFromPermissionSetRequest = v.InferOutput<
  typeof DeletePermissionsBoundaryFromPermissionSetRequestSchema
>

export const DescribeAccountAssignmentCreationStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      AccountAssignmentCreationStatus: v.intersect([
        AccountAssignmentOperationStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status object for the account assignment creation operation.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAccountAssignmentCreationStatusResponse' }),
)

export type DescribeAccountAssignmentCreationStatusResponse = v.InferOutput<
  typeof DescribeAccountAssignmentCreationStatusResponseSchema
>

export const DescribeAccountAssignmentCreationStatusRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    AccountAssignmentCreationRequestId: v.intersect([
      UUIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier that is used to track the request operation progress.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeAccountAssignmentCreationStatusRequest' }),
)

export type DescribeAccountAssignmentCreationStatusRequest = v.InferOutput<
  typeof DescribeAccountAssignmentCreationStatusRequestSchema
>

export const DescribeAccountAssignmentDeletionStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      AccountAssignmentDeletionStatus: v.intersect([
        AccountAssignmentOperationStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status object for the account assignment deletion operation.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAccountAssignmentDeletionStatusResponse' }),
)

export type DescribeAccountAssignmentDeletionStatusResponse = v.InferOutput<
  typeof DescribeAccountAssignmentDeletionStatusResponseSchema
>

export const DescribeAccountAssignmentDeletionStatusRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    AccountAssignmentDeletionRequestId: v.intersect([
      UUIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier that is used to track the request operation progress.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeAccountAssignmentDeletionStatusRequest' }),
)

export type DescribeAccountAssignmentDeletionStatusRequest = v.InferOutput<
  typeof DescribeAccountAssignmentDeletionStatusRequestSchema
>

export const InstanceAccessControlAttributeConfigurationStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'CREATION_IN_PROGRESS', 'CREATION_FAILED']),
  v.metadata({ ref: 'InstanceAccessControlAttributeConfigurationStatus' }),
)

export type InstanceAccessControlAttributeConfigurationStatus = v.InferOutput<
  typeof InstanceAccessControlAttributeConfigurationStatusSchema
>

export const InstanceAccessControlAttributeConfigurationStatusReasonSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'InstanceAccessControlAttributeConfigurationStatusReason' }),
)

export type InstanceAccessControlAttributeConfigurationStatusReason = v.InferOutput<
  typeof InstanceAccessControlAttributeConfigurationStatusReasonSchema
>

export const DescribeInstanceAccessControlAttributeConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        InstanceAccessControlAttributeConfigurationStatusSchema,
        v.pipe(v.any(), v.description('The status of the attribute configuration process.')),
      ]),
      StatusReason: v.intersect([
        InstanceAccessControlAttributeConfigurationStatusReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides more details about the current status of the specified attribute.',
          ),
        ),
      ]),
      InstanceAccessControlAttributeConfiguration: v.intersect([
        InstanceAccessControlAttributeConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Gets the list of IAM Identity Center identity store attributes that have been added to your ABAC configuration.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeInstanceAccessControlAttributeConfigurationResponse' }),
)

export type DescribeInstanceAccessControlAttributeConfigurationResponse = v.InferOutput<
  typeof DescribeInstanceAccessControlAttributeConfigurationResponseSchema
>

export const DescribeInstanceAccessControlAttributeConfigurationRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeInstanceAccessControlAttributeConfigurationRequest' }),
)

export type DescribeInstanceAccessControlAttributeConfigurationRequest = v.InferOutput<
  typeof DescribeInstanceAccessControlAttributeConfigurationRequestSchema
>

export const DescribePermissionSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      PermissionSet: v.intersect([
        PermissionSetSchema,
        v.pipe(v.any(), v.description('Describes the level of access on an AWS account.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribePermissionSetResponse' }),
)

export type DescribePermissionSetResponse = v.InferOutput<
  typeof DescribePermissionSetResponseSchema
>

export const DescribePermissionSetRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the permission set. ')),
    ]),
  }),
  v.metadata({ ref: 'DescribePermissionSetRequest' }),
)

export type DescribePermissionSetRequest = v.InferOutput<typeof DescribePermissionSetRequestSchema>

export const AccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\d{12}/), v.codePoints(12)),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const PermissionSetProvisioningStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          StatusValuesSchema,
          v.pipe(v.any(), v.description('The status of the permission set provisioning process.')),
        ]),
        RequestId: v.intersect([
          UUIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
            ),
          ),
        ]),
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the AWS account from which to list the assignments.'),
          ),
        ]),
        PermissionSetArn: v.intersect([
          PermissionSetArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the permission set that is being provisioned. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
            ),
          ),
        ]),
        FailureReason: v.intersect([
          ReasonSchema,
          v.pipe(
            v.any(),
            v.description(
              'The message that contains an error or exception in case of an operation failure.',
            ),
          ),
        ]),
        CreatedDate: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The date that the permission set was created.')),
        ]),
      }),
    ),
    v.description(
      'A structure that is used to provide the status of the provisioning operation for a specified permission set.',
    ),
  ),
  v.metadata({ ref: 'PermissionSetProvisioningStatus' }),
)

export type PermissionSetProvisioningStatus = v.InferOutput<
  typeof PermissionSetProvisioningStatusSchema
>

export const DescribePermissionSetProvisioningStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      PermissionSetProvisioningStatus: v.intersect([
        PermissionSetProvisioningStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status object for the permission set provisioning operation.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribePermissionSetProvisioningStatusResponse' }),
)

export type DescribePermissionSetProvisioningStatusResponse = v.InferOutput<
  typeof DescribePermissionSetProvisioningStatusResponseSchema
>

export const DescribePermissionSetProvisioningStatusRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    ProvisionPermissionSetRequestId: v.intersect([
      UUIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier that is provided by the <a>ProvisionPermissionSet</a> call to retrieve the current status of the provisioning workflow.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribePermissionSetProvisioningStatusRequest' }),
)

export type DescribePermissionSetProvisioningStatusRequest = v.InferOutput<
  typeof DescribePermissionSetProvisioningStatusRequestSchema
>

export const DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DetachCustomerManagedPolicyReferenceFromPermissionSetResponse' }),
)

export type DetachCustomerManagedPolicyReferenceFromPermissionSetResponse = v.InferOutput<
  typeof DetachCustomerManagedPolicyReferenceFromPermissionSetResponseSchema
>

export const DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
        ),
      ),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the <code>PermissionSet</code>.')),
    ]),
    CustomerManagedPolicyReference: v.intersect([
      CustomerManagedPolicyReferenceSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DetachCustomerManagedPolicyReferenceFromPermissionSetRequest' }),
)

export type DetachCustomerManagedPolicyReferenceFromPermissionSetRequest = v.InferOutput<
  typeof DetachCustomerManagedPolicyReferenceFromPermissionSetRequestSchema
>

export const DetachManagedPolicyFromPermissionSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DetachManagedPolicyFromPermissionSetResponse' }),
)

export type DetachManagedPolicyFromPermissionSetResponse = v.InferOutput<
  typeof DetachManagedPolicyFromPermissionSetResponseSchema
>

export const DetachManagedPolicyFromPermissionSetRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the <a>PermissionSet</a> from which the policy should be detached.',
        ),
      ),
    ]),
    ManagedPolicyArn: v.intersect([
      ManagedPolicyArnSchema,
      v.pipe(
        v.any(),
        v.description('The AWS managed policy ARN to be detached from a permission set.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DetachManagedPolicyFromPermissionSetRequest' }),
)

export type DetachManagedPolicyFromPermissionSetRequest = v.InferOutput<
  typeof DetachManagedPolicyFromPermissionSetRequestSchema
>

export const PermissionSetPolicyDocumentSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
    v.minCodePoints(1),
    v.maxCodePoints(10240),
  ),
  v.metadata({ ref: 'PermissionSetPolicyDocument' }),
)

export type PermissionSetPolicyDocument = v.InferOutput<typeof PermissionSetPolicyDocumentSchema>

export const GetInlinePolicyForPermissionSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      InlinePolicy: v.intersect([
        PermissionSetPolicyDocumentSchema,
        v.pipe(v.any(), v.description('The inline policy that is attached to the permission set.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetInlinePolicyForPermissionSetResponse' }),
)

export type GetInlinePolicyForPermissionSetResponse = v.InferOutput<
  typeof GetInlinePolicyForPermissionSetResponseSchema
>

export const GetInlinePolicyForPermissionSetRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the permission set.')),
    ]),
  }),
  v.metadata({ ref: 'GetInlinePolicyForPermissionSetRequest' }),
)

export type GetInlinePolicyForPermissionSetRequest = v.InferOutput<
  typeof GetInlinePolicyForPermissionSetRequestSchema
>

export const PermissionsBoundarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CustomerManagedPolicyReference: v.intersect([
          CustomerManagedPolicyReferenceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the name and path of a customer managed policy. You must have an IAM policy that matches the name and path in each AWS account where you want to deploy your permission set.',
            ),
          ),
        ]),
        ManagedPolicyArn: v.intersect([
          ManagedPolicyArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The AWS managed policy ARN that you want to attach to a permission set as a permissions boundary.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Specifies the configuration of the AWS managed or customer managed policy that you want to set as a permissions boundary. Specify either <code>CustomerManagedPolicyReference</code> to use the name and path of a customer managed policy, or <code>ManagedPolicyArn</code> to use the ARN of an AWS managed policy. A permissions boundary represents the maximum permissions that any policy can grant your role. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM entities</a> in the <i>IAM User Guide</i>.</p> <important> <p>Policies used as permissions boundaries don\'t provide permissions. You must also attach an IAM policy to the role. To learn how the effective permissions for a role are evaluated, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html">IAM JSON policy evaluation logic</a> in the <i>IAM User Guide</i>.</p> </important>',
    ),
  ),
  v.metadata({ ref: 'PermissionsBoundary' }),
)

export type PermissionsBoundary = v.InferOutput<typeof PermissionsBoundarySchema>

export const GetPermissionsBoundaryForPermissionSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      PermissionsBoundary: v.intersect([
        PermissionsBoundarySchema,
        v.pipe(
          v.any(),
          v.description('The permissions boundary attached to the specified permission set.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetPermissionsBoundaryForPermissionSetResponse' }),
)

export type GetPermissionsBoundaryForPermissionSetResponse = v.InferOutput<
  typeof GetPermissionsBoundaryForPermissionSetResponseSchema
>

export const GetPermissionsBoundaryForPermissionSetRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
        ),
      ),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the <code>PermissionSet</code>.')),
    ]),
  }),
  v.metadata({ ref: 'GetPermissionsBoundaryForPermissionSetRequest' }),
)

export type GetPermissionsBoundaryForPermissionSetRequest = v.InferOutput<
  typeof GetPermissionsBoundaryForPermissionSetRequestSchema
>

export const AccountAssignmentOperationStatusMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          StatusValuesSchema,
          v.pipe(v.any(), v.description('The status of the permission set provisioning process.')),
        ]),
        RequestId: v.intersect([
          UUIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
            ),
          ),
        ]),
        CreatedDate: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The date that the permission set was created.')),
        ]),
      }),
    ),
    v.description('Provides information about the <a>AccountAssignment</a> creation request.'),
  ),
  v.metadata({ ref: 'AccountAssignmentOperationStatusMetadata' }),
)

export type AccountAssignmentOperationStatusMetadata = v.InferOutput<
  typeof AccountAssignmentOperationStatusMetadataSchema
>

export const AccountAssignmentOperationStatusListSchema = v.pipe(
  v.array(AccountAssignmentOperationStatusMetadataSchema),
  v.metadata({ ref: 'AccountAssignmentOperationStatusList' }),
)

export type AccountAssignmentOperationStatusList = v.InferOutput<
  typeof AccountAssignmentOperationStatusListSchema
>

export const TokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9+=\/_]*/), v.maxCodePoints(2048)),
  v.metadata({ ref: 'Token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const ListAccountAssignmentCreationStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      AccountAssignmentsCreationStatus: v.intersect([
        AccountAssignmentOperationStatusListSchema,
        v.pipe(
          v.any(),
          v.description('The status object for the account assignment creation operation.'),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAccountAssignmentCreationStatusResponse' }),
)

export type ListAccountAssignmentCreationStatusResponse = v.InferOutput<
  typeof ListAccountAssignmentCreationStatusResponseSchema
>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const OperationStatusFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          StatusValuesSchema,
          v.pipe(
            v.any(),
            v.description('Filters the list operations result based on the status attribute.'),
          ),
        ]),
      }),
    ),
    v.description('Filters he operation status list based on the passed attribute value.'),
  ),
  v.metadata({ ref: 'OperationStatusFilter' }),
)

export type OperationStatusFilter = v.InferOutput<typeof OperationStatusFilterSchema>

export const ListAccountAssignmentCreationStatusRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of results to display for the assignment.'),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    ),
    Filter: v.optional(
      v.intersect([
        OperationStatusFilterSchema,
        v.pipe(v.any(), v.description('Filters results based on the passed attribute value.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAccountAssignmentCreationStatusRequest' }),
)

export type ListAccountAssignmentCreationStatusRequest = v.InferOutput<
  typeof ListAccountAssignmentCreationStatusRequestSchema
>

export const ListAccountAssignmentDeletionStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      AccountAssignmentsDeletionStatus: v.intersect([
        AccountAssignmentOperationStatusListSchema,
        v.pipe(
          v.any(),
          v.description('The status object for the account assignment deletion operation.'),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAccountAssignmentDeletionStatusResponse' }),
)

export type ListAccountAssignmentDeletionStatusResponse = v.InferOutput<
  typeof ListAccountAssignmentDeletionStatusResponseSchema
>

export const ListAccountAssignmentDeletionStatusRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of results to display for the assignment.'),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    ),
    Filter: v.optional(
      v.intersect([
        OperationStatusFilterSchema,
        v.pipe(v.any(), v.description('Filters results based on the passed attribute value.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAccountAssignmentDeletionStatusRequest' }),
)

export type ListAccountAssignmentDeletionStatusRequest = v.InferOutput<
  typeof ListAccountAssignmentDeletionStatusRequestSchema
>

export const AccountAssignmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The identifier of the AWS account.')),
        ]),
        PermissionSetArn: v.intersect([
          PermissionSetArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the permission set. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
            ),
          ),
        ]),
        PrincipalType: v.intersect([
          PrincipalTypeSchema,
          v.pipe(
            v.any(),
            v.description('The entity type for which the assignment will be created.'),
          ),
        ]),
        PrincipalId: v.intersect([
          PrincipalIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'An identifier for an object in IAM Identity Center, such as a user or group. PrincipalIds are GUIDs (For example, f81d4fae-7dec-11d0-a765-00a0c91e6bf6). For more information about PrincipalIds in IAM Identity Center, see the <a href="/singlesignon/latest/IdentityStoreAPIReference/welcome.html">IAM Identity Center Identity Store API Reference</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>The assignment that indicates a principal's limited access to a specified AWS account with a specified permission set.</p> <note> <p>The term <i>principal</i> here refers to a user or group that is defined in IAM Identity Center.</p> </note>",
    ),
  ),
  v.metadata({ ref: 'AccountAssignment' }),
)

export type AccountAssignment = v.InferOutput<typeof AccountAssignmentSchema>

export const AccountAssignmentListSchema = v.pipe(
  v.array(AccountAssignmentSchema),
  v.metadata({ ref: 'AccountAssignmentList' }),
)

export type AccountAssignmentList = v.InferOutput<typeof AccountAssignmentListSchema>

export const ListAccountAssignmentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      AccountAssignments: v.intersect([
        AccountAssignmentListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of assignments that match the input AWS account and permission set.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAccountAssignmentsResponse' }),
)

export type ListAccountAssignmentsResponse = v.InferOutput<
  typeof ListAccountAssignmentsResponseSchema
>

export const ListAccountAssignmentsRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    AccountId: v.intersect([
      TargetIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the AWS account from which to list the assignments.'),
      ),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the permission set from which to list assignments.'),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of results to display for the assignment.'),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAccountAssignmentsRequest' }),
)

export type ListAccountAssignmentsRequest = v.InferOutput<
  typeof ListAccountAssignmentsRequestSchema
>

export const AccountListSchema = v.pipe(
  v.array(AccountIdSchema),
  v.metadata({ ref: 'AccountList' }),
)

export type AccountList = v.InferOutput<typeof AccountListSchema>

export const ListAccountsForProvisionedPermissionSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      AccountIds: v.intersect([
        AccountListSchema,
        v.pipe(v.any(), v.description('The list of AWS <code>AccountIds</code>.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAccountsForProvisionedPermissionSetResponse' }),
)

export type ListAccountsForProvisionedPermissionSetResponse = v.InferOutput<
  typeof ListAccountsForProvisionedPermissionSetResponseSchema
>

export const ProvisioningStatusSchema = v.pipe(
  v.picklist(['LATEST_PERMISSION_SET_PROVISIONED', 'LATEST_PERMISSION_SET_NOT_PROVISIONED']),
  v.metadata({ ref: 'ProvisioningStatus' }),
)

export type ProvisioningStatus = v.InferOutput<typeof ProvisioningStatusSchema>

export const ListAccountsForProvisionedPermissionSetRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the <a>PermissionSet</a> from which the associated AWS accounts will be listed.',
        ),
      ),
    ]),
    ProvisioningStatus: v.optional(
      v.intersect([
        ProvisioningStatusSchema,
        v.pipe(
          v.any(),
          v.description('The permission set provisioning status for an AWS account.'),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of results to display for the <a>PermissionSet</a>.'),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAccountsForProvisionedPermissionSetRequest' }),
)

export type ListAccountsForProvisionedPermissionSetRequest = v.InferOutput<
  typeof ListAccountsForProvisionedPermissionSetRequestSchema
>

export const CustomerManagedPolicyReferenceListSchema = v.pipe(
  v.array(CustomerManagedPolicyReferenceSchema),
  v.metadata({ ref: 'CustomerManagedPolicyReferenceList' }),
)

export type CustomerManagedPolicyReferenceList = v.InferOutput<
  typeof CustomerManagedPolicyReferenceListSchema
>

export const ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      CustomerManagedPolicyReferences: v.intersect([
        CustomerManagedPolicyReferenceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the names and paths of the customer managed policies that you have attached to your permission set.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCustomerManagedPolicyReferencesInPermissionSetResponse' }),
)

export type ListCustomerManagedPolicyReferencesInPermissionSetResponse = v.InferOutput<
  typeof ListCustomerManagedPolicyReferencesInPermissionSetResponseSchema
>

export const ListCustomerManagedPolicyReferencesInPermissionSetRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
        ),
      ),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the <code>PermissionSet</code>. ')),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of results to display for the list call.'),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListCustomerManagedPolicyReferencesInPermissionSetRequest' }),
)

export type ListCustomerManagedPolicyReferencesInPermissionSetRequest = v.InferOutput<
  typeof ListCustomerManagedPolicyReferencesInPermissionSetRequestSchema
>

export const IdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]*/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'Id' }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const InstanceMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InstanceArn: v.intersect([
          InstanceArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
            ),
          ),
        ]),
        IdentityStoreId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the identity store that is connected to the IAM Identity Center instance.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides information about the IAM Identity Center instance.'),
  ),
  v.metadata({ ref: 'InstanceMetadata' }),
)

export type InstanceMetadata = v.InferOutput<typeof InstanceMetadataSchema>

export const InstanceListSchema = v.pipe(
  v.array(InstanceMetadataSchema),
  v.metadata({ ref: 'InstanceList' }),
)

export type InstanceList = v.InferOutput<typeof InstanceListSchema>

export const ListInstancesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Instances: v.intersect([
        InstanceListSchema,
        v.pipe(
          v.any(),
          v.description('Lists the IAM Identity Center instances that the caller has access to.'),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListInstancesResponse' }),
)

export type ListInstancesResponse = v.InferOutput<typeof ListInstancesResponseSchema>

export const ListInstancesRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of results to display for the instance.'),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListInstancesRequest' }),
)

export type ListInstancesRequest = v.InferOutput<typeof ListInstancesRequestSchema>

export const NameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const AttachedManagedPolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the AWS managed policy.')),
        ]),
        Arn: v.intersect([
          ManagedPolicyArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the AWS managed policy. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A structure that stores the details of the AWS managed policy.'),
  ),
  v.metadata({ ref: 'AttachedManagedPolicy' }),
)

export type AttachedManagedPolicy = v.InferOutput<typeof AttachedManagedPolicySchema>

export const AttachedManagedPolicyListSchema = v.pipe(
  v.array(AttachedManagedPolicySchema),
  v.metadata({ ref: 'AttachedManagedPolicyList' }),
)

export type AttachedManagedPolicyList = v.InferOutput<typeof AttachedManagedPolicyListSchema>

export const ListManagedPoliciesInPermissionSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      AttachedManagedPolicies: v.intersect([
        AttachedManagedPolicyListSchema,
        v.pipe(
          v.any(),
          v.description('An array of the <a>AttachedManagedPolicy</a> data type object.'),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListManagedPoliciesInPermissionSetResponse' }),
)

export type ListManagedPoliciesInPermissionSetResponse = v.InferOutput<
  typeof ListManagedPoliciesInPermissionSetResponseSchema
>

export const ListManagedPoliciesInPermissionSetRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the <a>PermissionSet</a> whose managed policies will be listed.'),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of results to display for the <a>PermissionSet</a>.'),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListManagedPoliciesInPermissionSetRequest' }),
)

export type ListManagedPoliciesInPermissionSetRequest = v.InferOutput<
  typeof ListManagedPoliciesInPermissionSetRequestSchema
>

export const PermissionSetProvisioningStatusMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          StatusValuesSchema,
          v.pipe(v.any(), v.description('The status of the permission set provisioning process.')),
        ]),
        RequestId: v.intersect([
          UUIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for tracking the request operation that is generated by the universally unique identifier (UUID) workflow.',
            ),
          ),
        ]),
        CreatedDate: v.intersect([
          DateSchema,
          v.pipe(v.any(), v.description('The date that the permission set was created.')),
        ]),
      }),
    ),
    v.description('Provides information about the permission set provisioning status.'),
  ),
  v.metadata({ ref: 'PermissionSetProvisioningStatusMetadata' }),
)

export type PermissionSetProvisioningStatusMetadata = v.InferOutput<
  typeof PermissionSetProvisioningStatusMetadataSchema
>

export const PermissionSetProvisioningStatusListSchema = v.pipe(
  v.array(PermissionSetProvisioningStatusMetadataSchema),
  v.metadata({ ref: 'PermissionSetProvisioningStatusList' }),
)

export type PermissionSetProvisioningStatusList = v.InferOutput<
  typeof PermissionSetProvisioningStatusListSchema
>

export const ListPermissionSetProvisioningStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      PermissionSetsProvisioningStatus: v.intersect([
        PermissionSetProvisioningStatusListSchema,
        v.pipe(
          v.any(),
          v.description('The status object for the permission set provisioning operation.'),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPermissionSetProvisioningStatusResponse' }),
)

export type ListPermissionSetProvisioningStatusResponse = v.InferOutput<
  typeof ListPermissionSetProvisioningStatusResponseSchema
>

export const ListPermissionSetProvisioningStatusRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of results to display for the assignment.'),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    ),
    Filter: v.optional(
      v.intersect([
        OperationStatusFilterSchema,
        v.pipe(v.any(), v.description('Filters results based on the passed attribute value.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListPermissionSetProvisioningStatusRequest' }),
)

export type ListPermissionSetProvisioningStatusRequest = v.InferOutput<
  typeof ListPermissionSetProvisioningStatusRequestSchema
>

export const PermissionSetListSchema = v.pipe(
  v.array(PermissionSetArnSchema),
  v.metadata({ ref: 'PermissionSetList' }),
)

export type PermissionSetList = v.InferOutput<typeof PermissionSetListSchema>

export const ListPermissionSetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      PermissionSets: v.intersect([
        PermissionSetListSchema,
        v.pipe(v.any(), v.description('Defines the level of access on an AWS account.')),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPermissionSetsResponse' }),
)

export type ListPermissionSetsResponse = v.InferOutput<typeof ListPermissionSetsResponseSchema>

export const ListPermissionSetsRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of results to display for the assignment.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListPermissionSetsRequest' }),
)

export type ListPermissionSetsRequest = v.InferOutput<typeof ListPermissionSetsRequestSchema>

export const ListPermissionSetsProvisionedToAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
      PermissionSets: v.intersect([
        PermissionSetListSchema,
        v.pipe(v.any(), v.description('Defines the level of access that an AWS account has.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPermissionSetsProvisionedToAccountResponse' }),
)

export type ListPermissionSetsProvisionedToAccountResponse = v.InferOutput<
  typeof ListPermissionSetsProvisionedToAccountResponseSchema
>

export const ListPermissionSetsProvisionedToAccountRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the AWS account from which to list the assignments.'),
      ),
    ]),
    ProvisioningStatus: v.optional(
      v.intersect([
        ProvisioningStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status object for the permission set provisioning operation.'),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of results to display for the assignment.'),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListPermissionSetsProvisionedToAccountRequest' }),
)

export type ListPermissionSetsProvisionedToAccountRequest = v.InferOutput<
  typeof ListPermissionSetsProvisionedToAccountRequestSchema
>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('A set of key-value pairs that are used to manage the resource.'),
        ),
      ]),
      NextToken: v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const TaggableResourceArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::permissionSet\/(sso)?ins-[a-zA-Z0-9-.]{16}\/ps-[a-zA-Z0-9-.\/]{16}/,
    ),
    v.minCodePoints(10),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'TaggableResourceArn' }),
)

export type TaggableResourceArn = v.InferOutput<typeof TaggableResourceArnSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    ResourceArn: v.intersect([
      TaggableResourceArnSchema,
      v.pipe(v.any(), v.description('The ARN of the resource with the tags to be listed.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        TokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the list API. Initially the value is null. Use the output of previous API calls to make subsequent calls.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ProvisionPermissionSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      PermissionSetProvisioningStatus: v.intersect([
        PermissionSetProvisioningStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status object for the permission set provisioning operation.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ProvisionPermissionSetResponse' }),
)

export type ProvisionPermissionSetResponse = v.InferOutput<
  typeof ProvisionPermissionSetResponseSchema
>

export const ProvisionTargetTypeSchema = v.pipe(
  v.picklist(['AWS_ACCOUNT', 'ALL_PROVISIONED_ACCOUNTS']),
  v.metadata({ ref: 'ProvisionTargetType' }),
)

export type ProvisionTargetType = v.InferOutput<typeof ProvisionTargetTypeSchema>

export const ProvisionPermissionSetRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the permission set.')),
    ]),
    TargetId: v.optional(
      v.intersect([
        TargetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'TargetID is an AWS account identifier, typically a 10-12 digit string (For example, 123456789012).',
          ),
        ),
      ]),
    ),
    TargetType: v.intersect([
      ProvisionTargetTypeSchema,
      v.pipe(v.any(), v.description('The entity type for which the assignment will be created.')),
    ]),
  }),
  v.metadata({ ref: 'ProvisionPermissionSetRequest' }),
)

export type ProvisionPermissionSetRequest = v.InferOutput<
  typeof ProvisionPermissionSetRequestSchema
>

export const PutInlinePolicyToPermissionSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutInlinePolicyToPermissionSetResponse' }),
)

export type PutInlinePolicyToPermissionSetResponse = v.InferOutput<
  typeof PutInlinePolicyToPermissionSetResponseSchema
>

export const PutInlinePolicyToPermissionSetRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the permission set.')),
    ]),
    InlinePolicy: v.intersect([
      PermissionSetPolicyDocumentSchema,
      v.pipe(v.any(), v.description('The inline policy to attach to a <a>PermissionSet</a>.')),
    ]),
  }),
  v.metadata({ ref: 'PutInlinePolicyToPermissionSetRequest' }),
)

export type PutInlinePolicyToPermissionSetRequest = v.InferOutput<
  typeof PutInlinePolicyToPermissionSetRequestSchema
>

export const PutPermissionsBoundaryToPermissionSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutPermissionsBoundaryToPermissionSetResponse' }),
)

export type PutPermissionsBoundaryToPermissionSetResponse = v.InferOutput<
  typeof PutPermissionsBoundaryToPermissionSetResponseSchema
>

export const PutPermissionsBoundaryToPermissionSetRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. ',
        ),
      ),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the <code>PermissionSet</code>.')),
    ]),
    PermissionsBoundary: v.intersect([
      PermissionsBoundarySchema,
      v.pipe(
        v.any(),
        v.description(
          'The permissions boundary that you want to attach to a <code>PermissionSet</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutPermissionsBoundaryToPermissionSetRequest' }),
)

export type PutPermissionsBoundaryToPermissionSetRequest = v.InferOutput<
  typeof PutPermissionsBoundaryToPermissionSetRequestSchema
>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    ResourceArn: v.intersect([
      TaggableResourceArnSchema,
      v.pipe(v.any(), v.description('The ARN of the resource with the tags to be listed.')),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('A set of key-value pairs that are used to manage the resource.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    ResourceArn: v.intersect([
      TaggableResourceArnSchema,
      v.pipe(v.any(), v.description('The ARN of the resource with the tags to be listed.')),
    ]),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(v.any(), v.description('The keys of tags that are attached to the resource.')),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateInstanceAccessControlAttributeConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateInstanceAccessControlAttributeConfigurationResponse' }),
)

export type UpdateInstanceAccessControlAttributeConfigurationResponse = v.InferOutput<
  typeof UpdateInstanceAccessControlAttributeConfigurationResponseSchema
>

export const UpdateInstanceAccessControlAttributeConfigurationRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed.',
        ),
      ),
    ]),
    InstanceAccessControlAttributeConfiguration: v.intersect([
      InstanceAccessControlAttributeConfigurationSchema,
      v.pipe(v.any(), v.description('Updates the attributes for your ABAC configuration.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateInstanceAccessControlAttributeConfigurationRequest' }),
)

export type UpdateInstanceAccessControlAttributeConfigurationRequest = v.InferOutput<
  typeof UpdateInstanceAccessControlAttributeConfigurationRequestSchema
>

export const UpdatePermissionSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdatePermissionSetResponse' }),
)

export type UpdatePermissionSetResponse = v.InferOutput<typeof UpdatePermissionSetResponseSchema>

export const UpdatePermissionSetRequestSchema = v.pipe(
  v.object({
    InstanceArn: v.intersect([
      InstanceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
    ]),
    PermissionSetArn: v.intersect([
      PermissionSetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the permission set.')),
    ]),
    Description: v.optional(
      v.intersect([
        PermissionSetDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the <a>PermissionSet</a>.')),
      ]),
    ),
    SessionDuration: v.optional(
      v.intersect([
        DurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The length of time that the application user sessions are valid for in the ISO-8601 standard.',
          ),
        ),
      ]),
    ),
    RelayState: v.optional(
      v.intersect([
        RelayStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used to redirect users within the application during the federation authentication process.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdatePermissionSetRequest' }),
)

export type UpdatePermissionSetRequest = v.InferOutput<typeof UpdatePermissionSetRequestSchema>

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
