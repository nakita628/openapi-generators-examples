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

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const DateTimeSchema = Type.String({ ref: 'DateTime', format: 'date-time' })

export type DateTime = Static<typeof DateTimeSchema>

export const ResourceShareInvitationStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('ACCEPTED'),
    Type.Literal('REJECTED'),
    Type.Literal('EXPIRED'),
  ],
  { ref: 'ResourceShareInvitationStatus' },
)

export type ResourceShareInvitationStatus = Static<typeof ResourceShareInvitationStatusSchema>

export const ResourceShareAssociationTypeSchema = Type.Union(
  [Type.Literal('PRINCIPAL'), Type.Literal('RESOURCE')],
  { ref: 'ResourceShareAssociationType' },
)

export type ResourceShareAssociationType = Static<typeof ResourceShareAssociationTypeSchema>

export const ResourceShareAssociationStatusSchema = Type.Union(
  [
    Type.Literal('ASSOCIATING'),
    Type.Literal('ASSOCIATED'),
    Type.Literal('FAILED'),
    Type.Literal('DISASSOCIATING'),
    Type.Literal('DISASSOCIATED'),
  ],
  { ref: 'ResourceShareAssociationStatus' },
)

export type ResourceShareAssociationStatus = Static<typeof ResourceShareAssociationStatusSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ResourceShareAssociationSchema = Type.Object(
  {
    resourceShareArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share.',
        }),
      ]),
    ),
    resourceShareName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the resource share.' })]),
    ),
    associatedEntity: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The associated entity. This can be either of the following:</p> <ul> <li> <p>For a resource association, this is the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource.</p> </li> <li> <p>For principal associations, this is one of the following:</p> <ul> <li> <p>The ID of an Amazon Web Services account</p> </li> <li> <p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations</p> </li> <li> <p>The ARN of an organizational unit (OU) in Organizations</p> </li> <li> <p>The ARN of an IAM role</p> </li> <li> <p>The ARN of an IAM user</p> </li> </ul> </li> </ul>',
        }),
      ]),
    ),
    associationType: Type.Optional(
      Type.Intersect([
        ResourceShareAssociationTypeSchema,
        Type.Any({ description: 'The type of entity included in this association.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ResourceShareAssociationStatusSchema,
        Type.Any({ description: 'The current status of the association.' }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A message about the status of the association.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time when the association was created.' }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time when the association was last updated.' }),
      ]),
    ),
    external: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the principal belongs to the same organization in Organizations as the Amazon Web Services account that owns the resource share.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceShareAssociation',
    description:
      'Describes an association between a resource share and either a principal or a resource.',
  },
)

export type ResourceShareAssociation = Static<typeof ResourceShareAssociationSchema>

export const ResourceShareAssociationListSchema = Type.Array(ResourceShareAssociationSchema, {
  ref: 'ResourceShareAssociationList',
})

export type ResourceShareAssociationList = Static<typeof ResourceShareAssociationListSchema>

export const ResourceShareInvitationSchema = Type.Object(
  {
    resourceShareInvitationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation.',
        }),
      ]),
    ),
    resourceShareName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the resource share.' })]),
    ),
    resourceShareArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share',
        }),
      ]),
    ),
    senderAccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ID of the Amazon Web Services account that sent the invitation.',
        }),
      ]),
    ),
    receiverAccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ID of the Amazon Web Services account that received the invitation.',
        }),
      ]),
    ),
    invitationTimestamp: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time when the invitation was sent.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ResourceShareInvitationStatusSchema,
        Type.Any({ description: 'The current status of the invitation.' }),
      ]),
    ),
    resourceShareAssociations: Type.Optional(
      Type.Intersect([
        ResourceShareAssociationListSchema,
        Type.Any({
          description:
            'To view the resources associated with a pending resource share invitation, use <a>ListPendingInvitationResources</a>.This member has been deprecated. Use ListPendingInvitationResources.',
          deprecated: true,
        }),
      ]),
    ),
    receiverArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the IAM user or role that received the invitation.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceShareInvitation',
    description:
      'Describes an invitation for an Amazon Web Services account to join a resource share.',
  },
)

export type ResourceShareInvitation = Static<typeof ResourceShareInvitationSchema>

export const AcceptResourceShareInvitationResponseSchema = Type.Object(
  {
    resourceShareInvitation: Type.Optional(
      Type.Intersect([
        ResourceShareInvitationSchema,
        Type.Any({
          description: 'An object that contains information about the specified invitation.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
      ]),
    ),
  },
  { ref: 'AcceptResourceShareInvitationResponse' },
)

export type AcceptResourceShareInvitationResponse = Static<
  typeof AcceptResourceShareInvitationResponseSchema
>

export const MalformedArnExceptionSchema = Type.Any({ ref: 'MalformedArnException' })

export type MalformedArnException = Static<typeof MalformedArnExceptionSchema>

export const OperationNotPermittedExceptionSchema = Type.Any({
  ref: 'OperationNotPermittedException',
})

export type OperationNotPermittedException = Static<typeof OperationNotPermittedExceptionSchema>

export const ResourceShareInvitationArnNotFoundExceptionSchema = Type.Any({
  ref: 'ResourceShareInvitationArnNotFoundException',
})

export type ResourceShareInvitationArnNotFoundException = Static<
  typeof ResourceShareInvitationArnNotFoundExceptionSchema
>

export const ResourceShareInvitationAlreadyAcceptedExceptionSchema = Type.Any({
  ref: 'ResourceShareInvitationAlreadyAcceptedException',
})

export type ResourceShareInvitationAlreadyAcceptedException = Static<
  typeof ResourceShareInvitationAlreadyAcceptedExceptionSchema
>

export const ResourceShareInvitationAlreadyRejectedExceptionSchema = Type.Any({
  ref: 'ResourceShareInvitationAlreadyRejectedException',
})

export type ResourceShareInvitationAlreadyRejectedException = Static<
  typeof ResourceShareInvitationAlreadyRejectedExceptionSchema
>

export const ResourceShareInvitationExpiredExceptionSchema = Type.Any({
  ref: 'ResourceShareInvitationExpiredException',
})

export type ResourceShareInvitationExpiredException = Static<
  typeof ResourceShareInvitationExpiredExceptionSchema
>

export const ServerInternalExceptionSchema = Type.Any({ ref: 'ServerInternalException' })

export type ServerInternalException = Static<typeof ServerInternalExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const InvalidClientTokenExceptionSchema = Type.Any({ ref: 'InvalidClientTokenException' })

export type InvalidClientTokenException = Static<typeof InvalidClientTokenExceptionSchema>

export const IdempotentParameterMismatchExceptionSchema = Type.Any({
  ref: 'IdempotentParameterMismatchException',
})

export type IdempotentParameterMismatchException = Static<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const AssociateResourceShareResponseSchema = Type.Object(
  {
    resourceShareAssociations: Type.Optional(
      Type.Intersect([
        ResourceShareAssociationListSchema,
        Type.Any({
          description: 'An array of objects that contain information about the associations.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateResourceShareResponse' },
)

export type AssociateResourceShareResponse = Static<typeof AssociateResourceShareResponseSchema>

export const UnknownResourceExceptionSchema = Type.Any({ ref: 'UnknownResourceException' })

export type UnknownResourceException = Static<typeof UnknownResourceExceptionSchema>

export const InvalidStateTransitionExceptionSchema = Type.Any({
  ref: 'InvalidStateTransitionException',
})

export type InvalidStateTransitionException = Static<typeof InvalidStateTransitionExceptionSchema>

export const ResourceShareLimitExceededExceptionSchema = Type.Any({
  ref: 'ResourceShareLimitExceededException',
})

export type ResourceShareLimitExceededException = Static<
  typeof ResourceShareLimitExceededExceptionSchema
>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const AssociateResourceSharePermissionResponseSchema = Type.Object(
  {
    returnValue: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateResourceSharePermissionResponse' },
)

export type AssociateResourceSharePermissionResponse = Static<
  typeof AssociateResourceSharePermissionResponseSchema
>

export const PermissionTypeSchema = Type.Union(
  [Type.Literal('CUSTOMER_MANAGED'), Type.Literal('AWS_MANAGED')],
  { ref: 'PermissionType' },
)

export type PermissionType = Static<typeof PermissionTypeSchema>

export const PermissionFeatureSetSchema = Type.Union(
  [
    Type.Literal('CREATED_FROM_POLICY'),
    Type.Literal('PROMOTING_TO_STANDARD'),
    Type.Literal('STANDARD'),
  ],
  { ref: 'PermissionFeatureSet' },
)

export type PermissionFeatureSet = Static<typeof PermissionFeatureSetSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey' })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue' })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({
          description:
            'The key, or name, attached to the tag. Every tag must have a key. Key names are case sensitive.',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            'The string value attached to the tag. The value can be an empty string. Key values are case sensitive.',
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description:
      '<p>A structure containing a tag. A tag is metadata that you can attach to your resources to help organize and categorize them. You can also use them to help you secure your resources. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_tags.html">Controlling access to Amazon Web Services resources using tags</a>.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference Guide</i>.</p>',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const ResourceSharePermissionSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the permission you want information about.',
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The version of the permission associated with this resource share.',
        }),
      ]),
    ),
    defaultVersion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the version of the managed permission used by this resource share is the default version for this managed permission.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of this managed permission.' }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of resource to which this permission applies. This takes the form of: <code>service-code</code>:<code>resource-code</code>, and is case-insensitive. For example, an Amazon EC2 Subnet would be represented by the string <code>ec2:subnet</code>.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the permission.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time when the permission was created.' }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time when the permission was last updated.' }),
      ]),
    ),
    isResourceTypeDefault: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the managed permission associated with this resource share is the default managed permission for all resources of this resource type.',
        }),
      ]),
    ),
    permissionType: Type.Optional(
      Type.Intersect([
        PermissionTypeSchema,
        Type.Any({
          description:
            "<p>The type of managed permission. This can be one of the following values:</p> <ul> <li> <p> <code>AWS_MANAGED</code> – Amazon Web Services created and manages this managed permission. You can associate it with your resource shares, but you can't modify it.</p> </li> <li> <p> <code>CUSTOMER_MANAGED</code> – You, or another principal in your account created this managed permission. You can associate it with your resource shares and create new versions that have different permissions.</p> </li> </ul>",
        }),
      ]),
    ),
    featureSet: Type.Optional(
      Type.Intersect([
        PermissionFeatureSetSchema,
        Type.Any({
          description:
            "<p>Indicates what features are available for this resource share. This parameter can have one of the following values:</p> <ul> <li> <p> <b>STANDARD</b> – A resource share that supports all functionality. These resource shares are visible to all principals you share the resource share with. You can modify these resource shares in RAM using the console or APIs. This resource share might have been created by RAM, or it might have been <b>CREATED_FROM_POLICY</b> and then promoted.</p> </li> <li> <p> <b>CREATED_FROM_POLICY</b> – The customer manually shared a resource by attaching a resource-based policy. That policy did not match any existing managed permissions, so RAM created this customer managed permission automatically on the customer's behalf based on the attached policy document. This type of resource share is visible only to the Amazon Web Services account that created it. You can't modify it in RAM unless you promote it. For more information, see <a>PromoteResourceShareCreatedFromPolicy</a>.</p> </li> <li> <p> <b>PROMOTING_TO_STANDARD</b> – This resource share was originally <code>CREATED_FROM_POLICY</code>, but the customer ran the <a>PromoteResourceShareCreatedFromPolicy</a> and that operation is still in progress. This value changes to <code>STANDARD</code> when complete.</p> </li> </ul>",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'A list of the tag key value pairs currently attached to the permission.',
        }),
      ]),
    ),
  },
  { ref: 'ResourceSharePermissionSummary', description: 'Information about an RAM permission.' },
)

