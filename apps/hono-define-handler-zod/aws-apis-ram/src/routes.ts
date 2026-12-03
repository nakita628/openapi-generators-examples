import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const DateTimeSchema = z.iso.datetime({ offset: true })

export type DateTime = z.infer<typeof DateTimeSchema>

export const ResourceShareInvitationStatusSchema = z.enum([
  'PENDING',
  'ACCEPTED',
  'REJECTED',
  'EXPIRED',
])

export type ResourceShareInvitationStatus = z.infer<typeof ResourceShareInvitationStatusSchema>

export const ResourceShareAssociationTypeSchema = z.enum(['PRINCIPAL', 'RESOURCE'])

export type ResourceShareAssociationType = z.infer<typeof ResourceShareAssociationTypeSchema>

export const ResourceShareAssociationStatusSchema = z.enum([
  'ASSOCIATING',
  'ASSOCIATED',
  'FAILED',
  'DISASSOCIATING',
  'DISASSOCIATED',
])

export type ResourceShareAssociationStatus = z.infer<typeof ResourceShareAssociationStatusSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const ResourceShareAssociationSchema = z
  .object({
    resourceShareArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share.',
          }),
      )
      .exactOptional(),
    resourceShareName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the resource share.' }))
      .exactOptional(),
    associatedEntity: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The associated entity. This can be either of the following:</p> <ul> <li> <p>For a resource association, this is the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource.</p> </li> <li> <p>For principal associations, this is one of the following:</p> <ul> <li> <p>The ID of an Amazon Web Services account</p> </li> <li> <p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations</p> </li> <li> <p>The ARN of an organizational unit (OU) in Organizations</p> </li> <li> <p>The ARN of an IAM role</p> </li> <li> <p>The ARN of an IAM user</p> </li> </ul> </li> </ul>',
          }),
      )
      .exactOptional(),
    associationType: z
      .intersection(
        ResourceShareAssociationTypeSchema,
        z.any().meta({ description: 'The type of entity included in this association.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ResourceShareAssociationStatusSchema,
        z.any().meta({ description: 'The current status of the association.' }),
      )
      .exactOptional(),
    statusMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A message about the status of the association.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time when the association was created.' }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time when the association was last updated.' }),
      )
      .exactOptional(),
    external: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the principal belongs to the same organization in Organizations as the Amazon Web Services account that owns the resource share.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an association between a resource share and either a principal or a resource.',
  })

export type ResourceShareAssociation = z.infer<typeof ResourceShareAssociationSchema>

export const ResourceShareAssociationListSchema = z.array(ResourceShareAssociationSchema)

export type ResourceShareAssociationList = z.infer<typeof ResourceShareAssociationListSchema>

export const ResourceShareInvitationSchema = z
  .object({
    resourceShareInvitationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation.',
          }),
      )
      .exactOptional(),
    resourceShareName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the resource share.' }))
      .exactOptional(),
    resourceShareArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share',
          }),
      )
      .exactOptional(),
    senderAccountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Amazon Web Services account that sent the invitation.',
          }),
      )
      .exactOptional(),
    receiverAccountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Amazon Web Services account that received the invitation.',
          }),
      )
      .exactOptional(),
    invitationTimestamp: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time when the invitation was sent.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ResourceShareInvitationStatusSchema,
        z.any().meta({ description: 'The current status of the invitation.' }),
      )
      .exactOptional(),
    resourceShareAssociations: z
      .intersection(
        ResourceShareAssociationListSchema,
        z
          .any()
          .meta({
            description:
              'To view the resources associated with a pending resource share invitation, use <a>ListPendingInvitationResources</a>.This member has been deprecated. Use ListPendingInvitationResources.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    receiverArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the IAM user or role that received the invitation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an invitation for an Amazon Web Services account to join a resource share.',
  })

export type ResourceShareInvitation = z.infer<typeof ResourceShareInvitationSchema>

export const AcceptResourceShareInvitationResponseSchema = z.object({
  resourceShareInvitation: z
    .intersection(
      ResourceShareInvitationSchema,
      z
        .any()
        .meta({
          description: 'An object that contains information about the specified invitation.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
    )
    .exactOptional(),
})

export type AcceptResourceShareInvitationResponse = z.infer<
  typeof AcceptResourceShareInvitationResponseSchema
>

export const MalformedArnExceptionSchema = z.any()

export type MalformedArnException = z.infer<typeof MalformedArnExceptionSchema>

export const OperationNotPermittedExceptionSchema = z.any()

export type OperationNotPermittedException = z.infer<typeof OperationNotPermittedExceptionSchema>

export const ResourceShareInvitationArnNotFoundExceptionSchema = z.any()

export type ResourceShareInvitationArnNotFoundException = z.infer<
  typeof ResourceShareInvitationArnNotFoundExceptionSchema
>

export const ResourceShareInvitationAlreadyAcceptedExceptionSchema = z.any()

export type ResourceShareInvitationAlreadyAcceptedException = z.infer<
  typeof ResourceShareInvitationAlreadyAcceptedExceptionSchema
>

export const ResourceShareInvitationAlreadyRejectedExceptionSchema = z.any()

export type ResourceShareInvitationAlreadyRejectedException = z.infer<
  typeof ResourceShareInvitationAlreadyRejectedExceptionSchema
>

export const ResourceShareInvitationExpiredExceptionSchema = z.any()

export type ResourceShareInvitationExpiredException = z.infer<
  typeof ResourceShareInvitationExpiredExceptionSchema
>

export const ServerInternalExceptionSchema = z.any()

export type ServerInternalException = z.infer<typeof ServerInternalExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const InvalidClientTokenExceptionSchema = z.any()

export type InvalidClientTokenException = z.infer<typeof InvalidClientTokenExceptionSchema>

export const IdempotentParameterMismatchExceptionSchema = z.any()

export type IdempotentParameterMismatchException = z.infer<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const AssociateResourceShareResponseSchema = z.object({
  resourceShareAssociations: z
    .intersection(
      ResourceShareAssociationListSchema,
      z
        .any()
        .meta({
          description: 'An array of objects that contain information about the associations.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
    )
    .exactOptional(),
})

export type AssociateResourceShareResponse = z.infer<typeof AssociateResourceShareResponseSchema>

export const UnknownResourceExceptionSchema = z.any()

export type UnknownResourceException = z.infer<typeof UnknownResourceExceptionSchema>

export const InvalidStateTransitionExceptionSchema = z.any()

export type InvalidStateTransitionException = z.infer<typeof InvalidStateTransitionExceptionSchema>

export const ResourceShareLimitExceededExceptionSchema = z.any()

export type ResourceShareLimitExceededException = z.infer<
  typeof ResourceShareLimitExceededExceptionSchema
>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const AssociateResourceSharePermissionResponseSchema = z.object({
  returnValue: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
    )
    .exactOptional(),
})

export type AssociateResourceSharePermissionResponse = z.infer<
  typeof AssociateResourceSharePermissionResponseSchema
>

export const PermissionTypeSchema = z.enum(['CUSTOMER_MANAGED', 'AWS_MANAGED'])

export type PermissionType = z.infer<typeof PermissionTypeSchema>

export const PermissionFeatureSetSchema = z.enum([
  'CREATED_FROM_POLICY',
  'PROMOTING_TO_STANDARD',
  'STANDARD',
])

export type PermissionFeatureSet = z.infer<typeof PermissionFeatureSetSchema>

export const TagKeySchema = z.string()

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string()

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    key: z
      .intersection(
        TagKeySchema,
        z
          .any()
          .meta({
            description:
              'The key, or name, attached to the tag. Every tag must have a key. Key names are case sensitive.',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              'The string value attached to the tag. The value can be an empty string. Key values are case sensitive.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A structure containing a tag. A tag is metadata that you can attach to your resources to help organize and categorize them. You can also use them to help you secure your resources. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_tags.html">Controlling access to Amazon Web Services resources using tags</a>.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference Guide</i>.</p>',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const ResourceSharePermissionSummarySchema = z
  .object({
    arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the permission you want information about.',
          }),
      )
      .exactOptional(),
    version: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The version of the permission associated with this resource share.',
          }),
      )
      .exactOptional(),
    defaultVersion: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the version of the managed permission used by this resource share is the default version for this managed permission.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of this managed permission.' }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of resource to which this permission applies. This takes the form of: <code>service-code</code>:<code>resource-code</code>, and is case-insensitive. For example, an Amazon EC2 Subnet would be represented by the string <code>ec2:subnet</code>.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the permission.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time when the permission was created.' }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time when the permission was last updated.' }),
      )
      .exactOptional(),
    isResourceTypeDefault: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the managed permission associated with this resource share is the default managed permission for all resources of this resource type.',
          }),
      )
      .exactOptional(),
    permissionType: z
      .intersection(
        PermissionTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of managed permission. This can be one of the following values:</p> <ul> <li> <p> <code>AWS_MANAGED</code> – Amazon Web Services created and manages this managed permission. You can associate it with your resource shares, but you can't modify it.</p> </li> <li> <p> <code>CUSTOMER_MANAGED</code> – You, or another principal in your account created this managed permission. You can associate it with your resource shares and create new versions that have different permissions.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    featureSet: z
      .intersection(
        PermissionFeatureSetSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates what features are available for this resource share. This parameter can have one of the following values:</p> <ul> <li> <p> <b>STANDARD</b> – A resource share that supports all functionality. These resource shares are visible to all principals you share the resource share with. You can modify these resource shares in RAM using the console or APIs. This resource share might have been created by RAM, or it might have been <b>CREATED_FROM_POLICY</b> and then promoted.</p> </li> <li> <p> <b>CREATED_FROM_POLICY</b> – The customer manually shared a resource by attaching a resource-based policy. That policy did not match any existing managed permissions, so RAM created this customer managed permission automatically on the customer's behalf based on the attached policy document. This type of resource share is visible only to the Amazon Web Services account that created it. You can't modify it in RAM unless you promote it. For more information, see <a>PromoteResourceShareCreatedFromPolicy</a>.</p> </li> <li> <p> <b>PROMOTING_TO_STANDARD</b> – This resource share was originally <code>CREATED_FROM_POLICY</code>, but the customer ran the <a>PromoteResourceShareCreatedFromPolicy</a> and that operation is still in progress. This value changes to <code>STANDARD</code> when complete.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description: 'A list of the tag key value pairs currently attached to the permission.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an RAM permission.' })

export type ResourceSharePermissionSummary = z.infer<typeof ResourceSharePermissionSummarySchema>