export type ResourceSharePermissionSummary = Static<typeof ResourceSharePermissionSummarySchema>

export const CreatePermissionResponseSchema = Type.Object(
  {
    permission: Type.Optional(
      Type.Intersect([
        ResourceSharePermissionSummarySchema,
        Type.Any({
          description: 'A structure with information about this customer managed permission.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
      ]),
    ),
  },
  { ref: 'CreatePermissionResponse' },
)

export type CreatePermissionResponse = Static<typeof CreatePermissionResponseSchema>

export const InvalidPolicyExceptionSchema = Type.Any({ ref: 'InvalidPolicyException' })

export type InvalidPolicyException = Static<typeof InvalidPolicyExceptionSchema>

export const PermissionAlreadyExistsExceptionSchema = Type.Any({
  ref: 'PermissionAlreadyExistsException',
})

export type PermissionAlreadyExistsException = Static<typeof PermissionAlreadyExistsExceptionSchema>

export const MalformedPolicyTemplateExceptionSchema = Type.Any({
  ref: 'MalformedPolicyTemplateException',
})

export type MalformedPolicyTemplateException = Static<typeof MalformedPolicyTemplateExceptionSchema>

export const PermissionLimitExceededExceptionSchema = Type.Any({
  ref: 'PermissionLimitExceededException',
})

export type PermissionLimitExceededException = Static<typeof PermissionLimitExceededExceptionSchema>

export const PermissionStatusSchema = Type.Union(
  [
    Type.Literal('ATTACHABLE'),
    Type.Literal('UNATTACHABLE'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
  ],
  { ref: 'PermissionStatus' },
)

export type PermissionStatus = Static<typeof PermissionStatusSchema>

export const ResourceSharePermissionDetailSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of this RAM managed permission.',
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version of the permission described in this response.' }),
      ]),
    ),
    defaultVersion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the version of the permission represented in this response is the default version for this permission.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of this permission.' })]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The resource type to which this permission applies.' }),
      ]),
    ),
    permission: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The permission's effect and actions in JSON format. The <code>effect</code> indicates whether the specified actions are allowed or denied. The <code>actions</code> list the operations to which the principal is granted or denied access.",
        }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time when the permission was created.' }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time when the permission was last updated.' }),
      ]),
    ),
    isResourceTypeDefault: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the version of the permission represented in this response is the default version for all resources of this resource type.',
        }),
      ]),
    ),
    permissionType: Type.Optional(
      Type.Intersect([
        PermissionTypeSchema,
        Type.Any({
          description:
            "<p>The type of managed permission. This can be one of the following values:</p> <ul> <li> <p> <code>AWS_MANAGED</code> – Amazon Web Services created and manages this managed permission. You can associate it with your resource shares, but you can't modify it.</p> </li> <li> <p> <code>CUSTOMER_MANAGED</code> – You, or another principal in your account created this managed permission. You can associate it with your resource shares and create new versions that have different permissions.</p> </li> </ul>",
        }),
      ]),
    ),
    featureSet: Type.Optional(
      Type.Intersect([
        PermissionFeatureSetSchema,
        Type.Any({
          description:
            "<p>Indicates what features are available for this resource share. This parameter can have one of the following values:</p> <ul> <li> <p> <b>STANDARD</b> – A resource share that supports all functionality. These resource shares are visible to all principals you share the resource share with. You can modify these resource shares in RAM using the console or APIs. This resource share might have been created by RAM, or it might have been <b>CREATED_FROM_POLICY</b> and then promoted.</p> </li> <li> <p> <b>CREATED_FROM_POLICY</b> – The customer manually shared a resource by attaching a resource-based policy. That policy did not match any existing managed permissions, so RAM created this customer managed permission automatically on the customer's behalf based on the attached policy document. This type of resource share is visible only to the Amazon Web Services account that created it. You can't modify it in RAM unless you promote it. For more information, see <a>PromoteResourceShareCreatedFromPolicy</a>.</p> </li> <li> <p> <b>PROMOTING_TO_STANDARD</b> – This resource share was originally <code>CREATED_FROM_POLICY</code>, but the customer ran the <a>PromoteResourceShareCreatedFromPolicy</a> and that operation is still in progress. This value changes to <code>STANDARD</code> when complete.</p> </li> </ul>",
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        PermissionStatusSchema,
        Type.Any({
          description:
            "<p>The current status of the association between the permission and the resource share. The following are the possible values:</p> <ul> <li> <p> <code>ATTACHABLE</code> – This permission or version can be associated with resource shares.</p> </li> <li> <p> <code>UNATTACHABLE</code> – This permission or version can't currently be associated with resource shares.</p> </li> <li> <p> <code>DELETING</code> – This permission or version is in the process of being deleted.</p> </li> <li> <p> <code>DELETED</code> – This permission or version is deleted.</p> </li> </ul>",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tag key and value pairs attached to the resource share.' }),
      ]),
    ),
  },
  {
    ref: 'ResourceSharePermissionDetail',
    description: 'Information about a RAM managed permission.',
  },
)

export type ResourceSharePermissionDetail = Static<typeof ResourceSharePermissionDetailSchema>

export const CreatePermissionVersionResponseSchema = Type.Object(
  {
    permission: Type.Optional(ResourceSharePermissionDetailSchema),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
      ]),
    ),
  },
  { ref: 'CreatePermissionVersionResponse' },
)

export type CreatePermissionVersionResponse = Static<typeof CreatePermissionVersionResponseSchema>

export const PermissionVersionsLimitExceededExceptionSchema = Type.Any({
  ref: 'PermissionVersionsLimitExceededException',
})

export type PermissionVersionsLimitExceededException = Static<
  typeof PermissionVersionsLimitExceededExceptionSchema
>

export const ResourceShareStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('ACTIVE'),
    Type.Literal('FAILED'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
  ],
  { ref: 'ResourceShareStatus' },
)

export type ResourceShareStatus = Static<typeof ResourceShareStatusSchema>

export const ResourceShareFeatureSetSchema = Type.Union(
  [
    Type.Literal('CREATED_FROM_POLICY'),
    Type.Literal('PROMOTING_TO_STANDARD'),
    Type.Literal('STANDARD'),
  ],
  { ref: 'ResourceShareFeatureSet' },
)

export type ResourceShareFeatureSet = Static<typeof ResourceShareFeatureSetSchema>

export const ResourceShareSchema = Type.Object(
  {
    resourceShareArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the resource share.' })]),
    ),
    owningAccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ID of the Amazon Web Services account that owns the resource share.',
        }),
      ]),
    ),
    allowExternalPrincipals: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether principals outside your organization in Organizations can be associated with a resource share.</p> <ul> <li> <p> <code>True</code> – the resource share can be shared with any Amazon Web Services account.</p> </li> <li> <p> <code>False</code> – the resource share can be shared with only accounts in the same organization as the account that owns the resource share.</p> </li> </ul>',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ResourceShareStatusSchema,
        Type.Any({ description: 'The current status of the resource share.' }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A message about the status of the resource share.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tag key and value pairs attached to the resource share.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time when the resource share was created.' }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time when the resource share was last updated.' }),
      ]),
    ),
    featureSet: Type.Optional(
      Type.Intersect([
        ResourceShareFeatureSetSchema,
        Type.Any({
          description:
            "<p>Indicates what features are available for this resource share. This parameter can have one of the following values:</p> <ul> <li> <p> <b>STANDARD</b> – A resource share that supports all functionality. These resource shares are visible to all principals you share the resource share with. You can modify these resource shares in RAM using the console or APIs. This resource share might have been created by RAM, or it might have been <b>CREATED_FROM_POLICY</b> and then promoted.</p> </li> <li> <p> <b>CREATED_FROM_POLICY</b> – The customer manually shared a resource by attaching a resource-based policy. That policy did not match any existing managed permissions, so RAM created this customer managed permission automatically on the customer's behalf based on the attached policy document. This type of resource share is visible only to the Amazon Web Services account that created it. You can't modify it in RAM unless you promote it. For more information, see <a>PromoteResourceShareCreatedFromPolicy</a>.</p> </li> <li> <p> <b>PROMOTING_TO_STANDARD</b> – This resource share was originally <code>CREATED_FROM_POLICY</code>, but the customer ran the <a>PromoteResourceShareCreatedFromPolicy</a> and that operation is still in progress. This value changes to <code>STANDARD</code> when complete.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'ResourceShare', description: 'Describes a resource share in RAM.' },
)

export type ResourceShare = Static<typeof ResourceShareSchema>

export const CreateResourceShareResponseSchema = Type.Object(
  {
    resourceShare: Type.Optional(
      Type.Intersect([
        ResourceShareSchema,
        Type.Any({ description: 'An object with information about the new resource share.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
      ]),
    ),
  },
  { ref: 'CreateResourceShareResponse' },
)

export type CreateResourceShareResponse = Static<typeof CreateResourceShareResponseSchema>

export const TagPolicyViolationExceptionSchema = Type.Any({ ref: 'TagPolicyViolationException' })

export type TagPolicyViolationException = Static<typeof TagPolicyViolationExceptionSchema>

export const DeletePermissionResponseSchema = Type.Object(
  {
    returnValue: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A boolean that indicates whether the delete operations succeeded.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
      ]),
    ),
    permissionStatus: Type.Optional(
      Type.Intersect([
        PermissionStatusSchema,
        Type.Any({
          description:
            'This operation is performed asynchronously, and this response parameter indicates the current status.',
        }),
      ]),
    ),
  },
  { ref: 'DeletePermissionResponse' },
)

export type DeletePermissionResponse = Static<typeof DeletePermissionResponseSchema>

export const DeletePermissionVersionResponseSchema = Type.Object(
  {
    returnValue: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A boolean value that indicates whether the operation is successful.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
      ]),
    ),
    permissionStatus: Type.Optional(
      Type.Intersect([
        PermissionStatusSchema,
        Type.Any({
          description:
            'This operation is performed asynchronously, and this response parameter indicates the current status.',
        }),
      ]),
    ),
  },
  { ref: 'DeletePermissionVersionResponse' },
)

export type DeletePermissionVersionResponse = Static<typeof DeletePermissionVersionResponseSchema>