export const CreatePermissionResponseSchema = z.object({
  permission: z
    .intersection(
      ResourceSharePermissionSummarySchema,
      z
        .any()
        .meta({
          description: 'A structure with information about this customer managed permission.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
    )
    .exactOptional(),
})

export type CreatePermissionResponse = z.infer<typeof CreatePermissionResponseSchema>

export const InvalidPolicyExceptionSchema = z.any()

export type InvalidPolicyException = z.infer<typeof InvalidPolicyExceptionSchema>

export const PermissionAlreadyExistsExceptionSchema = z.any()

export type PermissionAlreadyExistsException = z.infer<
  typeof PermissionAlreadyExistsExceptionSchema
>

export const MalformedPolicyTemplateExceptionSchema = z.any()

export type MalformedPolicyTemplateException = z.infer<
  typeof MalformedPolicyTemplateExceptionSchema
>

export const PermissionLimitExceededExceptionSchema = z.any()

export type PermissionLimitExceededException = z.infer<
  typeof PermissionLimitExceededExceptionSchema
>

export const PermissionStatusSchema = z.enum(['ATTACHABLE', 'UNATTACHABLE', 'DELETING', 'DELETED'])

export type PermissionStatus = z.infer<typeof PermissionStatusSchema>

export const ResourceSharePermissionDetailSchema = z
  .object({
    arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of this RAM managed permission.',
          }),
      )
      .exactOptional(),
    version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the permission described in this response.' }),
      )
      .exactOptional(),
    defaultVersion: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the version of the permission represented in this response is the default version for this permission.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of this permission.' }))
      .exactOptional(),
    resourceType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The resource type to which this permission applies.' }),
      )
      .exactOptional(),
    permission: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The permission's effect and actions in JSON format. The <code>effect</code> indicates whether the specified actions are allowed or denied. The <code>actions</code> list the operations to which the principal is granted or denied access.",
          }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time when the permission was created.' }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time when the permission was last updated.' }),
      )
      .exactOptional(),
    isResourceTypeDefault: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the version of the permission represented in this response is the default version for all resources of this resource type.',
          }),
      )
      .exactOptional(),
    permissionType: z
      .intersection(
        PermissionTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of managed permission. This can be one of the following values:</p> <ul> <li> <p> <code>AWS_MANAGED</code> – Amazon Web Services created and manages this managed permission. You can associate it with your resource shares, but you can't modify it.</p> </li> <li> <p> <code>CUSTOMER_MANAGED</code> – You, or another principal in your account created this managed permission. You can associate it with your resource shares and create new versions that have different permissions.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    featureSet: z
      .intersection(
        PermissionFeatureSetSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates what features are available for this resource share. This parameter can have one of the following values:</p> <ul> <li> <p> <b>STANDARD</b> – A resource share that supports all functionality. These resource shares are visible to all principals you share the resource share with. You can modify these resource shares in RAM using the console or APIs. This resource share might have been created by RAM, or it might have been <b>CREATED_FROM_POLICY</b> and then promoted.</p> </li> <li> <p> <b>CREATED_FROM_POLICY</b> – The customer manually shared a resource by attaching a resource-based policy. That policy did not match any existing managed permissions, so RAM created this customer managed permission automatically on the customer's behalf based on the attached policy document. This type of resource share is visible only to the Amazon Web Services account that created it. You can't modify it in RAM unless you promote it. For more information, see <a>PromoteResourceShareCreatedFromPolicy</a>.</p> </li> <li> <p> <b>PROMOTING_TO_STANDARD</b> – This resource share was originally <code>CREATED_FROM_POLICY</code>, but the customer ran the <a>PromoteResourceShareCreatedFromPolicy</a> and that operation is still in progress. This value changes to <code>STANDARD</code> when complete.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        PermissionStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The current status of the association between the permission and the resource share. The following are the possible values:</p> <ul> <li> <p> <code>ATTACHABLE</code> – This permission or version can be associated with resource shares.</p> </li> <li> <p> <code>UNATTACHABLE</code> – This permission or version can't currently be associated with resource shares.</p> </li> <li> <p> <code>DELETING</code> – This permission or version is in the process of being deleted.</p> </li> <li> <p> <code>DELETED</code> – This permission or version is deleted.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({ description: 'The tag key and value pairs attached to the resource share.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a RAM managed permission.' })

export type ResourceSharePermissionDetail = z.infer<typeof ResourceSharePermissionDetailSchema>

export const CreatePermissionVersionResponseSchema = z.object({
  permission: ResourceSharePermissionDetailSchema.exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
    )
    .exactOptional(),
})

export type CreatePermissionVersionResponse = z.infer<typeof CreatePermissionVersionResponseSchema>

export const PermissionVersionsLimitExceededExceptionSchema = z.any()

export type PermissionVersionsLimitExceededException = z.infer<
  typeof PermissionVersionsLimitExceededExceptionSchema
>

export const ResourceShareStatusSchema = z.enum([
  'PENDING',
  'ACTIVE',
  'FAILED',
  'DELETING',
  'DELETED',
])

export type ResourceShareStatus = z.infer<typeof ResourceShareStatusSchema>

export const ResourceShareFeatureSetSchema = z.enum([
  'CREATED_FROM_POLICY',
  'PROMOTING_TO_STANDARD',
  'STANDARD',
])

export type ResourceShareFeatureSet = z.infer<typeof ResourceShareFeatureSetSchema>

export const ResourceShareSchema = z
  .object({
    resourceShareArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the resource share.' }))
      .exactOptional(),
    owningAccountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Amazon Web Services account that owns the resource share.',
          }),
      )
      .exactOptional(),
    allowExternalPrincipals: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether principals outside your organization in Organizations can be associated with a resource share.</p> <ul> <li> <p> <code>True</code> – the resource share can be shared with any Amazon Web Services account.</p> </li> <li> <p> <code>False</code> – the resource share can be shared with only accounts in the same organization as the account that owns the resource share.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ResourceShareStatusSchema,
        z.any().meta({ description: 'The current status of the resource share.' }),
      )
      .exactOptional(),
    statusMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A message about the status of the resource share.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({ description: 'The tag key and value pairs attached to the resource share.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time when the resource share was created.' }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({ description: 'The date and time when the resource share was last updated.' }),
      )
      .exactOptional(),
    featureSet: z
      .intersection(
        ResourceShareFeatureSetSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates what features are available for this resource share. This parameter can have one of the following values:</p> <ul> <li> <p> <b>STANDARD</b> – A resource share that supports all functionality. These resource shares are visible to all principals you share the resource share with. You can modify these resource shares in RAM using the console or APIs. This resource share might have been created by RAM, or it might have been <b>CREATED_FROM_POLICY</b> and then promoted.</p> </li> <li> <p> <b>CREATED_FROM_POLICY</b> – The customer manually shared a resource by attaching a resource-based policy. That policy did not match any existing managed permissions, so RAM created this customer managed permission automatically on the customer's behalf based on the attached policy document. This type of resource share is visible only to the Amazon Web Services account that created it. You can't modify it in RAM unless you promote it. For more information, see <a>PromoteResourceShareCreatedFromPolicy</a>.</p> </li> <li> <p> <b>PROMOTING_TO_STANDARD</b> – This resource share was originally <code>CREATED_FROM_POLICY</code>, but the customer ran the <a>PromoteResourceShareCreatedFromPolicy</a> and that operation is still in progress. This value changes to <code>STANDARD</code> when complete.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a resource share in RAM.' })

export type ResourceShare = z.infer<typeof ResourceShareSchema>

export const CreateResourceShareResponseSchema = z.object({
  resourceShare: z
    .intersection(
      ResourceShareSchema,
      z.any().meta({ description: 'An object with information about the new resource share.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
    )
    .exactOptional(),
})

export type CreateResourceShareResponse = z.infer<typeof CreateResourceShareResponseSchema>

export const TagPolicyViolationExceptionSchema = z.any()

export type TagPolicyViolationException = z.infer<typeof TagPolicyViolationExceptionSchema>

export const DeletePermissionResponseSchema = z.object({
  returnValue: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({ description: 'A boolean that indicates whether the delete operations succeeded.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
    )
    .exactOptional(),
  permissionStatus: z
    .intersection(
      PermissionStatusSchema,
      z
        .any()
        .meta({
          description:
            'This operation is performed asynchronously, and this response parameter indicates the current status.',
        }),
    )
    .exactOptional(),
})

export type DeletePermissionResponse = z.infer<typeof DeletePermissionResponseSchema>

export const DeletePermissionVersionResponseSchema = z.object({
  returnValue: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'A boolean value that indicates whether the operation is successful.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
    )
    .exactOptional(),
  permissionStatus: z
    .intersection(
      PermissionStatusSchema,
      z
        .any()
        .meta({
          description:
            'This operation is performed asynchronously, and this response parameter indicates the current status.',
        }),
    )
    .exactOptional(),
})

export type DeletePermissionVersionResponse = z.infer<typeof DeletePermissionVersionResponseSchema>

export const DeleteResourceShareResponseSchema = z.object({
  returnValue: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
    )
    .exactOptional(),
})

export type DeleteResourceShareResponse = z.infer<typeof DeleteResourceShareResponseSchema>

export const DisassociateResourceShareResponseSchema = z.object({
  resourceShareAssociations: z
    .intersection(
      ResourceShareAssociationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects with information about the updated associations for this resource share.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
    )
    .exactOptional(),
})

export type DisassociateResourceShareResponse = z.infer<
  typeof DisassociateResourceShareResponseSchema
>

export const DisassociateResourceSharePermissionResponseSchema = z.object({
  returnValue: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
    )
    .exactOptional(),
})

export type DisassociateResourceSharePermissionResponse = z.infer<
  typeof DisassociateResourceSharePermissionResponseSchema
>

export const EnableSharingWithAwsOrganizationResponseSchema = z.object({
  returnValue: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
        }),
    )
    .exactOptional(),
})

export type EnableSharingWithAwsOrganizationResponse = z.infer<
  typeof EnableSharingWithAwsOrganizationResponseSchema
>

export const GetPermissionResponseSchema = z.object({
  permission: z
    .intersection(
      ResourceSharePermissionDetailSchema,
      z.any().meta({ description: 'An object with details about the permission.' }),
    )
    .exactOptional(),
})

export type GetPermissionResponse = z.infer<typeof GetPermissionResponseSchema>

export const PolicySchema = z.string()

export type Policy = z.infer<typeof PolicySchema>

export const PolicyListSchema = z.array(PolicySchema)

export type PolicyList = z.infer<typeof PolicyListSchema>