export const DeleteResourceShareResponseSchema = Type.Object(
  {
    returnValue: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteResourceShareResponse' },
)

export type DeleteResourceShareResponse = Static<typeof DeleteResourceShareResponseSchema>

export const DisassociateResourceShareResponseSchema = Type.Object(
  {
    resourceShareAssociations: Type.Optional(
      Type.Intersect([
        ResourceShareAssociationListSchema,
        Type.Any({
          description:
            'An array of objects with information about the updated associations for this resource share.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateResourceShareResponse' },
)

export type DisassociateResourceShareResponse = Static<
  typeof DisassociateResourceShareResponseSchema
>

export const DisassociateResourceSharePermissionResponseSchema = Type.Object(
  {
    returnValue: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateResourceSharePermissionResponse' },
)

export type DisassociateResourceSharePermissionResponse = Static<
  typeof DisassociateResourceSharePermissionResponseSchema
>

export const EnableSharingWithAwsOrganizationResponseSchema = Type.Object(
  {
    returnValue: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
        }),
      ]),
    ),
  },
  { ref: 'EnableSharingWithAwsOrganizationResponse' },
)

export type EnableSharingWithAwsOrganizationResponse = Static<
  typeof EnableSharingWithAwsOrganizationResponseSchema
>

export const GetPermissionResponseSchema = Type.Object(
  {
    permission: Type.Optional(
      Type.Intersect([
        ResourceSharePermissionDetailSchema,
        Type.Any({ description: 'An object with details about the permission.' }),
      ]),
    ),
  },
  { ref: 'GetPermissionResponse' },
)

export type GetPermissionResponse = Static<typeof GetPermissionResponseSchema>

export const PolicySchema = Type.String({ ref: 'Policy' })

export type Policy = Static<typeof PolicySchema>

export const PolicyListSchema = Type.Array(PolicySchema, { ref: 'PolicyList' })

export type PolicyList = Static<typeof PolicyListSchema>

export const GetResourcePoliciesResponseSchema = Type.Object(
  {
    policies: Type.Optional(
      Type.Intersect([
        PolicyListSchema,
        Type.Any({ description: 'An array of resource policy documents in JSON format.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
      ]),
    ),
  },
  { ref: 'GetResourcePoliciesResponse' },
)

export type GetResourcePoliciesResponse = Static<typeof GetResourcePoliciesResponseSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const ResourceArnNotFoundExceptionSchema = Type.Any({ ref: 'ResourceArnNotFoundException' })

export type ResourceArnNotFoundException = Static<typeof ResourceArnNotFoundExceptionSchema>

export const GetResourceShareAssociationsResponseSchema = Type.Object(
  {
    resourceShareAssociations: Type.Optional(
      Type.Intersect([
        ResourceShareAssociationListSchema,
        Type.Any({
          description: 'An array of objects that contain the details about the associations.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
      ]),
    ),
  },
  { ref: 'GetResourceShareAssociationsResponse' },
)

export type GetResourceShareAssociationsResponse = Static<
  typeof GetResourceShareAssociationsResponseSchema
>

export const ResourceShareInvitationListSchema = Type.Array(ResourceShareInvitationSchema, {
  ref: 'ResourceShareInvitationList',
})

export type ResourceShareInvitationList = Static<typeof ResourceShareInvitationListSchema>

export const GetResourceShareInvitationsResponseSchema = Type.Object(
  {
    resourceShareInvitations: Type.Optional(
      Type.Intersect([
        ResourceShareInvitationListSchema,
        Type.Any({
          description: 'An array of objects that contain the details about the invitations.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
      ]),
    ),
  },
  { ref: 'GetResourceShareInvitationsResponse' },
)

export type GetResourceShareInvitationsResponse = Static<
  typeof GetResourceShareInvitationsResponseSchema
>

export const InvalidMaxResultsExceptionSchema = Type.Any({ ref: 'InvalidMaxResultsException' })

export type InvalidMaxResultsException = Static<typeof InvalidMaxResultsExceptionSchema>

export const ResourceShareListSchema = Type.Array(ResourceShareSchema, { ref: 'ResourceShareList' })

export type ResourceShareList = Static<typeof ResourceShareListSchema>

export const GetResourceSharesResponseSchema = Type.Object(
  {
    resourceShares: Type.Optional(
      Type.Intersect([
        ResourceShareListSchema,
        Type.Any({
          description:
            'An array of objects that contain the information about the resource shares.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
      ]),
    ),
  },
  { ref: 'GetResourceSharesResponse' },
)

export type GetResourceSharesResponse = Static<typeof GetResourceSharesResponseSchema>

export const TagValueListSchema = Type.Array(TagValueSchema, { ref: 'TagValueList' })

export type TagValueList = Static<typeof TagValueListSchema>

export const TagFilterSchema = Type.Object(
  {
    tagKey: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({
          description: "The tag key. This must have a valid string value and can't be empty.",
        }),
      ]),
    ),
    tagValues: Type.Optional(
      Type.Intersect([
        TagValueListSchema,
        Type.Any({
          description:
            'A list of zero or more tag values. If no values are provided, then the filter matches any tag with the specified key, regardless of its value.',
        }),
      ]),
    ),
  },
  {
    ref: 'TagFilter',
    description:
      'A tag key and optional list of possible values that you can use to filter results for tagged resources.',
  },
)

export type TagFilter = Static<typeof TagFilterSchema>

export const ResourceStatusSchema = Type.Union(
  [
    Type.Literal('AVAILABLE'),
    Type.Literal('ZONAL_RESOURCE_INACCESSIBLE'),
    Type.Literal('LIMIT_EXCEEDED'),
    Type.Literal('UNAVAILABLE'),
    Type.Literal('PENDING'),
  ],
  { ref: 'ResourceStatus' },
)

export type ResourceStatus = Static<typeof ResourceStatusSchema>

export const ResourceRegionScopeSchema = Type.Union(
  [Type.Literal('REGIONAL'), Type.Literal('GLOBAL')],
  { ref: 'ResourceRegionScope' },
)

export type ResourceRegionScope = Static<typeof ResourceRegionScopeSchema>

export const ResourceSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The resource type. This takes the form of: <code>service-code</code>:<code>resource-code</code>, and is case-insensitive. For example, an Amazon EC2 Subnet would be represented by the string <code>ec2:subnet</code>.',
        }),
      ]),
    ),
    resourceShareArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share this resource is associated with.',
        }),
      ]),
    ),
    resourceGroupArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource group. This value is available only if the resource is part of a resource group.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ResourceStatusSchema,
        Type.Any({ description: 'The current status of the resource.' }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A message about the status of the resource.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The date and time when the resource was associated with the resource share.',
        }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The date an time when the association between the resource and the resource share was last updated.',
        }),
      ]),
    ),
    resourceRegionScope: Type.Optional(
      Type.Intersect([
        ResourceRegionScopeSchema,
        Type.Any({
          description:
            '<p>Specifies the scope of visibility of this resource:</p> <ul> <li> <p> <b>REGIONAL</b> – The resource can be accessed only by using requests that target the Amazon Web Services Region in which the resource exists.</p> </li> <li> <p> <b>GLOBAL</b> – The resource can be accessed from any Amazon Web Services Region.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'Resource', description: 'Describes a resource associated with a resource share in RAM.' },
)

export type Resource = Static<typeof ResourceSchema>

export const ResourceListSchema = Type.Array(ResourceSchema, { ref: 'ResourceList' })

export type ResourceList = Static<typeof ResourceListSchema>

export const ListPendingInvitationResourcesResponseSchema = Type.Object(
  {
    resources: Type.Optional(
      Type.Intersect([
        ResourceListSchema,
        Type.Any({
          description:
            'An array of objects that contain the information about the resources included the specified resource share.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPendingInvitationResourcesResponse' },
)

export type ListPendingInvitationResourcesResponse = Static<
  typeof ListPendingInvitationResourcesResponseSchema
>

export const MissingRequiredParameterExceptionSchema = Type.Any({
  ref: 'MissingRequiredParameterException',
})

export type MissingRequiredParameterException = Static<
  typeof MissingRequiredParameterExceptionSchema
>

export const AssociatedPermissionSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the associated managed permission.',
        }),
      ]),
    ),
    permissionVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version of the permission currently associated with the resource share.',
        }),
      ]),
    ),
    defaultVersion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the associated resource share is using the default version of the permission.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The resource type to which this permission applies.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The current status of the association between the permission and the resource share. The following are the possible values:</p> <ul> <li> <p> <code>ATTACHABLE</code> – This permission or version can be associated with resource shares.</p> </li> <li> <p> <code>UNATTACHABLE</code> – This permission or version can't currently be associated with resource shares.</p> </li> <li> <p> <code>DELETING</code> – This permission or version is in the process of being deleted.</p> </li> <li> <p> <code>DELETED</code> – This permission or version is deleted.</p> </li> </ul>",
        }),
      ]),
    ),
    featureSet: Type.Optional(
      Type.Intersect([
        PermissionFeatureSetSchema,
        Type.Any({
          description:
            "<p>Indicates what features are available for this resource share. This parameter can have one of the following values:</p> <ul> <li> <p> <b>STANDARD</b> – A resource share that supports all functionality. These resource shares are visible to all principals you share the resource share with. You can modify these resource shares in RAM using the console or APIs. This resource share might have been created by RAM, or it might have been <b>CREATED_FROM_POLICY</b> and then promoted.</p> </li> <li> <p> <b>CREATED_FROM_POLICY</b> – The customer manually shared a resource by attaching a resource-based policy. That policy did not match any existing managed permissions, so RAM created this customer managed permission automatically on the customer's behalf based on the attached policy document. This type of resource share is visible only to the Amazon Web Services account that created it. You can't modify it in RAM unless you promote it. For more information, see <a>PromoteResourceShareCreatedFromPolicy</a>.</p> </li> <li> <p> <b>PROMOTING_TO_STANDARD</b> – This resource share was originally <code>CREATED_FROM_POLICY</code>, but the customer ran the <a>PromoteResourceShareCreatedFromPolicy</a> and that operation is still in progress. This value changes to <code>STANDARD</code> when complete.</p> </li> </ul>",
        }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The date and time when the association between the permission and the resource share was last updated.',
        }),
      ]),
    ),
    resourceShareArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource share associated with this permission.',
        }),
      ]),
    ),
  },
  {
    ref: 'AssociatedPermission',
    description: 'An object that describes a managed permission associated with a resource share.',
  },
)

export type AssociatedPermission = Static<typeof AssociatedPermissionSchema>

export const AssociatedPermissionListSchema = Type.Array(AssociatedPermissionSchema, {
  ref: 'AssociatedPermissionList',
})

export type AssociatedPermissionList = Static<typeof AssociatedPermissionListSchema>

export const ListPermissionAssociationsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Intersect([
        AssociatedPermissionListSchema,
        Type.Any({
          description: 'A structure with information about this customer managed permission.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPermissionAssociationsResponse' },
)

export type ListPermissionAssociationsResponse = Static<
  typeof ListPermissionAssociationsResponseSchema
>

export const ResourceSharePermissionListSchema = Type.Array(ResourceSharePermissionSummarySchema, {
  ref: 'ResourceSharePermissionList',
})

export type ResourceSharePermissionList = Static<typeof ResourceSharePermissionListSchema>

export const ListPermissionVersionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Intersect([
        ResourceSharePermissionListSchema,
        Type.Any({
          description:
            'An array of objects that contain details for each of the available versions.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPermissionVersionsResponse' },
)

export type ListPermissionVersionsResponse = Static<typeof ListPermissionVersionsResponseSchema>

export const ListPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Intersect([
        ResourceSharePermissionListSchema,
        Type.Any({ description: 'An array of objects with information about the permissions.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPermissionsResponse' },
)

export type ListPermissionsResponse = Static<typeof ListPermissionsResponseSchema>

export const PrincipalSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ID of the principal that can be associated with a resource share.',
        }),
      ]),
    ),
    resourceShareArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource share the principal is associated with.',
        }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The date and time when the principal was associated with the resource share.',
        }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The date and time when the association between the resource share and the principal was last updated.',
        }),
      ]),
    ),
    external: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Indicates the relationship between the Amazon Web Services account the principal belongs to and the account that owns the resource share:</p> <ul> <li> <p> <code>True</code> – The two accounts belong to same organization.</p> </li> <li> <p> <code>False</code> – The two accounts do not belong to the same organization.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'Principal', description: 'Describes a principal for use with Resource Access Manager.' },
)

export type Principal = Static<typeof PrincipalSchema>

export const PrincipalListSchema = Type.Array(PrincipalSchema, { ref: 'PrincipalList' })

export type PrincipalList = Static<typeof PrincipalListSchema>

export const ListPrincipalsResponseSchema = Type.Object(
  {
    principals: Type.Optional(
      Type.Intersect([
        PrincipalListSchema,
        Type.Any({
          description: 'An array of objects that contain the details about the principals.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPrincipalsResponse' },
)

export type ListPrincipalsResponse = Static<typeof ListPrincipalsResponseSchema>

export const ReplacePermissionAssociationsWorkStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('COMPLETED'), Type.Literal('FAILED')],
  { ref: 'ReplacePermissionAssociationsWorkStatus' },
)

export type ReplacePermissionAssociationsWorkStatus = Static<
  typeof ReplacePermissionAssociationsWorkStatusSchema
>

export const ReplacePermissionAssociationsWorkSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the background task associated with one <a>ReplacePermissionAssociations</a> request.',
        }),
      ]),
    ),
    fromPermissionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that this background task is replacing.',
        }),
      ]),
    ),
    fromPermissionVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version of the managed permission that this background task is replacing.',
        }),
      ]),
    ),
    toPermissionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the managed permission that this background task is associating with the resource shares in place of the managed permission and version specified in <code>fromPermissionArn</code> and <code>fromPermissionVersion</code>.',
        }),
      ]),
    ),
    toPermissionVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version of the managed permission that this background task is associating with the resource shares. This is always the version that is currently the default for this managed permission.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ReplacePermissionAssociationsWorkStatusSchema,
        Type.Any({
          description:
            '<p>Specifies the current status of the background tasks for the specified ID. The output is one of the following strings:</p> <ul> <li> <p> <code>IN_PROGRESS</code> </p> </li> <li> <p> <code>COMPLETED</code> </p> </li> <li> <p> <code>FAILED</code> </p> </li> </ul>',
        }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the reason for a <code>FAILED</code> status. This field is present only when there <code>status</code> is <code>FAILED</code>.',
        }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The date and time when this asynchronous background task was created.',
        }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The date and time when the status of this background task was last updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReplacePermissionAssociationsWork',
    description:
      'A structure that represents the background work that RAM performs when you invoke the <a>ReplacePermissionAssociations</a> operation.',
  },
)

export type ReplacePermissionAssociationsWork = Static<
  typeof ReplacePermissionAssociationsWorkSchema
>

export const ReplacePermissionAssociationsWorkListSchema = Type.Array(
  ReplacePermissionAssociationsWorkSchema,
  { ref: 'ReplacePermissionAssociationsWorkList' },
)

export type ReplacePermissionAssociationsWorkList = Static<
  typeof ReplacePermissionAssociationsWorkListSchema
>

export const ListReplacePermissionAssociationsWorkResponseSchema = Type.Object(
  {
    replacePermissionAssociationsWorks: Type.Optional(
      Type.Intersect([
        ReplacePermissionAssociationsWorkListSchema,
        Type.Any({
          description: 'An array of data structures that provide details of the matching work IDs.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListReplacePermissionAssociationsWorkResponse' },
)

export type ListReplacePermissionAssociationsWorkResponse = Static<
  typeof ListReplacePermissionAssociationsWorkResponseSchema
>

export const ListResourceSharePermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Intersect([
        ResourceSharePermissionListSchema,
        Type.Any({
          description:
            'An array of objects that describe the permissions associated with the resource share.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourceSharePermissionsResponse' },
)

export type ListResourceSharePermissionsResponse = Static<
  typeof ListResourceSharePermissionsResponseSchema
>

export const ServiceNameAndResourceTypeSchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of the resource. This takes the form of: <code>service-code</code>:<code>resource-code</code>, and is case-insensitive. For example, an Amazon EC2 Subnet would be represented by the string <code>ec2:subnet</code>.',
        }),
      ]),
    ),
    serviceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the Amazon Web Services service to which resources of this type belong.',
        }),
      ]),
    ),
    resourceRegionScope: Type.Optional(
      Type.Intersect([
        ResourceRegionScopeSchema,
        Type.Any({
          description:
            '<p>Specifies the scope of visibility of resources of this type:</p> <ul> <li> <p> <b>REGIONAL</b> – The resource can be accessed only by using requests that target the Amazon Web Services Region in which the resource exists.</p> </li> <li> <p> <b>GLOBAL</b> – The resource can be accessed from any Amazon Web Services Region.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceNameAndResourceType',
    description:
      'Information about a shareable resource type and the Amazon Web Services service to which resources of that type belong.',
  },
)

export type ServiceNameAndResourceType = Static<typeof ServiceNameAndResourceTypeSchema>

export const ServiceNameAndResourceTypeListSchema = Type.Array(ServiceNameAndResourceTypeSchema, {
  ref: 'ServiceNameAndResourceTypeList',
})

export type ServiceNameAndResourceTypeList = Static<typeof ServiceNameAndResourceTypeListSchema>

export const ListResourceTypesResponseSchema = Type.Object(
  {
    resourceTypes: Type.Optional(
      Type.Intersect([
        ServiceNameAndResourceTypeListSchema,
        Type.Any({
          description:
            'An array of objects that contain information about the resource types that can be shared using RAM.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourceTypesResponse' },
)

export type ListResourceTypesResponse = Static<typeof ListResourceTypesResponseSchema>

export const ListResourcesResponseSchema = Type.Object(
  {
    resources: Type.Optional(
      Type.Intersect([
        ResourceListSchema,
        Type.Any({
          description: 'An array of objects that contain information about the resources.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourcesResponse' },
)

export type ListResourcesResponse = Static<typeof ListResourcesResponseSchema>

export const InvalidResourceTypeExceptionSchema = Type.Any({ ref: 'InvalidResourceTypeException' })

export type InvalidResourceTypeException = Static<typeof InvalidResourceTypeExceptionSchema>

export const PromotePermissionCreatedFromPolicyResponseSchema = Type.Object(
  {
    permission: Type.Optional(ResourceSharePermissionSummarySchema),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
      ]),
    ),
  },
  { ref: 'PromotePermissionCreatedFromPolicyResponse' },
)

export type PromotePermissionCreatedFromPolicyResponse = Static<
  typeof PromotePermissionCreatedFromPolicyResponseSchema
>

export const PromoteResourceShareCreatedFromPolicyResponseSchema = Type.Object(
  {
    returnValue: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
        }),
      ]),
    ),
  },
  { ref: 'PromoteResourceShareCreatedFromPolicyResponse' },
)

export type PromoteResourceShareCreatedFromPolicyResponse = Static<
  typeof PromoteResourceShareCreatedFromPolicyResponseSchema
>

export const UnmatchedPolicyPermissionExceptionSchema = Type.Any({
  ref: 'UnmatchedPolicyPermissionException',
})

export type UnmatchedPolicyPermissionException = Static<
  typeof UnmatchedPolicyPermissionExceptionSchema
>

export const RejectResourceShareInvitationResponseSchema = Type.Object(
  {
    resourceShareInvitation: Type.Optional(
      Type.Intersect([
        ResourceShareInvitationSchema,
        Type.Any({
          description: 'An object that contains the details about the rejected invitation.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
      ]),
    ),
  },
  { ref: 'RejectResourceShareInvitationResponse' },
)

export type RejectResourceShareInvitationResponse = Static<
  typeof RejectResourceShareInvitationResponseSchema
>

export const ReplacePermissionAssociationsResponseSchema = Type.Object(
  {
    replacePermissionAssociationsWork: Type.Optional(
      Type.Intersect([
        ReplacePermissionAssociationsWorkSchema,
        Type.Any({
          description:
            'Specifies a data structure that you can use to track the asynchronous tasks that RAM performs to complete this operation. You can use the <a>ListReplacePermissionAssociationsWork</a> operation and pass the <code>id</code> value returned in this structure.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
      ]),
    ),
  },
  { ref: 'ReplacePermissionAssociationsResponse' },
)

export type ReplacePermissionAssociationsResponse = Static<
  typeof ReplacePermissionAssociationsResponseSchema
>

export const SetDefaultPermissionVersionResponseSchema = Type.Object(
  {
    returnValue: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A boolean value that indicates whether the operation was successful.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
      ]),
    ),
  },
  { ref: 'SetDefaultPermissionVersionResponse' },
)

export type SetDefaultPermissionVersionResponse = Static<
  typeof SetDefaultPermissionVersionResponseSchema
>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagLimitExceededExceptionSchema = Type.Any({ ref: 'TagLimitExceededException' })

export type TagLimitExceededException = Static<typeof TagLimitExceededExceptionSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const UpdateResourceShareResponseSchema = Type.Object(
  {
    resourceShare: Type.Optional(
      Type.Intersect([
        ResourceShareSchema,
        Type.Any({ description: 'Information about the resource share.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateResourceShareResponse' },
)

export type UpdateResourceShareResponse = Static<typeof UpdateResourceShareResponseSchema>

export const AcceptResourceShareInvitationRequestSchema = Type.Object(
  {
    resourceShareInvitationArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to accept.',
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
      ]),
    ),
  },
  { ref: 'AcceptResourceShareInvitationRequest' },
)

export type AcceptResourceShareInvitationRequest = Static<
  typeof AcceptResourceShareInvitationRequestSchema
>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const AssociateResourceSharePermissionRequestSchema = Type.Object(
  {
    resourceShareArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share to which you want to add or replace permissions.',
      }),
    ]),
    permissionArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission to associate with the resource share. To find the ARN for a permission, use either the <a>ListPermissions</a> operation or go to the <a href="https://console.aws.amazon.com/ram/home#Permissions:">Permissions library</a> page in the RAM console and then choose the name of the permission. The ARN is displayed on the detail page.',
      }),
    ]),
    replace: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Specifies whether the specified permission should replace the existing permission associated with the resource share. Use <code>true</code> to replace the current permissions. Use <code>false</code> to add the permission to a resource share that currently doesn't have a permission. The default value is <code>false</code>.</p> <note> <p>A resource share can have only one permission per resource type. If a resource share already has a permission for the specified resource type and you don't set <code>replace</code> to <code>true</code> then the operation returns an error. This helps prevent accidental overwriting of a permission.</p> </note>",
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
      ]),
    ),
    permissionVersion: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>Specifies the version of the RAM permission to associate with the resource share. You can specify <i>only</i> the version that is currently set as the default version for the permission. If you also set the <code>replace</code> pararameter to <code>true</code>, then this operation updates an outdated version of the permission to the current default version.</p> <note> <p>You don't need to specify this parameter because the default behavior is to use the version that is currently set as the default version for the permission. This parameter is supported for backwards compatibility.</p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'AssociateResourceSharePermissionRequest' },
)