export const GetResourcePoliciesResponseSchema = z.object({
  policies: z
    .intersection(
      PolicyListSchema,
      z.any().meta({ description: 'An array of resource policy documents in JSON format.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
    )
    .exactOptional(),
})

export type GetResourcePoliciesResponse = z.infer<typeof GetResourcePoliciesResponseSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const ResourceArnNotFoundExceptionSchema = z.any()

export type ResourceArnNotFoundException = z.infer<typeof ResourceArnNotFoundExceptionSchema>

export const GetResourceShareAssociationsResponseSchema = z.object({
  resourceShareAssociations: z
    .intersection(
      ResourceShareAssociationListSchema,
      z
        .any()
        .meta({
          description: 'An array of objects that contain the details about the associations.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
    )
    .exactOptional(),
})

export type GetResourceShareAssociationsResponse = z.infer<
  typeof GetResourceShareAssociationsResponseSchema
>

export const ResourceShareInvitationListSchema = z.array(ResourceShareInvitationSchema)

export type ResourceShareInvitationList = z.infer<typeof ResourceShareInvitationListSchema>

export const GetResourceShareInvitationsResponseSchema = z.object({
  resourceShareInvitations: z
    .intersection(
      ResourceShareInvitationListSchema,
      z
        .any()
        .meta({
          description: 'An array of objects that contain the details about the invitations.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
    )
    .exactOptional(),
})

export type GetResourceShareInvitationsResponse = z.infer<
  typeof GetResourceShareInvitationsResponseSchema
>

export const InvalidMaxResultsExceptionSchema = z.any()

export type InvalidMaxResultsException = z.infer<typeof InvalidMaxResultsExceptionSchema>

export const ResourceShareListSchema = z.array(ResourceShareSchema)

export type ResourceShareList = z.infer<typeof ResourceShareListSchema>

export const GetResourceSharesResponseSchema = z.object({
  resourceShares: z
    .intersection(
      ResourceShareListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that contain the information about the resource shares.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
    )
    .exactOptional(),
})

export type GetResourceSharesResponse = z.infer<typeof GetResourceSharesResponseSchema>

export const TagValueListSchema = z.array(TagValueSchema)

export type TagValueList = z.infer<typeof TagValueListSchema>

export const TagFilterSchema = z
  .object({
    tagKey: z
      .intersection(
        TagKeySchema,
        z
          .any()
          .meta({
            description: "The tag key. This must have a valid string value and can't be empty.",
          }),
      )
      .exactOptional(),
    tagValues: z
      .intersection(
        TagValueListSchema,
        z
          .any()
          .meta({
            description:
              'A list of zero or more tag values. If no values are provided, then the filter matches any tag with the specified key, regardless of its value.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A tag key and optional list of possible values that you can use to filter results for tagged resources.',
  })

export type TagFilter = z.infer<typeof TagFilterSchema>

export const ResourceStatusSchema = z.enum([
  'AVAILABLE',
  'ZONAL_RESOURCE_INACCESSIBLE',
  'LIMIT_EXCEEDED',
  'UNAVAILABLE',
  'PENDING',
])

export type ResourceStatus = z.infer<typeof ResourceStatusSchema>

export const ResourceRegionScopeSchema = z.enum(['REGIONAL', 'GLOBAL'])

export type ResourceRegionScope = z.infer<typeof ResourceRegionScopeSchema>

export const ResourceSchema = z
  .object({
    arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource.',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The resource type. This takes the form of: <code>service-code</code>:<code>resource-code</code>, and is case-insensitive. For example, an Amazon EC2 Subnet would be represented by the string <code>ec2:subnet</code>.',
          }),
      )
      .exactOptional(),
    resourceShareArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share this resource is associated with.',
          }),
      )
      .exactOptional(),
    resourceGroupArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource group. This value is available only if the resource is part of a resource group.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ResourceStatusSchema,
        z.any().meta({ description: 'The current status of the resource.' }),
      )
      .exactOptional(),
    statusMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A message about the status of the resource.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the resource was associated with the resource share.',
          }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date an time when the association between the resource and the resource share was last updated.',
          }),
      )
      .exactOptional(),
    resourceRegionScope: z
      .intersection(
        ResourceRegionScopeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the scope of visibility of this resource:</p> <ul> <li> <p> <b>REGIONAL</b> – The resource can be accessed only by using requests that target the Amazon Web Services Region in which the resource exists.</p> </li> <li> <p> <b>GLOBAL</b> – The resource can be accessed from any Amazon Web Services Region.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a resource associated with a resource share in RAM.' })

export type Resource = z.infer<typeof ResourceSchema>

export const ResourceListSchema = z.array(ResourceSchema)

export type ResourceList = z.infer<typeof ResourceListSchema>

export const ListPendingInvitationResourcesResponseSchema = z.object({
  resources: z
    .intersection(
      ResourceListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that contain the information about the resources included the specified resource share.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
    )
    .exactOptional(),
})

export type ListPendingInvitationResourcesResponse = z.infer<
  typeof ListPendingInvitationResourcesResponseSchema
>

export const MissingRequiredParameterExceptionSchema = z.any()

export type MissingRequiredParameterException = z.infer<
  typeof MissingRequiredParameterExceptionSchema
>

export const AssociatedPermissionSchema = z
  .object({
    arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the associated managed permission.',
          }),
      )
      .exactOptional(),
    permissionVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version of the permission currently associated with the resource share.',
          }),
      )
      .exactOptional(),
    defaultVersion: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the associated resource share is using the default version of the permission.',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The resource type to which this permission applies.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The current status of the association between the permission and the resource share. The following are the possible values:</p> <ul> <li> <p> <code>ATTACHABLE</code> – This permission or version can be associated with resource shares.</p> </li> <li> <p> <code>UNATTACHABLE</code> – This permission or version can't currently be associated with resource shares.</p> </li> <li> <p> <code>DELETING</code> – This permission or version is in the process of being deleted.</p> </li> <li> <p> <code>DELETED</code> – This permission or version is deleted.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    featureSet: z
      .intersection(
        PermissionFeatureSetSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates what features are available for this resource share. This parameter can have one of the following values:</p> <ul> <li> <p> <b>STANDARD</b> – A resource share that supports all functionality. These resource shares are visible to all principals you share the resource share with. You can modify these resource shares in RAM using the console or APIs. This resource share might have been created by RAM, or it might have been <b>CREATED_FROM_POLICY</b> and then promoted.</p> </li> <li> <p> <b>CREATED_FROM_POLICY</b> – The customer manually shared a resource by attaching a resource-based policy. That policy did not match any existing managed permissions, so RAM created this customer managed permission automatically on the customer's behalf based on the attached policy document. This type of resource share is visible only to the Amazon Web Services account that created it. You can't modify it in RAM unless you promote it. For more information, see <a>PromoteResourceShareCreatedFromPolicy</a>.</p> </li> <li> <p> <b>PROMOTING_TO_STANDARD</b> – This resource share was originally <code>CREATED_FROM_POLICY</code>, but the customer ran the <a>PromoteResourceShareCreatedFromPolicy</a> and that operation is still in progress. This value changes to <code>STANDARD</code> when complete.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the association between the permission and the resource share was last updated.',
          }),
      )
      .exactOptional(),
    resourceShareArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource share associated with this permission.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An object that describes a managed permission associated with a resource share.',
  })

export type AssociatedPermission = z.infer<typeof AssociatedPermissionSchema>

export const AssociatedPermissionListSchema = z.array(AssociatedPermissionSchema)

export type AssociatedPermissionList = z.infer<typeof AssociatedPermissionListSchema>

export const ListPermissionAssociationsResponseSchema = z.object({
  permissions: z
    .intersection(
      AssociatedPermissionListSchema,
      z
        .any()
        .meta({
          description: 'A structure with information about this customer managed permission.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
    )
    .exactOptional(),
})

export type ListPermissionAssociationsResponse = z.infer<
  typeof ListPermissionAssociationsResponseSchema
>

export const ResourceSharePermissionListSchema = z.array(ResourceSharePermissionSummarySchema)

export type ResourceSharePermissionList = z.infer<typeof ResourceSharePermissionListSchema>

export const ListPermissionVersionsResponseSchema = z.object({
  permissions: z
    .intersection(
      ResourceSharePermissionListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that contain details for each of the available versions.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
    )
    .exactOptional(),
})

export type ListPermissionVersionsResponse = z.infer<typeof ListPermissionVersionsResponseSchema>

export const ListPermissionsResponseSchema = z.object({
  permissions: z
    .intersection(
      ResourceSharePermissionListSchema,
      z.any().meta({ description: 'An array of objects with information about the permissions.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
    )
    .exactOptional(),
})

export type ListPermissionsResponse = z.infer<typeof ListPermissionsResponseSchema>

export const PrincipalSchema = z
  .object({
    id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The ID of the principal that can be associated with a resource share.',
          }),
      )
      .exactOptional(),
    resourceShareArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource share the principal is associated with.',
          }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the principal was associated with the resource share.',
          }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the association between the resource share and the principal was last updated.',
          }),
      )
      .exactOptional(),
    external: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates the relationship between the Amazon Web Services account the principal belongs to and the account that owns the resource share:</p> <ul> <li> <p> <code>True</code> – The two accounts belong to same organization.</p> </li> <li> <p> <code>False</code> – The two accounts do not belong to the same organization.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a principal for use with Resource Access Manager.' })

export type Principal = z.infer<typeof PrincipalSchema>

export const PrincipalListSchema = z.array(PrincipalSchema)

export type PrincipalList = z.infer<typeof PrincipalListSchema>

export const ListPrincipalsResponseSchema = z.object({
  principals: z
    .intersection(
      PrincipalListSchema,
      z
        .any()
        .meta({
          description: 'An array of objects that contain the details about the principals.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
    )
    .exactOptional(),
})

export type ListPrincipalsResponse = z.infer<typeof ListPrincipalsResponseSchema>

export const ReplacePermissionAssociationsWorkStatusSchema = z.enum([
  'IN_PROGRESS',
  'COMPLETED',
  'FAILED',
])

export type ReplacePermissionAssociationsWorkStatus = z.infer<
  typeof ReplacePermissionAssociationsWorkStatusSchema
>

export const ReplacePermissionAssociationsWorkSchema = z
  .object({
    id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the background task associated with one <a>ReplacePermissionAssociations</a> request.',
          }),
      )
      .exactOptional(),
    fromPermissionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that this background task is replacing.',
          }),
      )
      .exactOptional(),
    fromPermissionVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version of the managed permission that this background task is replacing.',
          }),
      )
      .exactOptional(),
    toPermissionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the managed permission that this background task is associating with the resource shares in place of the managed permission and version specified in <code>fromPermissionArn</code> and <code>fromPermissionVersion</code>.',
          }),
      )
      .exactOptional(),
    toPermissionVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version of the managed permission that this background task is associating with the resource shares. This is always the version that is currently the default for this managed permission.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ReplacePermissionAssociationsWorkStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the current status of the background tasks for the specified ID. The output is one of the following strings:</p> <ul> <li> <p> <code>IN_PROGRESS</code> </p> </li> <li> <p> <code>COMPLETED</code> </p> </li> <li> <p> <code>FAILED</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    statusMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the reason for a <code>FAILED</code> status. This field is present only when there <code>status</code> is <code>FAILED</code>.',
          }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The date and time when this asynchronous background task was created.',
          }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the status of this background task was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure that represents the background work that RAM performs when you invoke the <a>ReplacePermissionAssociations</a> operation.',
  })

export type ReplacePermissionAssociationsWork = z.infer<
  typeof ReplacePermissionAssociationsWorkSchema
>