export type AssociateResourceSharePermissionRequest = Static<
  typeof AssociateResourceSharePermissionRequestSchema
>

export const ResourceArnListSchema = Type.Array(StringSchema, { ref: 'ResourceArnList' })

export type ResourceArnList = Static<typeof ResourceArnListSchema>

export const PrincipalArnOrIdListSchema = Type.Array(StringSchema, { ref: 'PrincipalArnOrIdList' })

export type PrincipalArnOrIdList = Static<typeof PrincipalArnOrIdListSchema>

export const AssociateResourceShareRequestSchema = Type.Object(
  {
    resourceShareArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add principals or resources to.',
      }),
    ]),
    resourceArns: Type.Optional(
      Type.Intersect([
        ResourceArnListSchema,
        Type.Any({
          description:
            'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources that you want to share. This can be <code>null</code> if you want to add only principals.',
        }),
      ]),
    ),
    principals: Type.Optional(
      Type.Intersect([
        PrincipalArnOrIdListSchema,
        Type.Any({
          description:
            '<p>Specifies a list of principals to whom you want to the resource share. This can be <code>null</code> if you want to add only resources.</p> <p>What the principals can do with the resources in the share is determined by the RAM permissions that you associate with the resource share. See <a>AssociateResourceSharePermission</a>.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
      ]),
    ),
  },
  { ref: 'AssociateResourceShareRequest' },
)

export type AssociateResourceShareRequest = Static<typeof AssociateResourceShareRequestSchema>

export const PermissionNameSchema = Type.String({
  ref: 'PermissionName',
  pattern: '[\\w.-]*',
  minLength: 1,
  maxLength: 36,
})

export type PermissionName = Static<typeof PermissionNameSchema>

export const CreatePermissionRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      PermissionNameSchema,
      Type.Any({
        description:
          'Specifies the name of the customer managed permission. The name must be unique within the Amazon Web Services Region.',
      }),
    ]),
    resourceType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Specifies the name of the resource type that this customer managed permission applies to.</p> <p>The format is <code> <i>&lt;service-code&gt;</i>:<i>&lt;resource-type&gt;</i> </code> and is not case sensitive. For example, to specify an Amazon EC2 Subnet, you can use the string <code>ec2:subnet</code>. To see the list of valid values for this parameter, query the <a>ListResourceTypes</a> operation.</p>',
      }),
    ]),
    policyTemplate: Type.Intersect([
      PolicySchema,
      Type.Any({
        description:
          '<p>A string in JSON format string that contains the following elements of a resource-based policy:</p> <ul> <li> <p> <b>Effect</b>: must be set to <code>ALLOW</code>.</p> </li> <li> <p> <b>Action</b>: specifies the actions that are allowed by this customer managed permission. The list must contain only actions that are supported by the specified resource type. For a list of all actions supported by each resource type, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> <li> <p> <b>Condition</b>: (optional) specifies conditional parameters that must evaluate to true when a user attempts an action for that action to be allowed. For more information about the Condition element, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM policies: Condition element</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> </ul> <p>This template can\'t include either the <code>Resource</code> or <code>Principal</code> elements. Those are both filled in by RAM when it instantiates the resource-based policy on each resource shared using this managed permission. The <code>Resource</code> comes from the ARN of the specific resource that you are sharing. The <code>Principal</code> comes from the list of identities added to the resource share.</p>',
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Specifies a list of one or more tag key and value pairs to attach to the permission.',
        }),
      ]),
    ),
  },
  { ref: 'CreatePermissionRequest' },
)

export type CreatePermissionRequest = Static<typeof CreatePermissionRequestSchema>

export const CreatePermissionVersionRequestSchema = Type.Object(
  {
    permissionArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the customer managed permission you\'re creating a new version for.',
      }),
    ]),
    policyTemplate: Type.Intersect([
      PolicySchema,
      Type.Any({
        description:
          '<p>A string in JSON format string that contains the following elements of a resource-based policy:</p> <ul> <li> <p> <b>Effect</b>: must be set to <code>ALLOW</code>.</p> </li> <li> <p> <b>Action</b>: specifies the actions that are allowed by this customer managed permission. The list must contain only actions that are supported by the specified resource type. For a list of all actions supported by each resource type, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> <li> <p> <b>Condition</b>: (optional) specifies conditional parameters that must evaluate to true when a user attempts an action for that action to be allowed. For more information about the Condition element, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM policies: Condition element</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> </ul> <p>This template can\'t include either the <code>Resource</code> or <code>Principal</code> elements. Those are both filled in by RAM when it instantiates the resource-based policy on each resource shared using this managed permission. The <code>Resource</code> comes from the ARN of the specific resource that you are sharing. The <code>Principal</code> comes from the list of identities added to the resource share.</p>',
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreatePermissionVersionRequest' },
)

export type CreatePermissionVersionRequest = Static<typeof CreatePermissionVersionRequestSchema>

export const PermissionArnListSchema = Type.Array(StringSchema, { ref: 'PermissionArnList' })

export type PermissionArnList = Static<typeof PermissionArnListSchema>

export const CreateResourceShareRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Specifies the name of the resource share.' }),
    ]),
    resourceArns: Type.Optional(
      Type.Intersect([
        ResourceArnListSchema,
        Type.Any({
          description:
            'Specifies a list of one or more ARNs of the resources to associate with the resource share.',
        }),
      ]),
    ),
    principals: Type.Optional(
      Type.Intersect([
        PrincipalArnOrIdListSchema,
        Type.Any({
          description:
            '<p>Specifies a list of one or more principals to associate with the resource share.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "Specifies one or more tags to attach to the resource share itself. It doesn't attach the tags to the resources associated with the resource share.",
        }),
      ]),
    ),
    allowExternalPrincipals: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether principals outside your organization in Organizations can be associated with a resource share. A value of <code>true</code> lets you share with individual Amazon Web Services accounts that are <i>not</i> in your organization. A value of <code>false</code> only has meaning if your account is a member of an Amazon Web Services Organization. The default value is <code>true</code>.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
      ]),
    ),
    permissionArns: Type.Optional(
      Type.Intersect([
        PermissionArnListSchema,
        Type.Any({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the RAM permission to associate with the resource share. If you do not specify an ARN for the permission, RAM automatically attaches the default version of the permission for each resource type. You can associate only one permission with each resource type included in the resource share.',
        }),
      ]),
    ),
  },
  { ref: 'CreateResourceShareRequest' },
)

export type CreateResourceShareRequest = Static<typeof CreateResourceShareRequestSchema>

export const DeletePermissionRequestSchema = Type.Object({}, { ref: 'DeletePermissionRequest' })

export type DeletePermissionRequest = Static<typeof DeletePermissionRequestSchema>

export const DeletePermissionVersionRequestSchema = Type.Object(
  {},
  { ref: 'DeletePermissionVersionRequest' },
)

export type DeletePermissionVersionRequest = Static<typeof DeletePermissionVersionRequestSchema>

export const DeleteResourceShareRequestSchema = Type.Object(
  {},
  { ref: 'DeleteResourceShareRequest' },
)

export type DeleteResourceShareRequest = Static<typeof DeleteResourceShareRequestSchema>

export const DisassociateResourceSharePermissionRequestSchema = Type.Object(
  {
    resourceShareArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove the managed permission from.',
      }),
    ]),
    permissionArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission to disassociate from the resource share. Changes to permissions take effect immediately.',
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateResourceSharePermissionRequest' },
)

export type DisassociateResourceSharePermissionRequest = Static<
  typeof DisassociateResourceSharePermissionRequestSchema
>

export const DisassociateResourceShareRequestSchema = Type.Object(
  {
    resourceShareArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove resources or principals from.',
      }),
    ]),
    resourceArns: Type.Optional(
      Type.Intersect([
        ResourceArnListSchema,
        Type.Any({
          description:
            'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> for one or more resources that you want to remove from the resource share. After the operation runs, these resources are no longer shared with principals associated with the resource share.',
        }),
      ]),
    ),
    principals: Type.Optional(
      Type.Intersect([
        PrincipalArnOrIdListSchema,
        Type.Any({
          description:
            '<p>Specifies a list of one or more principals that no longer are to have access to the resources in this resource share.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateResourceShareRequest' },
)

export type DisassociateResourceShareRequest = Static<typeof DisassociateResourceShareRequestSchema>

export const EnableSharingWithAwsOrganizationRequestSchema = Type.Object(
  {},
  { ref: 'EnableSharingWithAwsOrganizationRequest' },
)

export type EnableSharingWithAwsOrganizationRequest = Static<
  typeof EnableSharingWithAwsOrganizationRequestSchema
>

export const GetPermissionRequestSchema = Type.Object(
  {
    permissionArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the permission whose contents you want to retrieve. To find the ARN for a permission, use either the <a>ListPermissions</a> operation or go to the <a href="https://console.aws.amazon.com/ram/home#Permissions:">Permissions library</a> page in the RAM console and then choose the name of the permission. The ARN is displayed on the detail page.',
      }),
    ]),
    permissionVersion: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>Specifies the version number of the RAM permission to retrieve. If you don't specify this parameter, the operation retrieves the default version.</p> <p>To see the list of available versions, use <a>ListPermissionVersions</a>.</p>",
        }),
      ]),
    ),
  },
  { ref: 'GetPermissionRequest' },
)

export type GetPermissionRequest = Static<typeof GetPermissionRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 500 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const GetResourcePoliciesRequestSchema = Type.Object(
  {
    resourceArns: Type.Intersect([
      ResourceArnListSchema,
      Type.Any({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources whose policies you want to retrieve.',
      }),
    ]),
    principal: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Specifies the principal.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'GetResourcePoliciesRequest' },
)

export type GetResourcePoliciesRequest = Static<typeof GetResourcePoliciesRequestSchema>

export const ResourceShareArnListSchema = Type.Array(StringSchema, { ref: 'ResourceShareArnList' })

export type ResourceShareArnList = Static<typeof ResourceShareArnListSchema>

export const GetResourceShareAssociationsRequestSchema = Type.Object(
  {
    associationType: Type.Intersect([
      ResourceShareAssociationTypeSchema,
      Type.Any({
        description:
          '<p>Specifies whether you want to retrieve the associations that involve a specified resource or principal.</p> <ul> <li> <p> <code>PRINCIPAL</code> – list the principals whose associations you want to see.</p> </li> <li> <p> <code>RESOURCE</code> – list the resources whose associations you want to see.</p> </li> </ul>',
      }),
    ]),
    resourceShareArns: Type.Optional(
      Type.Intersect([
        ResourceShareArnListSchema,
        Type.Any({
          description:
            'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share whose associations you want to retrieve.',
        }),
      ]),
    ),
    resourceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource whose resource shares you want to retrieve.</p> <p>You cannot specify this parameter if the association type is <code>PRINCIPAL</code>.</p>',
        }),
      ]),
    ),
    principal: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the ID of the principal whose resource shares you want to retrieve. This can be an Amazon Web Services account ID, an organization ID, an organizational unit ID, or the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an individual IAM user or role.</p> <p>You cannot specify this parameter if the association type is <code>RESOURCE</code>.</p>',
        }),
      ]),
    ),
    associationStatus: Type.Optional(
      Type.Intersect([
        ResourceShareAssociationStatusSchema,
        Type.Any({
          description:
            'Specifies that you want to retrieve only associations that have this status.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'GetResourceShareAssociationsRequest' },
)

export type GetResourceShareAssociationsRequest = Static<
  typeof GetResourceShareAssociationsRequestSchema
>

export const ResourceShareInvitationArnListSchema = Type.Array(StringSchema, {
  ref: 'ResourceShareInvitationArnList',
})

export type ResourceShareInvitationArnList = Static<typeof ResourceShareInvitationArnListSchema>

export const GetResourceShareInvitationsRequestSchema = Type.Object(
  {
    resourceShareInvitationArns: Type.Optional(
      Type.Intersect([
        ResourceShareInvitationArnListSchema,
        Type.Any({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share invitations you want information about.',
        }),
      ]),
    ),
    resourceShareArns: Type.Optional(
      Type.Intersect([
        ResourceShareArnListSchema,
        Type.Any({
          description:
            'Specifies that you want details about invitations only for the resource shares described by this list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'GetResourceShareInvitationsRequest' },
)

export type GetResourceShareInvitationsRequest = Static<
  typeof GetResourceShareInvitationsRequestSchema
>

export const ResourceOwnerSchema = Type.Union(
  [Type.Literal('SELF'), Type.Literal('OTHER-ACCOUNTS')],
  { ref: 'ResourceOwner' },
)

export type ResourceOwner = Static<typeof ResourceOwnerSchema>

export const TagFiltersSchema = Type.Array(TagFilterSchema, { ref: 'TagFilters' })

export type TagFilters = Static<typeof TagFiltersSchema>

export const GetResourceSharesRequestSchema = Type.Object(
  {
    resourceShareArns: Type.Optional(
      Type.Intersect([
        ResourceShareArnListSchema,
        Type.Any({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of individual resource shares that you want information about.',
        }),
      ]),
    ),
    resourceShareStatus: Type.Optional(
      Type.Intersect([
        ResourceShareStatusSchema,
        Type.Any({
          description:
            'Specifies that you want to retrieve details of only those resource shares that have this status.',
        }),
      ]),
    ),
    resourceOwner: Type.Intersect([
      ResourceOwnerSchema,
      Type.Any({
        description:
          '<p>Specifies that you want to retrieve details of only those resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resource shares that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resource shares that other accounts share with your account</p> </li> </ul>',
      }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the name of an individual resource share that you want to retrieve details about.',
        }),
      ]),
    ),
    tagFilters: Type.Optional(
      Type.Intersect([
        TagFiltersSchema,
        Type.Any({
          description:
            'Specifies that you want to retrieve details of only those resource shares that match the specified tag keys and values.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
    permissionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies that you want to retrieve details of only those resource shares that use the managed permission with this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
        }),
      ]),
    ),
    permissionVersion: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Specifies that you want to retrieve details for only those resource shares that use the specified version of the managed permission.',
        }),
      ]),
    ),
  },
  { ref: 'GetResourceSharesRequest' },
)

export type GetResourceSharesRequest = Static<typeof GetResourceSharesRequestSchema>

export const ResourceRegionScopeFilterSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('REGIONAL'), Type.Literal('GLOBAL')],
  { ref: 'ResourceRegionScopeFilter' },
)

export type ResourceRegionScopeFilter = Static<typeof ResourceRegionScopeFilterSchema>

export const ListPendingInvitationResourcesRequestSchema = Type.Object(
  {
    resourceShareInvitationArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation. You can use <a>GetResourceShareInvitations</a> to find the ARN of the invitation.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
    resourceRegionScope: Type.Optional(
      Type.Intersect([
        ResourceRegionScopeFilterSchema,
        Type.Any({
          description:
            '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListPendingInvitationResourcesRequest' },
)

export type ListPendingInvitationResourcesRequest = Static<
  typeof ListPendingInvitationResourcesRequestSchema
>

export const ListPermissionAssociationsRequestSchema = Type.Object(
  {
    permissionArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission.',
        }),
      ]),
    ),
    permissionVersion: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "Specifies that you want to list only those associations with resource shares that use this version of the managed permission. If you don't provide a value for this parameter, then the operation returns information about associations with resource shares that use any version of the managed permission.",
        }),
      ]),
    ),
    associationStatus: Type.Optional(
      Type.Intersect([
        ResourceShareAssociationStatusSchema,
        Type.Any({
          description:
            'Specifies that you want to list only those associations with resource shares that match this status.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies that you want to list only those associations with resource shares that include at least one resource of this resource type.',
        }),
      ]),
    ),
    featureSet: Type.Optional(
      Type.Intersect([
        PermissionFeatureSetSchema,
        Type.Any({
          description:
            'Specifies that you want to list only those associations with resource shares that have a <code>featureSet</code> with this value.',
        }),
      ]),
    ),
    defaultVersion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>When <code>true</code>, specifies that you want to list only those associations with resource shares that use the default version of the specified managed permission.</p> <p>When <code>false</code> (the default value), lists associations with resource shares that use any version of the specified managed permission.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPermissionAssociationsRequest' },
)

export type ListPermissionAssociationsRequest = Static<
  typeof ListPermissionAssociationsRequestSchema
>

export const ListPermissionVersionsRequestSchema = Type.Object(
  {
    permissionArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission whose versions you want to list. You can use the <code>permissionVersion</code> parameter on the <a>AssociateResourceSharePermission</a> operation to specify a non-default version to attach.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPermissionVersionsRequest' },
)

export type ListPermissionVersionsRequest = Static<typeof ListPermissionVersionsRequestSchema>

export const PermissionTypeFilterSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('AWS_MANAGED'), Type.Literal('CUSTOMER_MANAGED')],
  { ref: 'PermissionTypeFilter' },
)