export const ReplacePermissionAssociationsWorkListSchema = z.array(
  ReplacePermissionAssociationsWorkSchema,
)

export type ReplacePermissionAssociationsWorkList = z.infer<
  typeof ReplacePermissionAssociationsWorkListSchema
>

export const ListReplacePermissionAssociationsWorkResponseSchema = z.object({
  replacePermissionAssociationsWorks: z
    .intersection(
      ReplacePermissionAssociationsWorkListSchema,
      z
        .any()
        .meta({
          description: 'An array of data structures that provide details of the matching work IDs.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
    )
    .exactOptional(),
})

export type ListReplacePermissionAssociationsWorkResponse = z.infer<
  typeof ListReplacePermissionAssociationsWorkResponseSchema
>

export const ListResourceSharePermissionsResponseSchema = z.object({
  permissions: z
    .intersection(
      ResourceSharePermissionListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the permissions associated with the resource share.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
    )
    .exactOptional(),
})

export type ListResourceSharePermissionsResponse = z.infer<
  typeof ListResourceSharePermissionsResponseSchema
>

export const ServiceNameAndResourceTypeSchema = z
  .object({
    resourceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of the resource. This takes the form of: <code>service-code</code>:<code>resource-code</code>, and is case-insensitive. For example, an Amazon EC2 Subnet would be represented by the string <code>ec2:subnet</code>.',
          }),
      )
      .exactOptional(),
    serviceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon Web Services service to which resources of this type belong.',
          }),
      )
      .exactOptional(),
    resourceRegionScope: z
      .intersection(
        ResourceRegionScopeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the scope of visibility of resources of this type:</p> <ul> <li> <p> <b>REGIONAL</b> – The resource can be accessed only by using requests that target the Amazon Web Services Region in which the resource exists.</p> </li> <li> <p> <b>GLOBAL</b> – The resource can be accessed from any Amazon Web Services Region.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a shareable resource type and the Amazon Web Services service to which resources of that type belong.',
  })

export type ServiceNameAndResourceType = z.infer<typeof ServiceNameAndResourceTypeSchema>

export const ServiceNameAndResourceTypeListSchema = z.array(ServiceNameAndResourceTypeSchema)

export type ServiceNameAndResourceTypeList = z.infer<typeof ServiceNameAndResourceTypeListSchema>

export const ListResourceTypesResponseSchema = z.object({
  resourceTypes: z
    .intersection(
      ServiceNameAndResourceTypeListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that contain information about the resource types that can be shared using RAM.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
    )
    .exactOptional(),
})

export type ListResourceTypesResponse = z.infer<typeof ListResourceTypesResponseSchema>

export const ListResourcesResponseSchema = z.object({
  resources: z
    .intersection(
      ResourceListSchema,
      z
        .any()
        .meta({ description: 'An array of objects that contain information about the resources.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        }),
    )
    .exactOptional(),
})

export type ListResourcesResponse = z.infer<typeof ListResourcesResponseSchema>

export const InvalidResourceTypeExceptionSchema = z.any()

export type InvalidResourceTypeException = z.infer<typeof InvalidResourceTypeExceptionSchema>

export const PromotePermissionCreatedFromPolicyResponseSchema = z.object({
  permission: ResourceSharePermissionSummarySchema.exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
    )
    .exactOptional(),
})

export type PromotePermissionCreatedFromPolicyResponse = z.infer<
  typeof PromotePermissionCreatedFromPolicyResponseSchema
>

export const PromoteResourceShareCreatedFromPolicyResponseSchema = z.object({
  returnValue: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
        }),
    )
    .exactOptional(),
})

export type PromoteResourceShareCreatedFromPolicyResponse = z.infer<
  typeof PromoteResourceShareCreatedFromPolicyResponseSchema
>

export const UnmatchedPolicyPermissionExceptionSchema = z.any()

export type UnmatchedPolicyPermissionException = z.infer<
  typeof UnmatchedPolicyPermissionExceptionSchema
>

export const RejectResourceShareInvitationResponseSchema = z.object({
  resourceShareInvitation: z
    .intersection(
      ResourceShareInvitationSchema,
      z
        .any()
        .meta({
          description: 'An object that contains the details about the rejected invitation.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
    )
    .exactOptional(),
})

export type RejectResourceShareInvitationResponse = z.infer<
  typeof RejectResourceShareInvitationResponseSchema
>

export const ReplacePermissionAssociationsResponseSchema = z.object({
  replacePermissionAssociationsWork: z
    .intersection(
      ReplacePermissionAssociationsWorkSchema,
      z
        .any()
        .meta({
          description:
            'Specifies a data structure that you can use to track the asynchronous tasks that RAM performs to complete this operation. You can use the <a>ListReplacePermissionAssociationsWork</a> operation and pass the <code>id</code> value returned in this structure.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
    )
    .exactOptional(),
})

export type ReplacePermissionAssociationsResponse = z.infer<
  typeof ReplacePermissionAssociationsResponseSchema
>

export const SetDefaultPermissionVersionResponseSchema = z.object({
  returnValue: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'A boolean value that indicates whether the operation was successful.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
    )
    .exactOptional(),
})

export type SetDefaultPermissionVersionResponse = z.infer<
  typeof SetDefaultPermissionVersionResponseSchema
>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagLimitExceededExceptionSchema = z.any()

export type TagLimitExceededException = z.infer<typeof TagLimitExceededExceptionSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const UpdateResourceShareResponseSchema = z.object({
  resourceShare: z
    .intersection(
      ResourceShareSchema,
      z.any().meta({ description: 'Information about the resource share.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        }),
    )
    .exactOptional(),
})

export type UpdateResourceShareResponse = z.infer<typeof UpdateResourceShareResponseSchema>

export const AcceptResourceShareInvitationRequestSchema = z.object({
  resourceShareInvitationArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to accept.',
      }),
  ),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
    )
    .exactOptional(),
})

export type AcceptResourceShareInvitationRequest = z.infer<
  typeof AcceptResourceShareInvitationRequestSchema
>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const AssociateResourceSharePermissionRequestSchema = z.object({
  resourceShareArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share to which you want to add or replace permissions.',
      }),
  ),
  permissionArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission to associate with the resource share. To find the ARN for a permission, use either the <a>ListPermissions</a> operation or go to the <a href="https://console.aws.amazon.com/ram/home#Permissions:">Permissions library</a> page in the RAM console and then choose the name of the permission. The ARN is displayed on the detail page.',
      }),
  ),
  replace: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies whether the specified permission should replace the existing permission associated with the resource share. Use <code>true</code> to replace the current permissions. Use <code>false</code> to add the permission to a resource share that currently doesn't have a permission. The default value is <code>false</code>.</p> <note> <p>A resource share can have only one permission per resource type. If a resource share already has a permission for the specified resource type and you don't set <code>replace</code> to <code>true</code> then the operation returns an error. This helps prevent accidental overwriting of a permission.</p> </note>",
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
    )
    .exactOptional(),
  permissionVersion: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies the version of the RAM permission to associate with the resource share. You can specify <i>only</i> the version that is currently set as the default version for the permission. If you also set the <code>replace</code> pararameter to <code>true</code>, then this operation updates an outdated version of the permission to the current default version.</p> <note> <p>You don't need to specify this parameter because the default behavior is to use the version that is currently set as the default version for the permission. This parameter is supported for backwards compatibility.</p> </note>",
        }),
    )
    .exactOptional(),
})

export type AssociateResourceSharePermissionRequest = z.infer<
  typeof AssociateResourceSharePermissionRequestSchema
>

export const ResourceArnListSchema = z.array(StringSchema)

export type ResourceArnList = z.infer<typeof ResourceArnListSchema>

export const PrincipalArnOrIdListSchema = z.array(StringSchema)

export type PrincipalArnOrIdList = z.infer<typeof PrincipalArnOrIdListSchema>

export const AssociateResourceShareRequestSchema = z.object({
  resourceShareArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add principals or resources to.',
      }),
  ),
  resourceArns: z
    .intersection(
      ResourceArnListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources that you want to share. This can be <code>null</code> if you want to add only principals.',
        }),
    )
    .exactOptional(),
  principals: z
    .intersection(
      PrincipalArnOrIdListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a list of principals to whom you want to the resource share. This can be <code>null</code> if you want to add only resources.</p> <p>What the principals can do with the resources in the share is determined by the RAM permissions that you associate with the resource share. See <a>AssociateResourceSharePermission</a>.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
    )
    .exactOptional(),
})

export type AssociateResourceShareRequest = z.infer<typeof AssociateResourceShareRequestSchema>

export const PermissionNameSchema = z
  .string()
  .regex(/[\w.-]*/)
  .min(1)
  .max(36)

export type PermissionName = z.infer<typeof PermissionNameSchema>

export const CreatePermissionRequestSchema = z.object({
  name: z.intersection(
    PermissionNameSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the name of the customer managed permission. The name must be unique within the Amazon Web Services Region.',
      }),
  ),
  resourceType: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the name of the resource type that this customer managed permission applies to.</p> <p>The format is <code> <i>&lt;service-code&gt;</i>:<i>&lt;resource-type&gt;</i> </code> and is not case sensitive. For example, to specify an Amazon EC2 Subnet, you can use the string <code>ec2:subnet</code>. To see the list of valid values for this parameter, query the <a>ListResourceTypes</a> operation.</p>',
      }),
  ),
  policyTemplate: z.intersection(
    PolicySchema,
    z
      .any()
      .meta({
        description:
          '<p>A string in JSON format string that contains the following elements of a resource-based policy:</p> <ul> <li> <p> <b>Effect</b>: must be set to <code>ALLOW</code>.</p> </li> <li> <p> <b>Action</b>: specifies the actions that are allowed by this customer managed permission. The list must contain only actions that are supported by the specified resource type. For a list of all actions supported by each resource type, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> <li> <p> <b>Condition</b>: (optional) specifies conditional parameters that must evaluate to true when a user attempts an action for that action to be allowed. For more information about the Condition element, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM policies: Condition element</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> </ul> <p>This template can\'t include either the <code>Resource</code> or <code>Principal</code> elements. Those are both filled in by RAM when it instantiates the resource-based policy on each resource shared using this managed permission. The <code>Resource</code> comes from the ARN of the specific resource that you are sharing. The <code>Principal</code> comes from the list of identities added to the resource share.</p>',
      }),
  ),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies a list of one or more tag key and value pairs to attach to the permission.',
        }),
    )
    .exactOptional(),
})

export type CreatePermissionRequest = z.infer<typeof CreatePermissionRequestSchema>

export const CreatePermissionVersionRequestSchema = z.object({
  permissionArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the customer managed permission you\'re creating a new version for.',
      }),
  ),
  policyTemplate: z.intersection(
    PolicySchema,
    z
      .any()
      .meta({
        description:
          '<p>A string in JSON format string that contains the following elements of a resource-based policy:</p> <ul> <li> <p> <b>Effect</b>: must be set to <code>ALLOW</code>.</p> </li> <li> <p> <b>Action</b>: specifies the actions that are allowed by this customer managed permission. The list must contain only actions that are supported by the specified resource type. For a list of all actions supported by each resource type, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> <li> <p> <b>Condition</b>: (optional) specifies conditional parameters that must evaluate to true when a user attempts an action for that action to be allowed. For more information about the Condition element, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM policies: Condition element</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> </ul> <p>This template can\'t include either the <code>Resource</code> or <code>Principal</code> elements. Those are both filled in by RAM when it instantiates the resource-based policy on each resource shared using this managed permission. The <code>Resource</code> comes from the ARN of the specific resource that you are sharing. The <code>Principal</code> comes from the list of identities added to the resource share.</p>',
      }),
  ),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
    )
    .exactOptional(),
})

export type CreatePermissionVersionRequest = z.infer<typeof CreatePermissionVersionRequestSchema>

export const PermissionArnListSchema = z.array(StringSchema)

export type PermissionArnList = z.infer<typeof PermissionArnListSchema>

export const CreateResourceShareRequestSchema = z.object({
  name: z.intersection(
    StringSchema,
    z.any().meta({ description: 'Specifies the name of the resource share.' }),
  ),
  resourceArns: z
    .intersection(
      ResourceArnListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies a list of one or more ARNs of the resources to associate with the resource share.',
        }),
    )
    .exactOptional(),
  principals: z
    .intersection(
      PrincipalArnOrIdListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a list of one or more principals to associate with the resource share.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "Specifies one or more tags to attach to the resource share itself. It doesn't attach the tags to the resources associated with the resource share.",
        }),
    )
    .exactOptional(),
  allowExternalPrincipals: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether principals outside your organization in Organizations can be associated with a resource share. A value of <code>true</code> lets you share with individual Amazon Web Services accounts that are <i>not</i> in your organization. A value of <code>false</code> only has meaning if your account is a member of an Amazon Web Services Organization. The default value is <code>true</code>.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
    )
    .exactOptional(),
  permissionArns: z
    .intersection(
      PermissionArnListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the RAM permission to associate with the resource share. If you do not specify an ARN for the permission, RAM automatically attaches the default version of the permission for each resource type. You can associate only one permission with each resource type included in the resource share.',
        }),
    )
    .exactOptional(),
})

export type CreateResourceShareRequest = z.infer<typeof CreateResourceShareRequestSchema>

export const DeletePermissionRequestSchema = z.object({})

export type DeletePermissionRequest = z.infer<typeof DeletePermissionRequestSchema>

export const DeletePermissionVersionRequestSchema = z.object({})

export type DeletePermissionVersionRequest = z.infer<typeof DeletePermissionVersionRequestSchema>

export const DeleteResourceShareRequestSchema = z.object({})

export type DeleteResourceShareRequest = z.infer<typeof DeleteResourceShareRequestSchema>

export const DisassociateResourceSharePermissionRequestSchema = z.object({
  resourceShareArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove the managed permission from.',
      }),
  ),
  permissionArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission to disassociate from the resource share. Changes to permissions take effect immediately.',
      }),
  ),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
    )
    .exactOptional(),
})

export type DisassociateResourceSharePermissionRequest = z.infer<
  typeof DisassociateResourceSharePermissionRequestSchema
>

export const DisassociateResourceShareRequestSchema = z.object({
  resourceShareArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove resources or principals from.',
      }),
  ),
  resourceArns: z
    .intersection(
      ResourceArnListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> for one or more resources that you want to remove from the resource share. After the operation runs, these resources are no longer shared with principals associated with the resource share.',
        }),
    )
    .exactOptional(),
  principals: z
    .intersection(
      PrincipalArnOrIdListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a list of one or more principals that no longer are to have access to the resources in this resource share.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
    )
    .exactOptional(),
})

export type DisassociateResourceShareRequest = z.infer<
  typeof DisassociateResourceShareRequestSchema
>

export const EnableSharingWithAwsOrganizationRequestSchema = z.object({})

export type EnableSharingWithAwsOrganizationRequest = z.infer<
  typeof EnableSharingWithAwsOrganizationRequestSchema
>

export const GetPermissionRequestSchema = z.object({
  permissionArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the permission whose contents you want to retrieve. To find the ARN for a permission, use either the <a>ListPermissions</a> operation or go to the <a href="https://console.aws.amazon.com/ram/home#Permissions:">Permissions library</a> page in the RAM console and then choose the name of the permission. The ARN is displayed on the detail page.',
      }),
  ),
  permissionVersion: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies the version number of the RAM permission to retrieve. If you don't specify this parameter, the operation retrieves the default version.</p> <p>To see the list of available versions, use <a>ListPermissionVersions</a>.</p>",
        }),
    )
    .exactOptional(),
})

export type GetPermissionRequest = z.infer<typeof GetPermissionRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(500)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const GetResourcePoliciesRequestSchema = z.object({
  resourceArns: z.intersection(
    ResourceArnListSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources whose policies you want to retrieve.',
      }),
  ),
  principal: z
    .intersection(StringSchema, z.any().meta({ description: 'Specifies the principal.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type GetResourcePoliciesRequest = z.infer<typeof GetResourcePoliciesRequestSchema>

export const ResourceShareArnListSchema = z.array(StringSchema)

export type ResourceShareArnList = z.infer<typeof ResourceShareArnListSchema>

export const GetResourceShareAssociationsRequestSchema = z.object({
  associationType: z.intersection(
    ResourceShareAssociationTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies whether you want to retrieve the associations that involve a specified resource or principal.</p> <ul> <li> <p> <code>PRINCIPAL</code> – list the principals whose associations you want to see.</p> </li> <li> <p> <code>RESOURCE</code> – list the resources whose associations you want to see.</p> </li> </ul>',
      }),
  ),
  resourceShareArns: z
    .intersection(
      ResourceShareArnListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share whose associations you want to retrieve.',
        }),
    )
    .exactOptional(),
  resourceArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource whose resource shares you want to retrieve.</p> <p>You cannot specify this parameter if the association type is <code>PRINCIPAL</code>.</p>',
        }),
    )
    .exactOptional(),
  principal: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the ID of the principal whose resource shares you want to retrieve. This can be an Amazon Web Services account ID, an organization ID, an organizational unit ID, or the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an individual IAM user or role.</p> <p>You cannot specify this parameter if the association type is <code>RESOURCE</code>.</p>',
        }),
    )
    .exactOptional(),
  associationStatus: z
    .intersection(
      ResourceShareAssociationStatusSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that you want to retrieve only associations that have this status.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type GetResourceShareAssociationsRequest = z.infer<
  typeof GetResourceShareAssociationsRequestSchema
>

export const ResourceShareInvitationArnListSchema = z.array(StringSchema)

export type ResourceShareInvitationArnList = z.infer<typeof ResourceShareInvitationArnListSchema>

export const GetResourceShareInvitationsRequestSchema = z.object({
  resourceShareInvitationArns: z
    .intersection(
      ResourceShareInvitationArnListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share invitations you want information about.',
        }),
    )
    .exactOptional(),
  resourceShareArns: z
    .intersection(
      ResourceShareArnListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that you want details about invitations only for the resource shares described by this list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type GetResourceShareInvitationsRequest = z.infer<
  typeof GetResourceShareInvitationsRequestSchema
>

export const ResourceOwnerSchema = z.enum(['SELF', 'OTHER-ACCOUNTS'])

export type ResourceOwner = z.infer<typeof ResourceOwnerSchema>

export const TagFiltersSchema = z.array(TagFilterSchema)

export type TagFilters = z.infer<typeof TagFiltersSchema>

export const GetResourceSharesRequestSchema = z.object({
  resourceShareArns: z
    .intersection(
      ResourceShareArnListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of individual resource shares that you want information about.',
        }),
    )
    .exactOptional(),
  resourceShareStatus: z
    .intersection(
      ResourceShareStatusSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that you want to retrieve details of only those resource shares that have this status.',
        }),
    )
    .exactOptional(),
  resourceOwner: z.intersection(
    ResourceOwnerSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies that you want to retrieve details of only those resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resource shares that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resource shares that other accounts share with your account</p> </li> </ul>',
      }),
  ),
  name: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the name of an individual resource share that you want to retrieve details about.',
        }),
    )
    .exactOptional(),
  tagFilters: z
    .intersection(
      TagFiltersSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that you want to retrieve details of only those resource shares that match the specified tag keys and values.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
  permissionArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that you want to retrieve details of only those resource shares that use the managed permission with this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
        }),
    )
    .exactOptional(),
  permissionVersion: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that you want to retrieve details for only those resource shares that use the specified version of the managed permission.',
        }),
    )
    .exactOptional(),
})

export type GetResourceSharesRequest = z.infer<typeof GetResourceSharesRequestSchema>

export const ResourceRegionScopeFilterSchema = z.enum(['ALL', 'REGIONAL', 'GLOBAL'])

export type ResourceRegionScopeFilter = z.infer<typeof ResourceRegionScopeFilterSchema>

export const ListPendingInvitationResourcesRequestSchema = z.object({
  resourceShareInvitationArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation. You can use <a>GetResourceShareInvitations</a> to find the ARN of the invitation.',
      }),
  ),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
  resourceRegionScope: z
    .intersection(
      ResourceRegionScopeFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type ListPendingInvitationResourcesRequest = z.infer<
  typeof ListPendingInvitationResourcesRequestSchema
>

export const ListPermissionAssociationsRequestSchema = z.object({
  permissionArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission.',
        }),
    )
    .exactOptional(),
  permissionVersion: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            "Specifies that you want to list only those associations with resource shares that use this version of the managed permission. If you don't provide a value for this parameter, then the operation returns information about associations with resource shares that use any version of the managed permission.",
        }),
    )
    .exactOptional(),
  associationStatus: z
    .intersection(
      ResourceShareAssociationStatusSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that you want to list only those associations with resource shares that match this status.',
        }),
    )
    .exactOptional(),
  resourceType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that you want to list only those associations with resource shares that include at least one resource of this resource type.',
        }),
    )
    .exactOptional(),
  featureSet: z
    .intersection(
      PermissionFeatureSetSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that you want to list only those associations with resource shares that have a <code>featureSet</code> with this value.',
        }),
    )
    .exactOptional(),
  defaultVersion: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>When <code>true</code>, specifies that you want to list only those associations with resource shares that use the default version of the specified managed permission.</p> <p>When <code>false</code> (the default value), lists associations with resource shares that use any version of the specified managed permission.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListPermissionAssociationsRequest = z.infer<
  typeof ListPermissionAssociationsRequestSchema
>

export const ListPermissionVersionsRequestSchema = z.object({
  permissionArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission whose versions you want to list. You can use the <code>permissionVersion</code> parameter on the <a>AssociateResourceSharePermission</a> operation to specify a non-default version to attach.',
      }),
  ),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListPermissionVersionsRequest = z.infer<typeof ListPermissionVersionsRequestSchema>