export type PermissionTypeFilter = Static<typeof PermissionTypeFilterSchema>

export const ListPermissionsRequestSchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies that you want to list only those permissions that apply to the specified resource type. This parameter is not case sensitive.</p> <p>For example, to list only permissions that apply to Amazon EC2 subnets, specify <code>ec2:subnet</code>. You can use the <a>ListResourceTypes</a> operation to get the specific string required.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
    permissionType: Type.Optional(
      Type.Intersect([
        PermissionTypeFilterSchema,
        Type.Any({
          description:
            "<p>Specifies that you want to list only permissions of this type:</p> <ul> <li> <p> <code>AWS</code> – returns only Amazon Web Services managed permissions.</p> </li> <li> <p> <code>LOCAL</code> – returns only customer managed permissions</p> </li> <li> <p> <code>ALL</code> – returns both Amazon Web Services managed permissions and customer managed permissions.</p> </li> </ul> <p>If you don't specify this parameter, the default is <code>All</code>.</p>",
        }),
      ]),
    ),
  },
  { ref: 'ListPermissionsRequest' },
)

export type ListPermissionsRequest = Static<typeof ListPermissionsRequestSchema>

export const ListPrincipalsRequestSchema = Type.Object(
  {
    resourceOwner: Type.Intersect([
      ResourceOwnerSchema,
      Type.Any({
        description:
          '<p>Specifies that you want to list information for only resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – principals that your account is sharing resources with</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – principals that are sharing resources with your account</p> </li> </ul>',
      }),
    ]),
    resourceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies that you want to list principal information for the resource share with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
        }),
      ]),
    ),
    principals: Type.Optional(
      Type.Intersect([
        PrincipalArnOrIdListSchema,
        Type.Any({
          description:
            '<p>Specifies that you want to list information for only the listed principals.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies that you want to list information for only principals associated with resource shares that include the specified resource type.</p> <p>For a list of valid values, query the <a>ListResourceTypes</a> operation.</p>',
        }),
      ]),
    ),
    resourceShareArns: Type.Optional(
      Type.Intersect([
        ResourceShareArnListSchema,
        Type.Any({
          description:
            'Specifies that you want to list information for only principals associated with the resource shares specified by a list the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPrincipalsRequest' },
)

export type ListPrincipalsRequest = Static<typeof ListPrincipalsRequestSchema>

export const ReplacePermissionAssociationsWorkIdListSchema = Type.Array(StringSchema, {
  ref: 'ReplacePermissionAssociationsWorkIdList',
})

export type ReplacePermissionAssociationsWorkIdList = Static<
  typeof ReplacePermissionAssociationsWorkIdListSchema
>

export const ListReplacePermissionAssociationsWorkRequestSchema = Type.Object(
  {
    workIds: Type.Optional(
      Type.Intersect([
        ReplacePermissionAssociationsWorkIdListSchema,
        Type.Any({
          description:
            'A list of IDs. These values come from the <code>id</code>field of the <code>replacePermissionAssociationsWork</code>structure returned by the <a>ReplacePermissionAssociations</a> operation. ',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ReplacePermissionAssociationsWorkStatusSchema,
        Type.Any({
          description:
            'Specifies that you want to see only the details about requests with a status that matches this value.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListReplacePermissionAssociationsWorkRequest' },
)

export type ListReplacePermissionAssociationsWorkRequest = Static<
  typeof ListReplacePermissionAssociationsWorkRequestSchema
>

export const ListResourceSharePermissionsRequestSchema = Type.Object(
  {
    resourceShareArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share for which you want to retrieve the associated permissions.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourceSharePermissionsRequest' },
)

export type ListResourceSharePermissionsRequest = Static<
  typeof ListResourceSharePermissionsRequestSchema
>

export const ListResourceTypesRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
    resourceRegionScope: Type.Optional(
      Type.Intersect([
        ResourceRegionScopeFilterSchema,
        Type.Any({
          description:
            '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListResourceTypesRequest' },
)

export type ListResourceTypesRequest = Static<typeof ListResourceTypesRequestSchema>

export const ListResourcesRequestSchema = Type.Object(
  {
    resourceOwner: Type.Intersect([
      ResourceOwnerSchema,
      Type.Any({
        description:
          '<p>Specifies that you want to list only the resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resources that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resources that other accounts share with your account</p> </li> </ul>',
      }),
    ]),
    principal: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies that you want to list only the resource shares that are associated with the specified principal.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies that you want to list only the resource shares that include resources of the specified resource type.</p> <p>For valid values, query the <a>ListResourceTypes</a> operation.</p>',
        }),
      ]),
    ),
    resourceArns: Type.Optional(
      Type.Intersect([
        ResourceArnListSchema,
        Type.Any({
          description:
            'Specifies that you want to list only the resource shares that include resources with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
        }),
      ]),
    ),
    resourceShareArns: Type.Optional(
      Type.Intersect([
        ResourceShareArnListSchema,
        Type.Any({
          description:
            'Specifies that you want to list only resources in the resource shares identified by the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
    resourceRegionScope: Type.Optional(
      Type.Intersect([
        ResourceRegionScopeFilterSchema,
        Type.Any({
          description:
            '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListResourcesRequest' },
)

export type ListResourcesRequest = Static<typeof ListResourcesRequestSchema>

export const PromotePermissionCreatedFromPolicyRequestSchema = Type.Object(
  {
    permissionArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the <code>CREATED_FROM_POLICY</code> permission that you want to promote. You can get this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> by calling the <a>ListResourceSharePermissions</a> operation.',
      }),
    ]),
    name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Specifies a name for the promoted customer managed permission.' }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PromotePermissionCreatedFromPolicyRequest' },
)

export type PromotePermissionCreatedFromPolicyRequest = Static<
  typeof PromotePermissionCreatedFromPolicyRequestSchema
>

export const PromoteResourceShareCreatedFromPolicyRequestSchema = Type.Object(
  {},
  { ref: 'PromoteResourceShareCreatedFromPolicyRequest' },
)

export type PromoteResourceShareCreatedFromPolicyRequest = Static<
  typeof PromoteResourceShareCreatedFromPolicyRequestSchema
>

export const RejectResourceShareInvitationRequestSchema = Type.Object(
  {
    resourceShareInvitationArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to reject.',
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
      ]),
    ),
  },
  { ref: 'RejectResourceShareInvitationRequest' },
)

export type RejectResourceShareInvitationRequest = Static<
  typeof RejectResourceShareInvitationRequestSchema
>

export const ReplacePermissionAssociationsRequestSchema = Type.Object(
  {
    fromPermissionArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to replace.',
      }),
    ]),
    fromPermissionVersion: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Specifies that you want to updated the permissions for only those resource shares that use the specified version of the managed permission.',
        }),
      ]),
    ),
    toPermissionArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>Specifies the ARN of the managed permission that you want to associate with resource shares in place of the one specified by <code>fromPerssionArn</code> and <code>fromPermissionVersion</code>.</p> <p>The operation always associates the version that is currently the default for the specified managed permission.</p>',
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ReplacePermissionAssociationsRequest' },
)

export type ReplacePermissionAssociationsRequest = Static<
  typeof ReplacePermissionAssociationsRequestSchema
>

export const SetDefaultPermissionVersionRequestSchema = Type.Object(
  {
    permissionArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the customer managed permission whose default version you want to change.',
      }),
    ]),
    permissionVersion: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'Specifies the version number that you want to designate as the default for customer managed permission. To see a list of all available version numbers, use <a>ListPermissionVersions</a>.',
      }),
    ]),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
      ]),
    ),
  },
  { ref: 'SetDefaultPermissionVersionRequest' },
)

export type SetDefaultPermissionVersionRequest = Static<
  typeof SetDefaultPermissionVersionRequestSchema
>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    resourceShareArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add tags to. You must specify <i>either</i> <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
        }),
      ]),
    ),
    tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'A list of one or more tag key and value pairs. The tag key must be present and not be an empty string. The tag value must be present but can be an empty string.',
      }),
    ]),
    resourceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to add tags to. You must specify <i>either</i> <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
        }),
      ]),
    ),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    resourceShareArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove tags from. The tags are removed from the resource share, not the resources in the resource share. You must specify either <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
        }),
      ]),
    ),
    tagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description: 'Specifies a list of one or more tag keys that you want to remove.',
      }),
    ]),
    resourceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to remove tags from. You must specify either <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
        }),
      ]),
    ),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateResourceShareRequestSchema = Type.Object(
  {
    resourceShareArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to modify.',
      }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'If specified, the new name that you want to attach to the resource share.',
        }),
      ]),
    ),
    allowExternalPrincipals: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether principals outside your organization in Organizations can be associated with a resource share.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateResourceShareRequest' },
)

export type UpdateResourceShareRequest = Static<typeof UpdateResourceShareRequestSchema>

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