export const PermissionTypeFilterSchema = z.enum(['ALL', 'AWS_MANAGED', 'CUSTOMER_MANAGED'])

export type PermissionTypeFilter = z.infer<typeof PermissionTypeFilterSchema>

export const ListPermissionsRequestSchema = z.object({
  resourceType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies that you want to list only those permissions that apply to the specified resource type. This parameter is not case sensitive.</p> <p>For example, to list only permissions that apply to Amazon EC2 subnets, specify <code>ec2:subnet</code>. You can use the <a>ListResourceTypes</a> operation to get the specific string required.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
  permissionType: z
    .intersection(
      PermissionTypeFilterSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies that you want to list only permissions of this type:</p> <ul> <li> <p> <code>AWS</code> – returns only Amazon Web Services managed permissions.</p> </li> <li> <p> <code>LOCAL</code> – returns only customer managed permissions</p> </li> <li> <p> <code>ALL</code> – returns both Amazon Web Services managed permissions and customer managed permissions.</p> </li> </ul> <p>If you don't specify this parameter, the default is <code>All</code>.</p>",
        }),
    )
    .exactOptional(),
})

export type ListPermissionsRequest = z.infer<typeof ListPermissionsRequestSchema>

export const ListPrincipalsRequestSchema = z.object({
  resourceOwner: z.intersection(
    ResourceOwnerSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies that you want to list information for only resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – principals that your account is sharing resources with</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – principals that are sharing resources with your account</p> </li> </ul>',
      }),
  ),
  resourceArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that you want to list principal information for the resource share with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
        }),
    )
    .exactOptional(),
  principals: z
    .intersection(
      PrincipalArnOrIdListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies that you want to list information for only the listed principals.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        }),
    )
    .exactOptional(),
  resourceType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies that you want to list information for only principals associated with resource shares that include the specified resource type.</p> <p>For a list of valid values, query the <a>ListResourceTypes</a> operation.</p>',
        }),
    )
    .exactOptional(),
  resourceShareArns: z
    .intersection(
      ResourceShareArnListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that you want to list information for only principals associated with the resource shares specified by a list the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListPrincipalsRequest = z.infer<typeof ListPrincipalsRequestSchema>

export const ReplacePermissionAssociationsWorkIdListSchema = z.array(StringSchema)

export type ReplacePermissionAssociationsWorkIdList = z.infer<
  typeof ReplacePermissionAssociationsWorkIdListSchema
>

export const ListReplacePermissionAssociationsWorkRequestSchema = z.object({
  workIds: z
    .intersection(
      ReplacePermissionAssociationsWorkIdListSchema,
      z
        .any()
        .meta({
          description:
            'A list of IDs. These values come from the <code>id</code>field of the <code>replacePermissionAssociationsWork</code>structure returned by the <a>ReplacePermissionAssociations</a> operation. ',
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      ReplacePermissionAssociationsWorkStatusSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that you want to see only the details about requests with a status that matches this value.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListReplacePermissionAssociationsWorkRequest = z.infer<
  typeof ListReplacePermissionAssociationsWorkRequestSchema
>

export const ListResourceSharePermissionsRequestSchema = z.object({
  resourceShareArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share for which you want to retrieve the associated permissions.',
      }),
  ),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListResourceSharePermissionsRequest = z.infer<
  typeof ListResourceSharePermissionsRequestSchema
>

export const ListResourceTypesRequestSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
  resourceRegionScope: z
    .intersection(
      ResourceRegionScopeFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type ListResourceTypesRequest = z.infer<typeof ListResourceTypesRequestSchema>

export const ListResourcesRequestSchema = z.object({
  resourceOwner: z.intersection(
    ResourceOwnerSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies that you want to list only the resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resources that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resources that other accounts share with your account</p> </li> </ul>',
      }),
  ),
  principal: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that you want to list only the resource shares that are associated with the specified principal.',
        }),
    )
    .exactOptional(),
  resourceType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies that you want to list only the resource shares that include resources of the specified resource type.</p> <p>For valid values, query the <a>ListResourceTypes</a> operation.</p>',
        }),
    )
    .exactOptional(),
  resourceArns: z
    .intersection(
      ResourceArnListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that you want to list only the resource shares that include resources with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
        }),
    )
    .exactOptional(),
  resourceShareArns: z
    .intersection(
      ResourceShareArnListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that you want to list only resources in the resource shares identified by the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
  resourceRegionScope: z
    .intersection(
      ResourceRegionScopeFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type ListResourcesRequest = z.infer<typeof ListResourcesRequestSchema>

export const PromotePermissionCreatedFromPolicyRequestSchema = z.object({
  permissionArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the <code>CREATED_FROM_POLICY</code> permission that you want to promote. You can get this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> by calling the <a>ListResourceSharePermissions</a> operation.',
      }),
  ),
  name: z.intersection(
    StringSchema,
    z.any().meta({ description: 'Specifies a name for the promoted customer managed permission.' }),
  ),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
    )
    .exactOptional(),
})

export type PromotePermissionCreatedFromPolicyRequest = z.infer<
  typeof PromotePermissionCreatedFromPolicyRequestSchema
>

export const PromoteResourceShareCreatedFromPolicyRequestSchema = z.object({})

export type PromoteResourceShareCreatedFromPolicyRequest = z.infer<
  typeof PromoteResourceShareCreatedFromPolicyRequestSchema
>

export const RejectResourceShareInvitationRequestSchema = z.object({
  resourceShareInvitationArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to reject.',
      }),
  ),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
    )
    .exactOptional(),
})

export type RejectResourceShareInvitationRequest = z.infer<
  typeof RejectResourceShareInvitationRequestSchema
>

export const ReplacePermissionAssociationsRequestSchema = z.object({
  fromPermissionArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to replace.',
      }),
  ),
  fromPermissionVersion: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'Specifies that you want to updated the permissions for only those resource shares that use the specified version of the managed permission.',
        }),
    )
    .exactOptional(),
  toPermissionArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the ARN of the managed permission that you want to associate with resource shares in place of the one specified by <code>fromPerssionArn</code> and <code>fromPermissionVersion</code>.</p> <p>The operation always associates the version that is currently the default for the specified managed permission.</p>',
      }),
  ),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
    )
    .exactOptional(),
})

export type ReplacePermissionAssociationsRequest = z.infer<
  typeof ReplacePermissionAssociationsRequestSchema
>

export const SetDefaultPermissionVersionRequestSchema = z.object({
  permissionArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the customer managed permission whose default version you want to change.',
      }),
  ),
  permissionVersion: z.intersection(
    IntegerSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the version number that you want to designate as the default for customer managed permission. To see a list of all available version numbers, use <a>ListPermissionVersions</a>.',
      }),
  ),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
    )
    .exactOptional(),
})

export type SetDefaultPermissionVersionRequest = z.infer<
  typeof SetDefaultPermissionVersionRequestSchema
>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  resourceShareArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add tags to. You must specify <i>either</i> <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
        }),
    )
    .exactOptional(),
  tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'A list of one or more tag key and value pairs. The tag key must be present and not be an empty string. The tag value must be present but can be an empty string.',
      }),
  ),
  resourceArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to add tags to. You must specify <i>either</i> <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
        }),
    )
    .exactOptional(),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({
  resourceShareArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove tags from. The tags are removed from the resource share, not the resources in the resource share. You must specify either <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
        }),
    )
    .exactOptional(),
  tagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({ description: 'Specifies a list of one or more tag keys that you want to remove.' }),
  ),
  resourceArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to remove tags from. You must specify either <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
        }),
    )
    .exactOptional(),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateResourceShareRequestSchema = z.object({
  resourceShareArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to modify.',
      }),
  ),
  name: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'If specified, the new name that you want to attach to the resource share.',
        }),
    )
    .exactOptional(),
  allowExternalPrincipals: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether principals outside your organization in Organizations can be associated with a resource share.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateResourceShareRequest = z.infer<typeof UpdateResourceShareRequestSchema>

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

export const postAcceptresourceshareinvitationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceShareInvitationArn: z
      .string()
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to accept.',
      }),
    clientToken: z
      .string()
      .meta({
        description:
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      })
      .exactOptional(),
  }),
  response: AcceptResourceShareInvitationResponseSchema,
})

export const postAssociateresourceshareHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceShareArn: z
      .string()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add principals or resources to.',
      }),
    resourceArns: z
      .array(StringSchema)
      .meta({
        description:
          'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources that you want to share. This can be <code>null</code> if you want to add only principals.',
      })
      .exactOptional(),
    principals: z
      .array(StringSchema)
      .meta({
        description:
          '<p>Specifies a list of principals to whom you want to the resource share. This can be <code>null</code> if you want to add only resources.</p> <p>What the principals can do with the resources in the share is determined by the RAM permissions that you associate with the resource share. See <a>AssociateResourceSharePermission</a>.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .meta({
        description:
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      })
      .exactOptional(),
  }),
  response: AssociateResourceShareResponseSchema,
})

export const postAssociateresourcesharepermissionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceShareArn: z
      .string()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share to which you want to add or replace permissions.',
      }),
    permissionArn: z
      .string()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission to associate with the resource share. To find the ARN for a permission, use either the <a>ListPermissions</a> operation or go to the <a href="https://console.aws.amazon.com/ram/home#Permissions:">Permissions library</a> page in the RAM console and then choose the name of the permission. The ARN is displayed on the detail page.',
      }),
    replace: z
      .boolean()
      .meta({
        description:
          "<p>Specifies whether the specified permission should replace the existing permission associated with the resource share. Use <code>true</code> to replace the current permissions. Use <code>false</code> to add the permission to a resource share that currently doesn't have a permission. The default value is <code>false</code>.</p> <note> <p>A resource share can have only one permission per resource type. If a resource share already has a permission for the specified resource type and you don't set <code>replace</code> to <code>true</code> then the operation returns an error. This helps prevent accidental overwriting of a permission.</p> </note>",
      })
      .exactOptional(),
    clientToken: z
      .string()
      .meta({
        description:
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      })
      .exactOptional(),
    permissionVersion: z
      .int()
      .meta({
        description:
          "<p>Specifies the version of the RAM permission to associate with the resource share. You can specify <i>only</i> the version that is currently set as the default version for the permission. If you also set the <code>replace</code> pararameter to <code>true</code>, then this operation updates an outdated version of the permission to the current default version.</p> <note> <p>You don't need to specify this parameter because the default behavior is to use the version that is currently set as the default version for the permission. This parameter is supported for backwards compatibility.</p> </note>",
      })
      .exactOptional(),
  }),
  response: AssociateResourceSharePermissionResponseSchema,
})

export const postCreatepermissionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/[\w.-]*/)
      .min(1)
      .max(36)
      .meta({
        description:
          'Specifies the name of the customer managed permission. The name must be unique within the Amazon Web Services Region.',
      }),
    resourceType: z
      .string()
      .meta({
        description:
          '<p>Specifies the name of the resource type that this customer managed permission applies to.</p> <p>The format is <code> <i>&lt;service-code&gt;</i>:<i>&lt;resource-type&gt;</i> </code> and is not case sensitive. For example, to specify an Amazon EC2 Subnet, you can use the string <code>ec2:subnet</code>. To see the list of valid values for this parameter, query the <a>ListResourceTypes</a> operation.</p>',
      }),
    policyTemplate: z
      .string()
      .meta({
        description:
          '<p>A string in JSON format string that contains the following elements of a resource-based policy:</p> <ul> <li> <p> <b>Effect</b>: must be set to <code>ALLOW</code>.</p> </li> <li> <p> <b>Action</b>: specifies the actions that are allowed by this customer managed permission. The list must contain only actions that are supported by the specified resource type. For a list of all actions supported by each resource type, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> <li> <p> <b>Condition</b>: (optional) specifies conditional parameters that must evaluate to true when a user attempts an action for that action to be allowed. For more information about the Condition element, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM policies: Condition element</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> </ul> <p>This template can\'t include either the <code>Resource</code> or <code>Principal</code> elements. Those are both filled in by RAM when it instantiates the resource-based policy on each resource shared using this managed permission. The <code>Resource</code> comes from the ARN of the specific resource that you are sharing. The <code>Principal</code> comes from the list of identities added to the resource share.</p>',
      }),
    clientToken: z
      .string()
      .meta({
        description:
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({
        description:
          'Specifies a list of one or more tag key and value pairs to attach to the permission.',
      })
      .exactOptional(),
  }),
  response: CreatePermissionResponseSchema,
})

export const postCreatepermissionversionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    permissionArn: z
      .string()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the customer managed permission you\'re creating a new version for.',
      }),
    policyTemplate: z
      .string()
      .meta({
        description:
          '<p>A string in JSON format string that contains the following elements of a resource-based policy:</p> <ul> <li> <p> <b>Effect</b>: must be set to <code>ALLOW</code>.</p> </li> <li> <p> <b>Action</b>: specifies the actions that are allowed by this customer managed permission. The list must contain only actions that are supported by the specified resource type. For a list of all actions supported by each resource type, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> <li> <p> <b>Condition</b>: (optional) specifies conditional parameters that must evaluate to true when a user attempts an action for that action to be allowed. For more information about the Condition element, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM policies: Condition element</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> </ul> <p>This template can\'t include either the <code>Resource</code> or <code>Principal</code> elements. Those are both filled in by RAM when it instantiates the resource-based policy on each resource shared using this managed permission. The <code>Resource</code> comes from the ARN of the specific resource that you are sharing. The <code>Principal</code> comes from the list of identities added to the resource share.</p>',
      }),
    clientToken: z
      .string()
      .meta({
        description:
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      })
      .exactOptional(),
  }),
  response: CreatePermissionVersionResponseSchema,
})

export const postCreateresourceshareHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z.string().meta({ description: 'Specifies the name of the resource share.' }),
    resourceArns: z
      .array(StringSchema)
      .meta({
        description:
          'Specifies a list of one or more ARNs of the resources to associate with the resource share.',
      })
      .exactOptional(),
    principals: z
      .array(StringSchema)
      .meta({
        description:
          '<p>Specifies a list of one or more principals to associate with the resource share.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
      })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({
        description:
          "Specifies one or more tags to attach to the resource share itself. It doesn't attach the tags to the resources associated with the resource share.",
      })
      .exactOptional(),
    allowExternalPrincipals: z
      .boolean()
      .meta({
        description:
          'Specifies whether principals outside your organization in Organizations can be associated with a resource share. A value of <code>true</code> lets you share with individual Amazon Web Services accounts that are <i>not</i> in your organization. A value of <code>false</code> only has meaning if your account is a member of an Amazon Web Services Organization. The default value is <code>true</code>.',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .meta({
        description:
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      })
      .exactOptional(),
    permissionArns: z
      .array(StringSchema)
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the RAM permission to associate with the resource share. If you do not specify an ARN for the permission, RAM automatically attaches the default version of the permission for each resource type. You can associate only one permission with each resource type included in the resource share.',
      })
      .exactOptional(),
  }),
  response: CreateResourceShareResponseSchema,
})

export const deleteDeletepermissionPermissionArnHandler = defineHandler({
  query: z.object({ permissionArn: z.string(), clientToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeletePermissionResponseSchema,
})

export const deleteDeletepermissionversionPermissionArnPermissionVersionHandler = defineHandler({
  query: z.object({
    permissionArn: z.string(),
    permissionVersion: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    clientToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeletePermissionVersionResponseSchema,
})

export const deleteDeleteresourceshareResourceShareArnHandler = defineHandler({
  query: z.object({ resourceShareArn: z.string(), clientToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteResourceShareResponseSchema,
})

export const postDisassociateresourceshareHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceShareArn: z
      .string()
      .meta({
        description:
          'Specifies <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove resources or principals from.',
      }),
    resourceArns: z
      .array(StringSchema)
      .meta({
        description:
          'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> for one or more resources that you want to remove from the resource share. After the operation runs, these resources are no longer shared with principals associated with the resource share.',
      })
      .exactOptional(),
    principals: z
      .array(StringSchema)
      .meta({
        description:
          '<p>Specifies a list of one or more principals that no longer are to have access to the resources in this resource share.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .meta({
        description:
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      })
      .exactOptional(),
  }),
  response: DisassociateResourceShareResponseSchema,
})

export const postDisassociateresourcesharepermissionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceShareArn: z
      .string()
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove the managed permission from.',
      }),
    permissionArn: z
      .string()
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission to disassociate from the resource share. Changes to permissions take effect immediately.',
      }),
    clientToken: z
      .string()
      .meta({
        description:
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      })
      .exactOptional(),
  }),
  response: DisassociateResourceSharePermissionResponseSchema,
})

export const postEnablesharingwithawsorganizationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: EnableSharingWithAwsOrganizationResponseSchema,
})

export const postGetpermissionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    permissionArn: z
      .string()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the permission whose contents you want to retrieve. To find the ARN for a permission, use either the <a>ListPermissions</a> operation or go to the <a href="https://console.aws.amazon.com/ram/home#Permissions:">Permissions library</a> page in the RAM console and then choose the name of the permission. The ARN is displayed on the detail page.',
      }),
    permissionVersion: z
      .int()
      .meta({
        description:
          "<p>Specifies the version number of the RAM permission to retrieve. If you don't specify this parameter, the operation retrieves the default version.</p> <p>To see the list of available versions, use <a>ListPermissionVersions</a>.</p>",
      })
      .exactOptional(),
  }),
  response: GetPermissionResponseSchema,
})

export const postGetresourcepoliciesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceArns: z
      .array(StringSchema)
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources whose policies you want to retrieve.',
      }),
    principal: z.string().meta({ description: 'Specifies the principal.' }).exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(500)
      .meta({
        description:
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      })
      .exactOptional(),
  }),
  response: GetResourcePoliciesResponseSchema,
})

export const postGetresourceshareassociationsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    associationType: z
      .enum(['PRINCIPAL', 'RESOURCE'])
      .meta({
        description:
          '<p>Specifies whether you want to retrieve the associations that involve a specified resource or principal.</p> <ul> <li> <p> <code>PRINCIPAL</code> – list the principals whose associations you want to see.</p> </li> <li> <p> <code>RESOURCE</code> – list the resources whose associations you want to see.</p> </li> </ul>',
      }),
    resourceShareArns: z
      .array(StringSchema)
      .meta({
        description:
          'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share whose associations you want to retrieve.',
      })
      .exactOptional(),
    resourceArn: z
      .string()
      .meta({
        description:
          '<p>Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource whose resource shares you want to retrieve.</p> <p>You cannot specify this parameter if the association type is <code>PRINCIPAL</code>.</p>',
      })
      .exactOptional(),
    principal: z
      .string()
      .meta({
        description:
          '<p>Specifies the ID of the principal whose resource shares you want to retrieve. This can be an Amazon Web Services account ID, an organization ID, an organizational unit ID, or the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an individual IAM user or role.</p> <p>You cannot specify this parameter if the association type is <code>RESOURCE</code>.</p>',
      })
      .exactOptional(),
    associationStatus: z
      .enum(['ASSOCIATING', 'ASSOCIATED', 'FAILED', 'DISASSOCIATING', 'DISASSOCIATED'])
      .meta({
        description: 'Specifies that you want to retrieve only associations that have this status.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(500)
      .meta({
        description:
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      })
      .exactOptional(),
  }),
  response: GetResourceShareAssociationsResponseSchema,
})

export const postGetresourceshareinvitationsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceShareInvitationArns: z
      .array(StringSchema)
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share invitations you want information about.',
      })
      .exactOptional(),
    resourceShareArns: z
      .array(StringSchema)
      .meta({
        description:
          'Specifies that you want details about invitations only for the resource shares described by this list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> ',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(500)
      .meta({
        description:
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      })
      .exactOptional(),
  }),
  response: GetResourceShareInvitationsResponseSchema,
})

export const postGetresourcesharesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceShareArns: z
      .array(StringSchema)
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of individual resource shares that you want information about.',
      })
      .exactOptional(),
    resourceShareStatus: z
      .enum(['PENDING', 'ACTIVE', 'FAILED', 'DELETING', 'DELETED'])
      .meta({
        description:
          'Specifies that you want to retrieve details of only those resource shares that have this status.',
      })
      .exactOptional(),
    resourceOwner: z
      .enum(['SELF', 'OTHER-ACCOUNTS'])
      .meta({
        description:
          '<p>Specifies that you want to retrieve details of only those resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resource shares that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resource shares that other accounts share with your account</p> </li> </ul>',
      }),
    name: z
      .string()
      .meta({
        description:
          'Specifies the name of an individual resource share that you want to retrieve details about.',
      })
      .exactOptional(),
    tagFilters: z
      .array(TagFilterSchema)
      .meta({
        description:
          'Specifies that you want to retrieve details of only those resource shares that match the specified tag keys and values.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(500)
      .meta({
        description:
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      })
      .exactOptional(),
    permissionArn: z
      .string()
      .meta({
        description:
          'Specifies that you want to retrieve details of only those resource shares that use the managed permission with this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
      })
      .exactOptional(),
    permissionVersion: z
      .int()
      .meta({
        description:
          'Specifies that you want to retrieve details for only those resource shares that use the specified version of the managed permission.',
      })
      .exactOptional(),
  }),
  response: GetResourceSharesResponseSchema,
})

export const postListpendinginvitationresourcesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceShareInvitationArn: z
      .string()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation. You can use <a>GetResourceShareInvitations</a> to find the ARN of the invitation.',
      }),
    nextToken: z
      .string()
      .meta({
        description:
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(500)
      .meta({
        description:
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      })
      .exactOptional(),
    resourceRegionScope: z
      .enum(['ALL', 'REGIONAL', 'GLOBAL'])
      .meta({
        description:
          '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
      })
      .exactOptional(),
  }),
  response: ListPendingInvitationResourcesResponseSchema,
})

export const postListpermissionassociationsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    permissionArn: z
      .string()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission.',
      })
      .exactOptional(),
    permissionVersion: z
      .int()
      .meta({
        description:
          "Specifies that you want to list only those associations with resource shares that use this version of the managed permission. If you don't provide a value for this parameter, then the operation returns information about associations with resource shares that use any version of the managed permission.",
      })
      .exactOptional(),
    associationStatus: z
      .enum(['ASSOCIATING', 'ASSOCIATED', 'FAILED', 'DISASSOCIATING', 'DISASSOCIATED'])
      .meta({
        description:
          'Specifies that you want to list only those associations with resource shares that match this status.',
      })
      .exactOptional(),
    resourceType: z
      .string()
      .meta({
        description:
          'Specifies that you want to list only those associations with resource shares that include at least one resource of this resource type.',
      })
      .exactOptional(),
    featureSet: z
      .enum(['CREATED_FROM_POLICY', 'PROMOTING_TO_STANDARD', 'STANDARD'])
      .meta({
        description:
          'Specifies that you want to list only those associations with resource shares that have a <code>featureSet</code> with this value.',
      })
      .exactOptional(),
    defaultVersion: z
      .boolean()
      .meta({
        description:
          '<p>When <code>true</code>, specifies that you want to list only those associations with resource shares that use the default version of the specified managed permission.</p> <p>When <code>false</code> (the default value), lists associations with resource shares that use any version of the specified managed permission.</p>',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(500)
      .meta({
        description:
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      })
      .exactOptional(),
  }),
  response: ListPermissionAssociationsResponseSchema,
})

export const postListpermissionversionsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    permissionArn: z
      .string()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission whose versions you want to list. You can use the <code>permissionVersion</code> parameter on the <a>AssociateResourceSharePermission</a> operation to specify a non-default version to attach.',
      }),
    nextToken: z
      .string()
      .meta({
        description:
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(500)
      .meta({
        description:
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      })
      .exactOptional(),
  }),
  response: ListPermissionVersionsResponseSchema,
})

export const postListpermissionsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceType: z
      .string()
      .meta({
        description:
          '<p>Specifies that you want to list only those permissions that apply to the specified resource type. This parameter is not case sensitive.</p> <p>For example, to list only permissions that apply to Amazon EC2 subnets, specify <code>ec2:subnet</code>. You can use the <a>ListResourceTypes</a> operation to get the specific string required.</p>',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(500)
      .meta({
        description:
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      })
      .exactOptional(),
    permissionType: z
      .enum(['ALL', 'AWS_MANAGED', 'CUSTOMER_MANAGED'])
      .meta({
        description:
          "<p>Specifies that you want to list only permissions of this type:</p> <ul> <li> <p> <code>AWS</code> – returns only Amazon Web Services managed permissions.</p> </li> <li> <p> <code>LOCAL</code> – returns only customer managed permissions</p> </li> <li> <p> <code>ALL</code> – returns both Amazon Web Services managed permissions and customer managed permissions.</p> </li> </ul> <p>If you don't specify this parameter, the default is <code>All</code>.</p>",
      })
      .exactOptional(),
  }),
  response: ListPermissionsResponseSchema,
})

export const postListprincipalsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceOwner: z
      .enum(['SELF', 'OTHER-ACCOUNTS'])
      .meta({
        description:
          '<p>Specifies that you want to list information for only resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – principals that your account is sharing resources with</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – principals that are sharing resources with your account</p> </li> </ul>',
      }),
    resourceArn: z
      .string()
      .meta({
        description:
          'Specifies that you want to list principal information for the resource share with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
      })
      .exactOptional(),
    principals: z
      .array(StringSchema)
      .meta({
        description:
          '<p>Specifies that you want to list information for only the listed principals.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
      })
      .exactOptional(),
    resourceType: z
      .string()
      .meta({
        description:
          '<p>Specifies that you want to list information for only principals associated with resource shares that include the specified resource type.</p> <p>For a list of valid values, query the <a>ListResourceTypes</a> operation.</p>',
      })
      .exactOptional(),
    resourceShareArns: z
      .array(StringSchema)
      .meta({
        description:
          'Specifies that you want to list information for only principals associated with the resource shares specified by a list the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(500)
      .meta({
        description:
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      })
      .exactOptional(),
  }),
  response: ListPrincipalsResponseSchema,
})

export const postListreplacepermissionassociationsworkHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    workIds: z
      .array(StringSchema)
      .meta({
        description:
          'A list of IDs. These values come from the <code>id</code>field of the <code>replacePermissionAssociationsWork</code>structure returned by the <a>ReplacePermissionAssociations</a> operation. ',
      })
      .exactOptional(),
    status: z
      .enum(['IN_PROGRESS', 'COMPLETED', 'FAILED'])
      .meta({
        description:
          'Specifies that you want to see only the details about requests with a status that matches this value.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(500)
      .meta({
        description:
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      })
      .exactOptional(),
  }),
  response: ListReplacePermissionAssociationsWorkResponseSchema,
})

export const postListresourcesharepermissionsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceShareArn: z
      .string()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share for which you want to retrieve the associated permissions.',
      }),
    nextToken: z
      .string()
      .meta({
        description:
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(500)
      .meta({
        description:
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      })
      .exactOptional(),
  }),
  response: ListResourceSharePermissionsResponseSchema,
})

export const postListresourcetypesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    nextToken: z
      .string()
      .meta({
        description:
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(500)
      .meta({
        description:
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      })
      .exactOptional(),
    resourceRegionScope: z
      .enum(['ALL', 'REGIONAL', 'GLOBAL'])
      .meta({
        description:
          '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
      })
      .exactOptional(),
  }),
  response: ListResourceTypesResponseSchema,
})

export const postListresourcesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceOwner: z
      .enum(['SELF', 'OTHER-ACCOUNTS'])
      .meta({
        description:
          '<p>Specifies that you want to list only the resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resources that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resources that other accounts share with your account</p> </li> </ul>',
      }),
    principal: z
      .string()
      .meta({
        description:
          'Specifies that you want to list only the resource shares that are associated with the specified principal.',
      })
      .exactOptional(),
    resourceType: z
      .string()
      .meta({
        description:
          '<p>Specifies that you want to list only the resource shares that include resources of the specified resource type.</p> <p>For valid values, query the <a>ListResourceTypes</a> operation.</p>',
      })
      .exactOptional(),
    resourceArns: z
      .array(StringSchema)
      .meta({
        description:
          'Specifies that you want to list only the resource shares that include resources with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
      })
      .exactOptional(),
    resourceShareArns: z
      .array(StringSchema)
      .meta({
        description:
          'Specifies that you want to list only resources in the resource shares identified by the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(500)
      .meta({
        description:
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      })
      .exactOptional(),
    resourceRegionScope: z
      .enum(['ALL', 'REGIONAL', 'GLOBAL'])
      .meta({
        description:
          '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
      })
      .exactOptional(),
  }),
  response: ListResourcesResponseSchema,
})

export const postPromotepermissioncreatedfrompolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    permissionArn: z
      .string()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the <code>CREATED_FROM_POLICY</code> permission that you want to promote. You can get this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> by calling the <a>ListResourceSharePermissions</a> operation.',
      }),
    name: z
      .string()
      .meta({ description: 'Specifies a name for the promoted customer managed permission.' }),
    clientToken: z
      .string()
      .meta({
        description:
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      })
      .exactOptional(),
  }),
  response: PromotePermissionCreatedFromPolicyResponseSchema,
})

export const postPromoteresourcesharecreatedfrompolicyResourceShareArnHandler = defineHandler({
  query: z.object({ resourceShareArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: PromoteResourceShareCreatedFromPolicyResponseSchema,
})

export const postRejectresourceshareinvitationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceShareInvitationArn: z
      .string()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to reject.',
      }),
    clientToken: z
      .string()
      .meta({
        description:
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      })
      .exactOptional(),
  }),
  response: RejectResourceShareInvitationResponseSchema,
})

export const postReplacepermissionassociationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    fromPermissionArn: z
      .string()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to replace.',
      }),
    fromPermissionVersion: z
      .int()
      .meta({
        description:
          'Specifies that you want to updated the permissions for only those resource shares that use the specified version of the managed permission.',
      })
      .exactOptional(),
    toPermissionArn: z
      .string()
      .meta({
        description:
          '<p>Specifies the ARN of the managed permission that you want to associate with resource shares in place of the one specified by <code>fromPerssionArn</code> and <code>fromPermissionVersion</code>.</p> <p>The operation always associates the version that is currently the default for the specified managed permission.</p>',
      }),
    clientToken: z
      .string()
      .meta({
        description:
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      })
      .exactOptional(),
  }),
  response: ReplacePermissionAssociationsResponseSchema,
})

export const postSetdefaultpermissionversionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    permissionArn: z
      .string()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the customer managed permission whose default version you want to change.',
      }),
    permissionVersion: z
      .int()
      .meta({
        description:
          'Specifies the version number that you want to designate as the default for customer managed permission. To see a list of all available version numbers, use <a>ListPermissionVersions</a>.',
      }),
    clientToken: z
      .string()
      .meta({
        description:
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      })
      .exactOptional(),
  }),
  response: SetDefaultPermissionVersionResponseSchema,
})

export const postTagresourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceShareArn: z
      .string()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add tags to. You must specify <i>either</i> <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
      })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({
        description:
          'A list of one or more tag key and value pairs. The tag key must be present and not be an empty string. The tag value must be present but can be an empty string.',
      }),
    resourceArn: z
      .string()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to add tags to. You must specify <i>either</i> <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
      })
      .exactOptional(),
  }),
  response: TagResourceResponseSchema,
})

export const postUntagresourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceShareArn: z
      .string()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove tags from. The tags are removed from the resource share, not the resources in the resource share. You must specify either <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
      })
      .exactOptional(),
    tagKeys: z
      .array(TagKeySchema)
      .meta({ description: 'Specifies a list of one or more tag keys that you want to remove.' }),
    resourceArn: z
      .string()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to remove tags from. You must specify either <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
      })
      .exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})

export const postUpdateresourceshareHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceShareArn: z
      .string()
      .meta({
        description:
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to modify.',
      }),
    name: z
      .string()
      .meta({
        description: 'If specified, the new name that you want to attach to the resource share.',
      })
      .exactOptional(),
    allowExternalPrincipals: z
      .boolean()
      .meta({
        description:
          'Specifies whether principals outside your organization in Organizations can be associated with a resource share.',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .meta({
        description:
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      })
      .exactOptional(),
  }),
  response: UpdateResourceShareResponseSchema,
})
