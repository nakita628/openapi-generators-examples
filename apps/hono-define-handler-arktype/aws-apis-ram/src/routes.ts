import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateTime = typeof DateTimeSchema.infer

export const ResourceShareInvitationStatusSchema = type(
  "'PENDING' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED'",
)

export type ResourceShareInvitationStatus = typeof ResourceShareInvitationStatusSchema.infer

export const ResourceShareAssociationTypeSchema = type("'PRINCIPAL' | 'RESOURCE'")

export type ResourceShareAssociationType = typeof ResourceShareAssociationTypeSchema.infer

export const ResourceShareAssociationStatusSchema = type(
  "'ASSOCIATING' | 'ASSOCIATED' | 'FAILED' | 'DISASSOCIATING' | 'DISASSOCIATED'",
)

export type ResourceShareAssociationStatus = typeof ResourceShareAssociationStatusSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const ResourceShareAssociationSchema = type({
  'resourceShareArn?': type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share.',
    ),
  ),
  'resourceShareName?': type(StringSchema).and(
    type('unknown').describe('The name of the resource share.'),
  ),
  'associatedEntity?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The associated entity. This can be either of the following:</p> <ul> <li> <p>For a resource association, this is the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource.</p> </li> <li> <p>For principal associations, this is one of the following:</p> <ul> <li> <p>The ID of an Amazon Web Services account</p> </li> <li> <p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations</p> </li> <li> <p>The ARN of an organizational unit (OU) in Organizations</p> </li> <li> <p>The ARN of an IAM role</p> </li> <li> <p>The ARN of an IAM user</p> </li> </ul> </li> </ul>',
    ),
  ),
  'associationType?': type(ResourceShareAssociationTypeSchema).and(
    type('unknown').describe('The type of entity included in this association.'),
  ),
  'status?': type(ResourceShareAssociationStatusSchema).and(
    type('unknown').describe('The current status of the association.'),
  ),
  'statusMessage?': type(StringSchema).and(
    type('unknown').describe('A message about the status of the association.'),
  ),
  'creationTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time when the association was created.'),
  ),
  'lastUpdatedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time when the association was last updated.'),
  ),
  'external?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the principal belongs to the same organization in Organizations as the Amazon Web Services account that owns the resource share.',
    ),
  ),
}).describe(
  'Describes an association between a resource share and either a principal or a resource.',
)

export type ResourceShareAssociation = typeof ResourceShareAssociationSchema.infer

export const ResourceShareAssociationListSchema = type(ResourceShareAssociationSchema).array()

export type ResourceShareAssociationList = typeof ResourceShareAssociationListSchema.infer

export const ResourceShareInvitationSchema = type({
  'resourceShareInvitationArn?': type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation.',
    ),
  ),
  'resourceShareName?': type(StringSchema).and(
    type('unknown').describe('The name of the resource share.'),
  ),
  'resourceShareArn?': type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share',
    ),
  ),
  'senderAccountId?': type(StringSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account that sent the invitation.'),
  ),
  'receiverAccountId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that received the invitation.',
    ),
  ),
  'invitationTimestamp?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time when the invitation was sent.'),
  ),
  'status?': type(ResourceShareInvitationStatusSchema).and(
    type('unknown').describe('The current status of the invitation.'),
  ),
  'resourceShareAssociations?': type(ResourceShareAssociationListSchema).and(
    type('unknown').describe(
      'To view the resources associated with a pending resource share invitation, use <a>ListPendingInvitationResources</a>.This member has been deprecated. Use ListPendingInvitationResources.',
    ),
  ),
  'receiverArn?': type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the IAM user or role that received the invitation.',
    ),
  ),
}).describe('Describes an invitation for an Amazon Web Services account to join a resource share.')

export type ResourceShareInvitation = typeof ResourceShareInvitationSchema.infer

export const AcceptResourceShareInvitationResponseSchema = type({
  'resourceShareInvitation?': type(ResourceShareInvitationSchema).and(
    type('unknown').describe('An object that contains information about the specified invitation.'),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
    ),
  ),
})

export type AcceptResourceShareInvitationResponse =
  typeof AcceptResourceShareInvitationResponseSchema.infer

export const MalformedArnExceptionSchema = type('unknown')

export type MalformedArnException = typeof MalformedArnExceptionSchema.infer

export const OperationNotPermittedExceptionSchema = type('unknown')

export type OperationNotPermittedException = typeof OperationNotPermittedExceptionSchema.infer

export const ResourceShareInvitationArnNotFoundExceptionSchema = type('unknown')

export type ResourceShareInvitationArnNotFoundException =
  typeof ResourceShareInvitationArnNotFoundExceptionSchema.infer

export const ResourceShareInvitationAlreadyAcceptedExceptionSchema = type('unknown')

export type ResourceShareInvitationAlreadyAcceptedException =
  typeof ResourceShareInvitationAlreadyAcceptedExceptionSchema.infer

export const ResourceShareInvitationAlreadyRejectedExceptionSchema = type('unknown')

export type ResourceShareInvitationAlreadyRejectedException =
  typeof ResourceShareInvitationAlreadyRejectedExceptionSchema.infer

export const ResourceShareInvitationExpiredExceptionSchema = type('unknown')

export type ResourceShareInvitationExpiredException =
  typeof ResourceShareInvitationExpiredExceptionSchema.infer

export const ServerInternalExceptionSchema = type('unknown')

export type ServerInternalException = typeof ServerInternalExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const InvalidClientTokenExceptionSchema = type('unknown')

export type InvalidClientTokenException = typeof InvalidClientTokenExceptionSchema.infer

export const IdempotentParameterMismatchExceptionSchema = type('unknown')

export type IdempotentParameterMismatchException =
  typeof IdempotentParameterMismatchExceptionSchema.infer

export const AssociateResourceShareResponseSchema = type({
  'resourceShareAssociations?': type(ResourceShareAssociationListSchema).and(
    type('unknown').describe(
      'An array of objects that contain information about the associations.',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
    ),
  ),
})

export type AssociateResourceShareResponse = typeof AssociateResourceShareResponseSchema.infer

export const UnknownResourceExceptionSchema = type('unknown')

export type UnknownResourceException = typeof UnknownResourceExceptionSchema.infer

export const InvalidStateTransitionExceptionSchema = type('unknown')

export type InvalidStateTransitionException = typeof InvalidStateTransitionExceptionSchema.infer

export const ResourceShareLimitExceededExceptionSchema = type('unknown')

export type ResourceShareLimitExceededException =
  typeof ResourceShareLimitExceededExceptionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const AssociateResourceSharePermissionResponseSchema = type({
  'returnValue?': type(BooleanSchema).and(
    type('unknown').describe(
      'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
    ),
  ),
})

export type AssociateResourceSharePermissionResponse =
  typeof AssociateResourceSharePermissionResponseSchema.infer

export const PermissionTypeSchema = type("'CUSTOMER_MANAGED' | 'AWS_MANAGED'")

export type PermissionType = typeof PermissionTypeSchema.infer

export const PermissionFeatureSetSchema = type(
  "'CREATED_FROM_POLICY' | 'PROMOTING_TO_STANDARD' | 'STANDARD'",
)

export type PermissionFeatureSet = typeof PermissionFeatureSetSchema.infer

export const TagKeySchema = type('string')

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  'key?': type(TagKeySchema).and(
    type('unknown').describe(
      'The key, or name, attached to the tag. Every tag must have a key. Key names are case sensitive.',
    ),
  ),
  'value?': type(TagValueSchema).and(
    type('unknown').describe(
      'The string value attached to the tag. The value can be an empty string. Key values are case sensitive.',
    ),
  ),
}).describe(
  '<p>A structure containing a tag. A tag is metadata that you can attach to your resources to help organize and categorize them. You can also use them to help you secure your resources. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_tags.html">Controlling access to Amazon Web Services resources using tags</a>.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference Guide</i>.</p>',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const ResourceSharePermissionSummarySchema = type({
  'arn?': type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the permission you want information about.',
    ),
  ),
  'version?': type(StringSchema).and(
    type('unknown').describe('The version of the permission associated with this resource share.'),
  ),
  'defaultVersion?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the version of the managed permission used by this resource share is the default version for this managed permission.',
    ),
  ),
  'name?': type(StringSchema).and(type('unknown').describe('The name of this managed permission.')),
  'resourceType?': type(StringSchema).and(
    type('unknown').describe(
      'The type of resource to which this permission applies. This takes the form of: <code>service-code</code>:<code>resource-code</code>, and is case-insensitive. For example, an Amazon EC2 Subnet would be represented by the string <code>ec2:subnet</code>.',
    ),
  ),
  'status?': type(StringSchema).and(
    type('unknown').describe('The current status of the permission.'),
  ),
  'creationTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time when the permission was created.'),
  ),
  'lastUpdatedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time when the permission was last updated.'),
  ),
  'isResourceTypeDefault?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the managed permission associated with this resource share is the default managed permission for all resources of this resource type.',
    ),
  ),
  'permissionType?': type(PermissionTypeSchema).and(
    type('unknown').describe(
      "<p>The type of managed permission. This can be one of the following values:</p> <ul> <li> <p> <code>AWS_MANAGED</code> – Amazon Web Services created and manages this managed permission. You can associate it with your resource shares, but you can't modify it.</p> </li> <li> <p> <code>CUSTOMER_MANAGED</code> – You, or another principal in your account created this managed permission. You can associate it with your resource shares and create new versions that have different permissions.</p> </li> </ul>",
    ),
  ),
  'featureSet?': type(PermissionFeatureSetSchema).and(
    type('unknown').describe(
      "<p>Indicates what features are available for this resource share. This parameter can have one of the following values:</p> <ul> <li> <p> <b>STANDARD</b> – A resource share that supports all functionality. These resource shares are visible to all principals you share the resource share with. You can modify these resource shares in RAM using the console or APIs. This resource share might have been created by RAM, or it might have been <b>CREATED_FROM_POLICY</b> and then promoted.</p> </li> <li> <p> <b>CREATED_FROM_POLICY</b> – The customer manually shared a resource by attaching a resource-based policy. That policy did not match any existing managed permissions, so RAM created this customer managed permission automatically on the customer's behalf based on the attached policy document. This type of resource share is visible only to the Amazon Web Services account that created it. You can't modify it in RAM unless you promote it. For more information, see <a>PromoteResourceShareCreatedFromPolicy</a>.</p> </li> <li> <p> <b>PROMOTING_TO_STANDARD</b> – This resource share was originally <code>CREATED_FROM_POLICY</code>, but the customer ran the <a>PromoteResourceShareCreatedFromPolicy</a> and that operation is still in progress. This value changes to <code>STANDARD</code> when complete.</p> </li> </ul>",
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of the tag key value pairs currently attached to the permission.',
    ),
  ),
}).describe('Information about an RAM permission.')

export type ResourceSharePermissionSummary = typeof ResourceSharePermissionSummarySchema.infer

export const CreatePermissionResponseSchema = type({
  'permission?': type(ResourceSharePermissionSummarySchema).and(
    type('unknown').describe(
      'A structure with information about this customer managed permission.',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
    ),
  ),
})

export type CreatePermissionResponse = typeof CreatePermissionResponseSchema.infer

export const InvalidPolicyExceptionSchema = type('unknown')

export type InvalidPolicyException = typeof InvalidPolicyExceptionSchema.infer

export const PermissionAlreadyExistsExceptionSchema = type('unknown')

export type PermissionAlreadyExistsException = typeof PermissionAlreadyExistsExceptionSchema.infer

export const MalformedPolicyTemplateExceptionSchema = type('unknown')

export type MalformedPolicyTemplateException = typeof MalformedPolicyTemplateExceptionSchema.infer

export const PermissionLimitExceededExceptionSchema = type('unknown')

export type PermissionLimitExceededException = typeof PermissionLimitExceededExceptionSchema.infer

export const PermissionStatusSchema = type("'ATTACHABLE' | 'UNATTACHABLE' | 'DELETING' | 'DELETED'")

export type PermissionStatus = typeof PermissionStatusSchema.infer

export const ResourceSharePermissionDetailSchema = type({
  'arn?': type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of this RAM managed permission.',
    ),
  ),
  'version?': type(StringSchema).and(
    type('unknown').describe('The version of the permission described in this response.'),
  ),
  'defaultVersion?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the version of the permission represented in this response is the default version for this permission.',
    ),
  ),
  'name?': type(StringSchema).and(type('unknown').describe('The name of this permission.')),
  'resourceType?': type(StringSchema).and(
    type('unknown').describe('The resource type to which this permission applies.'),
  ),
  'permission?': type(StringSchema).and(
    type('unknown').describe(
      "The permission's effect and actions in JSON format. The <code>effect</code> indicates whether the specified actions are allowed or denied. The <code>actions</code> list the operations to which the principal is granted or denied access.",
    ),
  ),
  'creationTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time when the permission was created.'),
  ),
  'lastUpdatedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time when the permission was last updated.'),
  ),
  'isResourceTypeDefault?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the version of the permission represented in this response is the default version for all resources of this resource type.',
    ),
  ),
  'permissionType?': type(PermissionTypeSchema).and(
    type('unknown').describe(
      "<p>The type of managed permission. This can be one of the following values:</p> <ul> <li> <p> <code>AWS_MANAGED</code> – Amazon Web Services created and manages this managed permission. You can associate it with your resource shares, but you can't modify it.</p> </li> <li> <p> <code>CUSTOMER_MANAGED</code> – You, or another principal in your account created this managed permission. You can associate it with your resource shares and create new versions that have different permissions.</p> </li> </ul>",
    ),
  ),
  'featureSet?': type(PermissionFeatureSetSchema).and(
    type('unknown').describe(
      "<p>Indicates what features are available for this resource share. This parameter can have one of the following values:</p> <ul> <li> <p> <b>STANDARD</b> – A resource share that supports all functionality. These resource shares are visible to all principals you share the resource share with. You can modify these resource shares in RAM using the console or APIs. This resource share might have been created by RAM, or it might have been <b>CREATED_FROM_POLICY</b> and then promoted.</p> </li> <li> <p> <b>CREATED_FROM_POLICY</b> – The customer manually shared a resource by attaching a resource-based policy. That policy did not match any existing managed permissions, so RAM created this customer managed permission automatically on the customer's behalf based on the attached policy document. This type of resource share is visible only to the Amazon Web Services account that created it. You can't modify it in RAM unless you promote it. For more information, see <a>PromoteResourceShareCreatedFromPolicy</a>.</p> </li> <li> <p> <b>PROMOTING_TO_STANDARD</b> – This resource share was originally <code>CREATED_FROM_POLICY</code>, but the customer ran the <a>PromoteResourceShareCreatedFromPolicy</a> and that operation is still in progress. This value changes to <code>STANDARD</code> when complete.</p> </li> </ul>",
    ),
  ),
  'status?': type(PermissionStatusSchema).and(
    type('unknown').describe(
      "<p>The current status of the association between the permission and the resource share. The following are the possible values:</p> <ul> <li> <p> <code>ATTACHABLE</code> – This permission or version can be associated with resource shares.</p> </li> <li> <p> <code>UNATTACHABLE</code> – This permission or version can't currently be associated with resource shares.</p> </li> <li> <p> <code>DELETING</code> – This permission or version is in the process of being deleted.</p> </li> <li> <p> <code>DELETED</code> – This permission or version is deleted.</p> </li> </ul>",
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The tag key and value pairs attached to the resource share.'),
  ),
}).describe('Information about a RAM managed permission.')

export type ResourceSharePermissionDetail = typeof ResourceSharePermissionDetailSchema.infer

export const CreatePermissionVersionResponseSchema = type({
  'permission?': ResourceSharePermissionDetailSchema,
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
    ),
  ),
})

export type CreatePermissionVersionResponse = typeof CreatePermissionVersionResponseSchema.infer

export const PermissionVersionsLimitExceededExceptionSchema = type('unknown')

export type PermissionVersionsLimitExceededException =
  typeof PermissionVersionsLimitExceededExceptionSchema.infer

export const ResourceShareStatusSchema = type(
  "'PENDING' | 'ACTIVE' | 'FAILED' | 'DELETING' | 'DELETED'",
)

export type ResourceShareStatus = typeof ResourceShareStatusSchema.infer

export const ResourceShareFeatureSetSchema = type(
  "'CREATED_FROM_POLICY' | 'PROMOTING_TO_STANDARD' | 'STANDARD'",
)

export type ResourceShareFeatureSet = typeof ResourceShareFeatureSetSchema.infer

export const ResourceShareSchema = type({
  'resourceShareArn?': type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share',
    ),
  ),
  'name?': type(StringSchema).and(type('unknown').describe('The name of the resource share.')),
  'owningAccountId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that owns the resource share.',
    ),
  ),
  'allowExternalPrincipals?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether principals outside your organization in Organizations can be associated with a resource share.</p> <ul> <li> <p> <code>True</code> – the resource share can be shared with any Amazon Web Services account.</p> </li> <li> <p> <code>False</code> – the resource share can be shared with only accounts in the same organization as the account that owns the resource share.</p> </li> </ul>',
    ),
  ),
  'status?': type(ResourceShareStatusSchema).and(
    type('unknown').describe('The current status of the resource share.'),
  ),
  'statusMessage?': type(StringSchema).and(
    type('unknown').describe('A message about the status of the resource share.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The tag key and value pairs attached to the resource share.'),
  ),
  'creationTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time when the resource share was created.'),
  ),
  'lastUpdatedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time when the resource share was last updated.'),
  ),
  'featureSet?': type(ResourceShareFeatureSetSchema).and(
    type('unknown').describe(
      "<p>Indicates what features are available for this resource share. This parameter can have one of the following values:</p> <ul> <li> <p> <b>STANDARD</b> – A resource share that supports all functionality. These resource shares are visible to all principals you share the resource share with. You can modify these resource shares in RAM using the console or APIs. This resource share might have been created by RAM, or it might have been <b>CREATED_FROM_POLICY</b> and then promoted.</p> </li> <li> <p> <b>CREATED_FROM_POLICY</b> – The customer manually shared a resource by attaching a resource-based policy. That policy did not match any existing managed permissions, so RAM created this customer managed permission automatically on the customer's behalf based on the attached policy document. This type of resource share is visible only to the Amazon Web Services account that created it. You can't modify it in RAM unless you promote it. For more information, see <a>PromoteResourceShareCreatedFromPolicy</a>.</p> </li> <li> <p> <b>PROMOTING_TO_STANDARD</b> – This resource share was originally <code>CREATED_FROM_POLICY</code>, but the customer ran the <a>PromoteResourceShareCreatedFromPolicy</a> and that operation is still in progress. This value changes to <code>STANDARD</code> when complete.</p> </li> </ul>",
    ),
  ),
}).describe('Describes a resource share in RAM.')

export type ResourceShare = typeof ResourceShareSchema.infer

export const CreateResourceShareResponseSchema = type({
  'resourceShare?': type(ResourceShareSchema).and(
    type('unknown').describe('An object with information about the new resource share.'),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
    ),
  ),
})

export type CreateResourceShareResponse = typeof CreateResourceShareResponseSchema.infer

export const TagPolicyViolationExceptionSchema = type('unknown')

export type TagPolicyViolationException = typeof TagPolicyViolationExceptionSchema.infer

export const DeletePermissionResponseSchema = type({
  'returnValue?': type(BooleanSchema).and(
    type('unknown').describe('A boolean that indicates whether the delete operations succeeded.'),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
    ),
  ),
  'permissionStatus?': type(PermissionStatusSchema).and(
    type('unknown').describe(
      'This operation is performed asynchronously, and this response parameter indicates the current status.',
    ),
  ),
})

export type DeletePermissionResponse = typeof DeletePermissionResponseSchema.infer

export const DeletePermissionVersionResponseSchema = type({
  'returnValue?': type(BooleanSchema).and(
    type('unknown').describe('A boolean value that indicates whether the operation is successful.'),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
    ),
  ),
  'permissionStatus?': type(PermissionStatusSchema).and(
    type('unknown').describe(
      'This operation is performed asynchronously, and this response parameter indicates the current status.',
    ),
  ),
})

export type DeletePermissionVersionResponse = typeof DeletePermissionVersionResponseSchema.infer

export const DeleteResourceShareResponseSchema = type({
  'returnValue?': type(BooleanSchema).and(
    type('unknown').describe(
      'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
    ),
  ),
})

export type DeleteResourceShareResponse = typeof DeleteResourceShareResponseSchema.infer

export const DisassociateResourceShareResponseSchema = type({
  'resourceShareAssociations?': type(ResourceShareAssociationListSchema).and(
    type('unknown').describe(
      'An array of objects with information about the updated associations for this resource share.',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
    ),
  ),
})

export type DisassociateResourceShareResponse = typeof DisassociateResourceShareResponseSchema.infer

export const DisassociateResourceSharePermissionResponseSchema = type({
  'returnValue?': type(BooleanSchema).and(
    type('unknown').describe(
      'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
    ),
  ),
})

export type DisassociateResourceSharePermissionResponse =
  typeof DisassociateResourceSharePermissionResponseSchema.infer

export const EnableSharingWithAwsOrganizationResponseSchema = type({
  'returnValue?': type(BooleanSchema).and(
    type('unknown').describe(
      'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
    ),
  ),
})

export type EnableSharingWithAwsOrganizationResponse =
  typeof EnableSharingWithAwsOrganizationResponseSchema.infer

export const GetPermissionResponseSchema = type({
  'permission?': type(ResourceSharePermissionDetailSchema).and(
    type('unknown').describe('An object with details about the permission.'),
  ),
})

export type GetPermissionResponse = typeof GetPermissionResponseSchema.infer

export const PolicySchema = type('string')

export type Policy = typeof PolicySchema.infer

export const PolicyListSchema = type(PolicySchema).array()

export type PolicyList = typeof PolicyListSchema.infer

export const GetResourcePoliciesResponseSchema = type({
  'policies?': type(PolicyListSchema).and(
    type('unknown').describe('An array of resource policy documents in JSON format.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
    ),
  ),
})

export type GetResourcePoliciesResponse = typeof GetResourcePoliciesResponseSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const ResourceArnNotFoundExceptionSchema = type('unknown')

export type ResourceArnNotFoundException = typeof ResourceArnNotFoundExceptionSchema.infer

export const GetResourceShareAssociationsResponseSchema = type({
  'resourceShareAssociations?': type(ResourceShareAssociationListSchema).and(
    type('unknown').describe(
      'An array of objects that contain the details about the associations.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
    ),
  ),
})

export type GetResourceShareAssociationsResponse =
  typeof GetResourceShareAssociationsResponseSchema.infer

export const ResourceShareInvitationListSchema = type(ResourceShareInvitationSchema).array()

export type ResourceShareInvitationList = typeof ResourceShareInvitationListSchema.infer

export const GetResourceShareInvitationsResponseSchema = type({
  'resourceShareInvitations?': type(ResourceShareInvitationListSchema).and(
    type('unknown').describe('An array of objects that contain the details about the invitations.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
    ),
  ),
})

export type GetResourceShareInvitationsResponse =
  typeof GetResourceShareInvitationsResponseSchema.infer

export const InvalidMaxResultsExceptionSchema = type('unknown')

export type InvalidMaxResultsException = typeof InvalidMaxResultsExceptionSchema.infer

export const ResourceShareListSchema = type(ResourceShareSchema).array()

export type ResourceShareList = typeof ResourceShareListSchema.infer

export const GetResourceSharesResponseSchema = type({
  'resourceShares?': type(ResourceShareListSchema).and(
    type('unknown').describe(
      'An array of objects that contain the information about the resource shares.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
    ),
  ),
})

export type GetResourceSharesResponse = typeof GetResourceSharesResponseSchema.infer

export const TagValueListSchema = type(TagValueSchema).array()

export type TagValueList = typeof TagValueListSchema.infer

export const TagFilterSchema = type({
  'tagKey?': type(TagKeySchema).and(
    type('unknown').describe(
      "The tag key. This must have a valid string value and can't be empty.",
    ),
  ),
  'tagValues?': type(TagValueListSchema).and(
    type('unknown').describe(
      'A list of zero or more tag values. If no values are provided, then the filter matches any tag with the specified key, regardless of its value.',
    ),
  ),
}).describe(
  'A tag key and optional list of possible values that you can use to filter results for tagged resources.',
)

export type TagFilter = typeof TagFilterSchema.infer

export const ResourceStatusSchema = type(
  "'AVAILABLE' | 'ZONAL_RESOURCE_INACCESSIBLE' | 'LIMIT_EXCEEDED' | 'UNAVAILABLE' | 'PENDING'",
)

export type ResourceStatus = typeof ResourceStatusSchema.infer

export const ResourceRegionScopeSchema = type("'REGIONAL' | 'GLOBAL'")

export type ResourceRegionScope = typeof ResourceRegionScopeSchema.infer

export const ResourceSchema = type({
  'arn?': type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource.',
    ),
  ),
  'type?': type(StringSchema).and(
    type('unknown').describe(
      'The resource type. This takes the form of: <code>service-code</code>:<code>resource-code</code>, and is case-insensitive. For example, an Amazon EC2 Subnet would be represented by the string <code>ec2:subnet</code>.',
    ),
  ),
  'resourceShareArn?': type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share this resource is associated with.',
    ),
  ),
  'resourceGroupArn?': type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource group. This value is available only if the resource is part of a resource group.',
    ),
  ),
  'status?': type(ResourceStatusSchema).and(
    type('unknown').describe('The current status of the resource.'),
  ),
  'statusMessage?': type(StringSchema).and(
    type('unknown').describe('A message about the status of the resource.'),
  ),
  'creationTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time when the resource was associated with the resource share.',
    ),
  ),
  'lastUpdatedTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date an time when the association between the resource and the resource share was last updated.',
    ),
  ),
  'resourceRegionScope?': type(ResourceRegionScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies the scope of visibility of this resource:</p> <ul> <li> <p> <b>REGIONAL</b> – The resource can be accessed only by using requests that target the Amazon Web Services Region in which the resource exists.</p> </li> <li> <p> <b>GLOBAL</b> – The resource can be accessed from any Amazon Web Services Region.</p> </li> </ul>',
    ),
  ),
}).describe('Describes a resource associated with a resource share in RAM.')

export type Resource = typeof ResourceSchema.infer

export const ResourceListSchema = type(ResourceSchema).array()

export type ResourceList = typeof ResourceListSchema.infer

export const ListPendingInvitationResourcesResponseSchema = type({
  'resources?': type(ResourceListSchema).and(
    type('unknown').describe(
      'An array of objects that contain the information about the resources included the specified resource share.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
    ),
  ),
})

export type ListPendingInvitationResourcesResponse =
  typeof ListPendingInvitationResourcesResponseSchema.infer

export const MissingRequiredParameterExceptionSchema = type('unknown')

export type MissingRequiredParameterException = typeof MissingRequiredParameterExceptionSchema.infer

export const AssociatedPermissionSchema = type({
  'arn?': type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the associated managed permission.',
    ),
  ),
  'permissionVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the permission currently associated with the resource share.',
    ),
  ),
  'defaultVersion?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the associated resource share is using the default version of the permission.',
    ),
  ),
  'resourceType?': type(StringSchema).and(
    type('unknown').describe('The resource type to which this permission applies.'),
  ),
  'status?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The current status of the association between the permission and the resource share. The following are the possible values:</p> <ul> <li> <p> <code>ATTACHABLE</code> – This permission or version can be associated with resource shares.</p> </li> <li> <p> <code>UNATTACHABLE</code> – This permission or version can't currently be associated with resource shares.</p> </li> <li> <p> <code>DELETING</code> – This permission or version is in the process of being deleted.</p> </li> <li> <p> <code>DELETED</code> – This permission or version is deleted.</p> </li> </ul>",
    ),
  ),
  'featureSet?': type(PermissionFeatureSetSchema).and(
    type('unknown').describe(
      "<p>Indicates what features are available for this resource share. This parameter can have one of the following values:</p> <ul> <li> <p> <b>STANDARD</b> – A resource share that supports all functionality. These resource shares are visible to all principals you share the resource share with. You can modify these resource shares in RAM using the console or APIs. This resource share might have been created by RAM, or it might have been <b>CREATED_FROM_POLICY</b> and then promoted.</p> </li> <li> <p> <b>CREATED_FROM_POLICY</b> – The customer manually shared a resource by attaching a resource-based policy. That policy did not match any existing managed permissions, so RAM created this customer managed permission automatically on the customer's behalf based on the attached policy document. This type of resource share is visible only to the Amazon Web Services account that created it. You can't modify it in RAM unless you promote it. For more information, see <a>PromoteResourceShareCreatedFromPolicy</a>.</p> </li> <li> <p> <b>PROMOTING_TO_STANDARD</b> – This resource share was originally <code>CREATED_FROM_POLICY</code>, but the customer ran the <a>PromoteResourceShareCreatedFromPolicy</a> and that operation is still in progress. This value changes to <code>STANDARD</code> when complete.</p> </li> </ul>",
    ),
  ),
  'lastUpdatedTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time when the association between the permission and the resource share was last updated.',
    ),
  ),
  'resourceShareArn?': type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource share associated with this permission.',
    ),
  ),
}).describe('An object that describes a managed permission associated with a resource share.')

export type AssociatedPermission = typeof AssociatedPermissionSchema.infer

export const AssociatedPermissionListSchema = type(AssociatedPermissionSchema).array()

export type AssociatedPermissionList = typeof AssociatedPermissionListSchema.infer

export const ListPermissionAssociationsResponseSchema = type({
  'permissions?': type(AssociatedPermissionListSchema).and(
    type('unknown').describe(
      'A structure with information about this customer managed permission.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
    ),
  ),
})

export type ListPermissionAssociationsResponse =
  typeof ListPermissionAssociationsResponseSchema.infer

export const ResourceSharePermissionListSchema = type(ResourceSharePermissionSummarySchema).array()

export type ResourceSharePermissionList = typeof ResourceSharePermissionListSchema.infer

export const ListPermissionVersionsResponseSchema = type({
  'permissions?': type(ResourceSharePermissionListSchema).and(
    type('unknown').describe(
      'An array of objects that contain details for each of the available versions.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
    ),
  ),
})

export type ListPermissionVersionsResponse = typeof ListPermissionVersionsResponseSchema.infer

export const ListPermissionsResponseSchema = type({
  'permissions?': type(ResourceSharePermissionListSchema).and(
    type('unknown').describe('An array of objects with information about the permissions.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
    ),
  ),
})

export type ListPermissionsResponse = typeof ListPermissionsResponseSchema.infer

export const PrincipalSchema = type({
  'id?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the principal that can be associated with a resource share.',
    ),
  ),
  'resourceShareArn?': type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource share the principal is associated with.',
    ),
  ),
  'creationTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time when the principal was associated with the resource share.',
    ),
  ),
  'lastUpdatedTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time when the association between the resource share and the principal was last updated.',
    ),
  ),
  'external?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates the relationship between the Amazon Web Services account the principal belongs to and the account that owns the resource share:</p> <ul> <li> <p> <code>True</code> – The two accounts belong to same organization.</p> </li> <li> <p> <code>False</code> – The two accounts do not belong to the same organization.</p> </li> </ul>',
    ),
  ),
}).describe('Describes a principal for use with Resource Access Manager.')

export type Principal = typeof PrincipalSchema.infer

export const PrincipalListSchema = type(PrincipalSchema).array()

export type PrincipalList = typeof PrincipalListSchema.infer

export const ListPrincipalsResponseSchema = type({
  'principals?': type(PrincipalListSchema).and(
    type('unknown').describe('An array of objects that contain the details about the principals.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
    ),
  ),
})

export type ListPrincipalsResponse = typeof ListPrincipalsResponseSchema.infer

export const ReplacePermissionAssociationsWorkStatusSchema = type(
  "'IN_PROGRESS' | 'COMPLETED' | 'FAILED'",
)

export type ReplacePermissionAssociationsWorkStatus =
  typeof ReplacePermissionAssociationsWorkStatusSchema.infer

export const ReplacePermissionAssociationsWorkSchema = type({
  'id?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the background task associated with one <a>ReplacePermissionAssociations</a> request.',
    ),
  ),
  'fromPermissionArn?': type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that this background task is replacing.',
    ),
  ),
  'fromPermissionVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the managed permission that this background task is replacing.',
    ),
  ),
  'toPermissionArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the managed permission that this background task is associating with the resource shares in place of the managed permission and version specified in <code>fromPermissionArn</code> and <code>fromPermissionVersion</code>.',
    ),
  ),
  'toPermissionVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the managed permission that this background task is associating with the resource shares. This is always the version that is currently the default for this managed permission.',
    ),
  ),
  'status?': type(ReplacePermissionAssociationsWorkStatusSchema).and(
    type('unknown').describe(
      '<p>Specifies the current status of the background tasks for the specified ID. The output is one of the following strings:</p> <ul> <li> <p> <code>IN_PROGRESS</code> </p> </li> <li> <p> <code>COMPLETED</code> </p> </li> <li> <p> <code>FAILED</code> </p> </li> </ul>',
    ),
  ),
  'statusMessage?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the reason for a <code>FAILED</code> status. This field is present only when there <code>status</code> is <code>FAILED</code>.',
    ),
  ),
  'creationTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time when this asynchronous background task was created.',
    ),
  ),
  'lastUpdatedTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time when the status of this background task was last updated.',
    ),
  ),
}).describe(
  'A structure that represents the background work that RAM performs when you invoke the <a>ReplacePermissionAssociations</a> operation.',
)

export type ReplacePermissionAssociationsWork = typeof ReplacePermissionAssociationsWorkSchema.infer

export const ReplacePermissionAssociationsWorkListSchema = type(
  ReplacePermissionAssociationsWorkSchema,
).array()

export type ReplacePermissionAssociationsWorkList =
  typeof ReplacePermissionAssociationsWorkListSchema.infer

export const ListReplacePermissionAssociationsWorkResponseSchema = type({
  'replacePermissionAssociationsWorks?': type(ReplacePermissionAssociationsWorkListSchema).and(
    type('unknown').describe(
      'An array of data structures that provide details of the matching work IDs.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
    ),
  ),
})

export type ListReplacePermissionAssociationsWorkResponse =
  typeof ListReplacePermissionAssociationsWorkResponseSchema.infer

export const ListResourceSharePermissionsResponseSchema = type({
  'permissions?': type(ResourceSharePermissionListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the permissions associated with the resource share.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
    ),
  ),
})

export type ListResourceSharePermissionsResponse =
  typeof ListResourceSharePermissionsResponseSchema.infer

export const ServiceNameAndResourceTypeSchema = type({
  'resourceType?': type(StringSchema).and(
    type('unknown').describe(
      'The type of the resource. This takes the form of: <code>service-code</code>:<code>resource-code</code>, and is case-insensitive. For example, an Amazon EC2 Subnet would be represented by the string <code>ec2:subnet</code>.',
    ),
  ),
  'serviceName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the Amazon Web Services service to which resources of this type belong.',
    ),
  ),
  'resourceRegionScope?': type(ResourceRegionScopeSchema).and(
    type('unknown').describe(
      '<p>Specifies the scope of visibility of resources of this type:</p> <ul> <li> <p> <b>REGIONAL</b> – The resource can be accessed only by using requests that target the Amazon Web Services Region in which the resource exists.</p> </li> <li> <p> <b>GLOBAL</b> – The resource can be accessed from any Amazon Web Services Region.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Information about a shareable resource type and the Amazon Web Services service to which resources of that type belong.',
)

export type ServiceNameAndResourceType = typeof ServiceNameAndResourceTypeSchema.infer

export const ServiceNameAndResourceTypeListSchema = type(ServiceNameAndResourceTypeSchema).array()

export type ServiceNameAndResourceTypeList = typeof ServiceNameAndResourceTypeListSchema.infer

export const ListResourceTypesResponseSchema = type({
  'resourceTypes?': type(ServiceNameAndResourceTypeListSchema).and(
    type('unknown').describe(
      'An array of objects that contain information about the resource types that can be shared using RAM.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
    ),
  ),
})

export type ListResourceTypesResponse = typeof ListResourceTypesResponseSchema.infer

export const ListResourcesResponseSchema = type({
  'resources?': type(ResourceListSchema).and(
    type('unknown').describe('An array of objects that contain information about the resources.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
    ),
  ),
})

export type ListResourcesResponse = typeof ListResourcesResponseSchema.infer

export const InvalidResourceTypeExceptionSchema = type('unknown')

export type InvalidResourceTypeException = typeof InvalidResourceTypeExceptionSchema.infer

export const PromotePermissionCreatedFromPolicyResponseSchema = type({
  'permission?': ResourceSharePermissionSummarySchema,
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
    ),
  ),
})

export type PromotePermissionCreatedFromPolicyResponse =
  typeof PromotePermissionCreatedFromPolicyResponseSchema.infer

export const PromoteResourceShareCreatedFromPolicyResponseSchema = type({
  'returnValue?': type(BooleanSchema).and(
    type('unknown').describe(
      'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
    ),
  ),
})

export type PromoteResourceShareCreatedFromPolicyResponse =
  typeof PromoteResourceShareCreatedFromPolicyResponseSchema.infer

export const UnmatchedPolicyPermissionExceptionSchema = type('unknown')

export type UnmatchedPolicyPermissionException =
  typeof UnmatchedPolicyPermissionExceptionSchema.infer

export const RejectResourceShareInvitationResponseSchema = type({
  'resourceShareInvitation?': type(ResourceShareInvitationSchema).and(
    type('unknown').describe('An object that contains the details about the rejected invitation.'),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
    ),
  ),
})

export type RejectResourceShareInvitationResponse =
  typeof RejectResourceShareInvitationResponseSchema.infer

export const ReplacePermissionAssociationsResponseSchema = type({
  'replacePermissionAssociationsWork?': type(ReplacePermissionAssociationsWorkSchema).and(
    type('unknown').describe(
      'Specifies a data structure that you can use to track the asynchronous tasks that RAM performs to complete this operation. You can use the <a>ListReplacePermissionAssociationsWork</a> operation and pass the <code>id</code> value returned in this structure.',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
    ),
  ),
})

export type ReplacePermissionAssociationsResponse =
  typeof ReplacePermissionAssociationsResponseSchema.infer

export const SetDefaultPermissionVersionResponseSchema = type({
  'returnValue?': type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean value that indicates whether the operation was successful.',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
    ),
  ),
})

export type SetDefaultPermissionVersionResponse =
  typeof SetDefaultPermissionVersionResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagLimitExceededExceptionSchema = type('unknown')

export type TagLimitExceededException = typeof TagLimitExceededExceptionSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const UpdateResourceShareResponseSchema = type({
  'resourceShare?': type(ResourceShareSchema).and(
    type('unknown').describe('Information about the resource share.'),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
    ),
  ),
})

export type UpdateResourceShareResponse = typeof UpdateResourceShareResponseSchema.infer

export const AcceptResourceShareInvitationRequestSchema = type({
  resourceShareInvitationArn: type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to accept.',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
    ),
  ),
})

export type AcceptResourceShareInvitationRequest =
  typeof AcceptResourceShareInvitationRequestSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const AssociateResourceSharePermissionRequestSchema = type({
  resourceShareArn: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share to which you want to add or replace permissions.',
    ),
  ),
  permissionArn: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission to associate with the resource share. To find the ARN for a permission, use either the <a>ListPermissions</a> operation or go to the <a href="https://console.aws.amazon.com/ram/home#Permissions:">Permissions library</a> page in the RAM console and then choose the name of the permission. The ARN is displayed on the detail page.',
    ),
  ),
  'replace?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Specifies whether the specified permission should replace the existing permission associated with the resource share. Use <code>true</code> to replace the current permissions. Use <code>false</code> to add the permission to a resource share that currently doesn't have a permission. The default value is <code>false</code>.</p> <note> <p>A resource share can have only one permission per resource type. If a resource share already has a permission for the specified resource type and you don't set <code>replace</code> to <code>true</code> then the operation returns an error. This helps prevent accidental overwriting of a permission.</p> </note>",
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
    ),
  ),
  'permissionVersion?': type(IntegerSchema).and(
    type('unknown').describe(
      "<p>Specifies the version of the RAM permission to associate with the resource share. You can specify <i>only</i> the version that is currently set as the default version for the permission. If you also set the <code>replace</code> pararameter to <code>true</code>, then this operation updates an outdated version of the permission to the current default version.</p> <note> <p>You don't need to specify this parameter because the default behavior is to use the version that is currently set as the default version for the permission. This parameter is supported for backwards compatibility.</p> </note>",
    ),
  ),
})

export type AssociateResourceSharePermissionRequest =
  typeof AssociateResourceSharePermissionRequestSchema.infer

export const ResourceArnListSchema = type(StringSchema).array()

export type ResourceArnList = typeof ResourceArnListSchema.infer

export const PrincipalArnOrIdListSchema = type(StringSchema).array()

export type PrincipalArnOrIdList = typeof PrincipalArnOrIdListSchema.infer

export const AssociateResourceShareRequestSchema = type({
  resourceShareArn: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add principals or resources to.',
    ),
  ),
  'resourceArns?': type(ResourceArnListSchema).and(
    type('unknown').describe(
      'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources that you want to share. This can be <code>null</code> if you want to add only principals.',
    ),
  ),
  'principals?': type(PrincipalArnOrIdListSchema).and(
    type('unknown').describe(
      '<p>Specifies a list of principals to whom you want to the resource share. This can be <code>null</code> if you want to add only resources.</p> <p>What the principals can do with the resources in the share is determined by the RAM permissions that you associate with the resource share. See <a>AssociateResourceSharePermission</a>.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
    ),
  ),
})

export type AssociateResourceShareRequest = typeof AssociateResourceShareRequestSchema.infer

export const PermissionNameSchema = type('string')
  .and(/[\w.-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type PermissionName = typeof PermissionNameSchema.infer

export const CreatePermissionRequestSchema = type({
  name: type(PermissionNameSchema).and(
    type('unknown').describe(
      'Specifies the name of the customer managed permission. The name must be unique within the Amazon Web Services Region.',
    ),
  ),
  resourceType: type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the name of the resource type that this customer managed permission applies to.</p> <p>The format is <code> <i>&lt;service-code&gt;</i>:<i>&lt;resource-type&gt;</i> </code> and is not case sensitive. For example, to specify an Amazon EC2 Subnet, you can use the string <code>ec2:subnet</code>. To see the list of valid values for this parameter, query the <a>ListResourceTypes</a> operation.</p>',
    ),
  ),
  policyTemplate: type(PolicySchema).and(
    type('unknown').describe(
      '<p>A string in JSON format string that contains the following elements of a resource-based policy:</p> <ul> <li> <p> <b>Effect</b>: must be set to <code>ALLOW</code>.</p> </li> <li> <p> <b>Action</b>: specifies the actions that are allowed by this customer managed permission. The list must contain only actions that are supported by the specified resource type. For a list of all actions supported by each resource type, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> <li> <p> <b>Condition</b>: (optional) specifies conditional parameters that must evaluate to true when a user attempts an action for that action to be allowed. For more information about the Condition element, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM policies: Condition element</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> </ul> <p>This template can\'t include either the <code>Resource</code> or <code>Principal</code> elements. Those are both filled in by RAM when it instantiates the resource-based policy on each resource shared using this managed permission. The <code>Resource</code> comes from the ARN of the specific resource that you are sharing. The <code>Principal</code> comes from the list of identities added to the resource share.</p>',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Specifies a list of one or more tag key and value pairs to attach to the permission.',
    ),
  ),
})

export type CreatePermissionRequest = typeof CreatePermissionRequestSchema.infer

export const CreatePermissionVersionRequestSchema = type({
  permissionArn: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the customer managed permission you\'re creating a new version for.',
    ),
  ),
  policyTemplate: type(PolicySchema).and(
    type('unknown').describe(
      '<p>A string in JSON format string that contains the following elements of a resource-based policy:</p> <ul> <li> <p> <b>Effect</b>: must be set to <code>ALLOW</code>.</p> </li> <li> <p> <b>Action</b>: specifies the actions that are allowed by this customer managed permission. The list must contain only actions that are supported by the specified resource type. For a list of all actions supported by each resource type, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> <li> <p> <b>Condition</b>: (optional) specifies conditional parameters that must evaluate to true when a user attempts an action for that action to be allowed. For more information about the Condition element, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM policies: Condition element</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> </ul> <p>This template can\'t include either the <code>Resource</code> or <code>Principal</code> elements. Those are both filled in by RAM when it instantiates the resource-based policy on each resource shared using this managed permission. The <code>Resource</code> comes from the ARN of the specific resource that you are sharing. The <code>Principal</code> comes from the list of identities added to the resource share.</p>',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
    ),
  ),
})

export type CreatePermissionVersionRequest = typeof CreatePermissionVersionRequestSchema.infer

export const PermissionArnListSchema = type(StringSchema).array()

export type PermissionArnList = typeof PermissionArnListSchema.infer

export const CreateResourceShareRequestSchema = type({
  name: type(StringSchema).and(
    type('unknown').describe('Specifies the name of the resource share.'),
  ),
  'resourceArns?': type(ResourceArnListSchema).and(
    type('unknown').describe(
      'Specifies a list of one or more ARNs of the resources to associate with the resource share.',
    ),
  ),
  'principals?': type(PrincipalArnOrIdListSchema).and(
    type('unknown').describe(
      '<p>Specifies a list of one or more principals to associate with the resource share.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "Specifies one or more tags to attach to the resource share itself. It doesn't attach the tags to the resources associated with the resource share.",
    ),
  ),
  'allowExternalPrincipals?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether principals outside your organization in Organizations can be associated with a resource share. A value of <code>true</code> lets you share with individual Amazon Web Services accounts that are <i>not</i> in your organization. A value of <code>false</code> only has meaning if your account is a member of an Amazon Web Services Organization. The default value is <code>true</code>.',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
    ),
  ),
  'permissionArns?': type(PermissionArnListSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the RAM permission to associate with the resource share. If you do not specify an ARN for the permission, RAM automatically attaches the default version of the permission for each resource type. You can associate only one permission with each resource type included in the resource share.',
    ),
  ),
})

export type CreateResourceShareRequest = typeof CreateResourceShareRequestSchema.infer

export const DeletePermissionRequestSchema = type({})

export type DeletePermissionRequest = typeof DeletePermissionRequestSchema.infer

export const DeletePermissionVersionRequestSchema = type({})

export type DeletePermissionVersionRequest = typeof DeletePermissionVersionRequestSchema.infer

export const DeleteResourceShareRequestSchema = type({})

export type DeleteResourceShareRequest = typeof DeleteResourceShareRequestSchema.infer

export const DisassociateResourceSharePermissionRequestSchema = type({
  resourceShareArn: type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove the managed permission from.',
    ),
  ),
  permissionArn: type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission to disassociate from the resource share. Changes to permissions take effect immediately.',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
    ),
  ),
})

export type DisassociateResourceSharePermissionRequest =
  typeof DisassociateResourceSharePermissionRequestSchema.infer

export const DisassociateResourceShareRequestSchema = type({
  resourceShareArn: type(StringSchema).and(
    type('unknown').describe(
      'Specifies <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove resources or principals from.',
    ),
  ),
  'resourceArns?': type(ResourceArnListSchema).and(
    type('unknown').describe(
      'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> for one or more resources that you want to remove from the resource share. After the operation runs, these resources are no longer shared with principals associated with the resource share.',
    ),
  ),
  'principals?': type(PrincipalArnOrIdListSchema).and(
    type('unknown').describe(
      '<p>Specifies a list of one or more principals that no longer are to have access to the resources in this resource share.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
    ),
  ),
})

export type DisassociateResourceShareRequest = typeof DisassociateResourceShareRequestSchema.infer

export const EnableSharingWithAwsOrganizationRequestSchema = type({})

export type EnableSharingWithAwsOrganizationRequest =
  typeof EnableSharingWithAwsOrganizationRequestSchema.infer

export const GetPermissionRequestSchema = type({
  permissionArn: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the permission whose contents you want to retrieve. To find the ARN for a permission, use either the <a>ListPermissions</a> operation or go to the <a href="https://console.aws.amazon.com/ram/home#Permissions:">Permissions library</a> page in the RAM console and then choose the name of the permission. The ARN is displayed on the detail page.',
    ),
  ),
  'permissionVersion?': type(IntegerSchema).and(
    type('unknown').describe(
      "<p>Specifies the version number of the RAM permission to retrieve. If you don't specify this parameter, the operation retrieves the default version.</p> <p>To see the list of available versions, use <a>ListPermissionVersions</a>.</p>",
    ),
  ),
})

export type GetPermissionRequest = typeof GetPermissionRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 500')

export type MaxResults = typeof MaxResultsSchema.infer

export const GetResourcePoliciesRequestSchema = type({
  resourceArns: type(ResourceArnListSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources whose policies you want to retrieve.',
    ),
  ),
  'principal?': type(StringSchema).and(type('unknown').describe('Specifies the principal.')),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type GetResourcePoliciesRequest = typeof GetResourcePoliciesRequestSchema.infer

export const ResourceShareArnListSchema = type(StringSchema).array()

export type ResourceShareArnList = typeof ResourceShareArnListSchema.infer

export const GetResourceShareAssociationsRequestSchema = type({
  associationType: type(ResourceShareAssociationTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether you want to retrieve the associations that involve a specified resource or principal.</p> <ul> <li> <p> <code>PRINCIPAL</code> – list the principals whose associations you want to see.</p> </li> <li> <p> <code>RESOURCE</code> – list the resources whose associations you want to see.</p> </li> </ul>',
    ),
  ),
  'resourceShareArns?': type(ResourceShareArnListSchema).and(
    type('unknown').describe(
      'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share whose associations you want to retrieve.',
    ),
  ),
  'resourceArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource whose resource shares you want to retrieve.</p> <p>You cannot specify this parameter if the association type is <code>PRINCIPAL</code>.</p>',
    ),
  ),
  'principal?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the ID of the principal whose resource shares you want to retrieve. This can be an Amazon Web Services account ID, an organization ID, an organizational unit ID, or the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an individual IAM user or role.</p> <p>You cannot specify this parameter if the association type is <code>RESOURCE</code>.</p>',
    ),
  ),
  'associationStatus?': type(ResourceShareAssociationStatusSchema).and(
    type('unknown').describe(
      'Specifies that you want to retrieve only associations that have this status.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type GetResourceShareAssociationsRequest =
  typeof GetResourceShareAssociationsRequestSchema.infer

export const ResourceShareInvitationArnListSchema = type(StringSchema).array()

export type ResourceShareInvitationArnList = typeof ResourceShareInvitationArnListSchema.infer

export const GetResourceShareInvitationsRequestSchema = type({
  'resourceShareInvitationArns?': type(ResourceShareInvitationArnListSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share invitations you want information about.',
    ),
  ),
  'resourceShareArns?': type(ResourceShareArnListSchema).and(
    type('unknown').describe(
      'Specifies that you want details about invitations only for the resource shares described by this list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> ',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type GetResourceShareInvitationsRequest =
  typeof GetResourceShareInvitationsRequestSchema.infer

export const ResourceOwnerSchema = type("'SELF' | 'OTHER-ACCOUNTS'")

export type ResourceOwner = typeof ResourceOwnerSchema.infer

export const TagFiltersSchema = type(TagFilterSchema).array()

export type TagFilters = typeof TagFiltersSchema.infer

export const GetResourceSharesRequestSchema = type({
  'resourceShareArns?': type(ResourceShareArnListSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of individual resource shares that you want information about.',
    ),
  ),
  'resourceShareStatus?': type(ResourceShareStatusSchema).and(
    type('unknown').describe(
      'Specifies that you want to retrieve details of only those resource shares that have this status.',
    ),
  ),
  resourceOwner: type(ResourceOwnerSchema).and(
    type('unknown').describe(
      '<p>Specifies that you want to retrieve details of only those resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resource shares that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resource shares that other accounts share with your account</p> </li> </ul>',
    ),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of an individual resource share that you want to retrieve details about.',
    ),
  ),
  'tagFilters?': type(TagFiltersSchema).and(
    type('unknown').describe(
      'Specifies that you want to retrieve details of only those resource shares that match the specified tag keys and values.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
  'permissionArn?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies that you want to retrieve details of only those resource shares that use the managed permission with this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
    ),
  ),
  'permissionVersion?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies that you want to retrieve details for only those resource shares that use the specified version of the managed permission.',
    ),
  ),
})

export type GetResourceSharesRequest = typeof GetResourceSharesRequestSchema.infer

export const ResourceRegionScopeFilterSchema = type("'ALL' | 'REGIONAL' | 'GLOBAL'")

export type ResourceRegionScopeFilter = typeof ResourceRegionScopeFilterSchema.infer

export const ListPendingInvitationResourcesRequestSchema = type({
  resourceShareInvitationArn: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation. You can use <a>GetResourceShareInvitations</a> to find the ARN of the invitation.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
  'resourceRegionScope?': type(ResourceRegionScopeFilterSchema).and(
    type('unknown').describe(
      '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
    ),
  ),
})

export type ListPendingInvitationResourcesRequest =
  typeof ListPendingInvitationResourcesRequestSchema.infer

export const ListPermissionAssociationsRequestSchema = type({
  'permissionArn?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission.',
    ),
  ),
  'permissionVersion?': type(IntegerSchema).and(
    type('unknown').describe(
      "Specifies that you want to list only those associations with resource shares that use this version of the managed permission. If you don't provide a value for this parameter, then the operation returns information about associations with resource shares that use any version of the managed permission.",
    ),
  ),
  'associationStatus?': type(ResourceShareAssociationStatusSchema).and(
    type('unknown').describe(
      'Specifies that you want to list only those associations with resource shares that match this status.',
    ),
  ),
  'resourceType?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies that you want to list only those associations with resource shares that include at least one resource of this resource type.',
    ),
  ),
  'featureSet?': type(PermissionFeatureSetSchema).and(
    type('unknown').describe(
      'Specifies that you want to list only those associations with resource shares that have a <code>featureSet</code> with this value.',
    ),
  ),
  'defaultVersion?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>When <code>true</code>, specifies that you want to list only those associations with resource shares that use the default version of the specified managed permission.</p> <p>When <code>false</code> (the default value), lists associations with resource shares that use any version of the specified managed permission.</p>',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListPermissionAssociationsRequest = typeof ListPermissionAssociationsRequestSchema.infer

export const ListPermissionVersionsRequestSchema = type({
  permissionArn: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission whose versions you want to list. You can use the <code>permissionVersion</code> parameter on the <a>AssociateResourceSharePermission</a> operation to specify a non-default version to attach.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListPermissionVersionsRequest = typeof ListPermissionVersionsRequestSchema.infer

export const PermissionTypeFilterSchema = type("'ALL' | 'AWS_MANAGED' | 'CUSTOMER_MANAGED'")

export type PermissionTypeFilter = typeof PermissionTypeFilterSchema.infer

export const ListPermissionsRequestSchema = type({
  'resourceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies that you want to list only those permissions that apply to the specified resource type. This parameter is not case sensitive.</p> <p>For example, to list only permissions that apply to Amazon EC2 subnets, specify <code>ec2:subnet</code>. You can use the <a>ListResourceTypes</a> operation to get the specific string required.</p>',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
  'permissionType?': type(PermissionTypeFilterSchema).and(
    type('unknown').describe(
      "<p>Specifies that you want to list only permissions of this type:</p> <ul> <li> <p> <code>AWS</code> – returns only Amazon Web Services managed permissions.</p> </li> <li> <p> <code>LOCAL</code> – returns only customer managed permissions</p> </li> <li> <p> <code>ALL</code> – returns both Amazon Web Services managed permissions and customer managed permissions.</p> </li> </ul> <p>If you don't specify this parameter, the default is <code>All</code>.</p>",
    ),
  ),
})

export type ListPermissionsRequest = typeof ListPermissionsRequestSchema.infer

export const ListPrincipalsRequestSchema = type({
  resourceOwner: type(ResourceOwnerSchema).and(
    type('unknown').describe(
      '<p>Specifies that you want to list information for only resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – principals that your account is sharing resources with</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – principals that are sharing resources with your account</p> </li> </ul>',
    ),
  ),
  'resourceArn?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies that you want to list principal information for the resource share with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
    ),
  ),
  'principals?': type(PrincipalArnOrIdListSchema).and(
    type('unknown').describe(
      '<p>Specifies that you want to list information for only the listed principals.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
    ),
  ),
  'resourceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies that you want to list information for only principals associated with resource shares that include the specified resource type.</p> <p>For a list of valid values, query the <a>ListResourceTypes</a> operation.</p>',
    ),
  ),
  'resourceShareArns?': type(ResourceShareArnListSchema).and(
    type('unknown').describe(
      'Specifies that you want to list information for only principals associated with the resource shares specified by a list the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListPrincipalsRequest = typeof ListPrincipalsRequestSchema.infer

export const ReplacePermissionAssociationsWorkIdListSchema = type(StringSchema).array()

export type ReplacePermissionAssociationsWorkIdList =
  typeof ReplacePermissionAssociationsWorkIdListSchema.infer

export const ListReplacePermissionAssociationsWorkRequestSchema = type({
  'workIds?': type(ReplacePermissionAssociationsWorkIdListSchema).and(
    type('unknown').describe(
      'A list of IDs. These values come from the <code>id</code>field of the <code>replacePermissionAssociationsWork</code>structure returned by the <a>ReplacePermissionAssociations</a> operation. ',
    ),
  ),
  'status?': type(ReplacePermissionAssociationsWorkStatusSchema).and(
    type('unknown').describe(
      'Specifies that you want to see only the details about requests with a status that matches this value.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListReplacePermissionAssociationsWorkRequest =
  typeof ListReplacePermissionAssociationsWorkRequestSchema.infer

export const ListResourceSharePermissionsRequestSchema = type({
  resourceShareArn: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share for which you want to retrieve the associated permissions.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListResourceSharePermissionsRequest =
  typeof ListResourceSharePermissionsRequestSchema.infer

export const ListResourceTypesRequestSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
  'resourceRegionScope?': type(ResourceRegionScopeFilterSchema).and(
    type('unknown').describe(
      '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
    ),
  ),
})

export type ListResourceTypesRequest = typeof ListResourceTypesRequestSchema.infer

export const ListResourcesRequestSchema = type({
  resourceOwner: type(ResourceOwnerSchema).and(
    type('unknown').describe(
      '<p>Specifies that you want to list only the resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resources that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resources that other accounts share with your account</p> </li> </ul>',
    ),
  ),
  'principal?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies that you want to list only the resource shares that are associated with the specified principal.',
    ),
  ),
  'resourceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies that you want to list only the resource shares that include resources of the specified resource type.</p> <p>For valid values, query the <a>ListResourceTypes</a> operation.</p>',
    ),
  ),
  'resourceArns?': type(ResourceArnListSchema).and(
    type('unknown').describe(
      'Specifies that you want to list only the resource shares that include resources with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
    ),
  ),
  'resourceShareArns?': type(ResourceShareArnListSchema).and(
    type('unknown').describe(
      'Specifies that you want to list only resources in the resource shares identified by the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
  'resourceRegionScope?': type(ResourceRegionScopeFilterSchema).and(
    type('unknown').describe(
      '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
    ),
  ),
})

export type ListResourcesRequest = typeof ListResourcesRequestSchema.infer

export const PromotePermissionCreatedFromPolicyRequestSchema = type({
  permissionArn: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the <code>CREATED_FROM_POLICY</code> permission that you want to promote. You can get this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> by calling the <a>ListResourceSharePermissions</a> operation.',
    ),
  ),
  name: type(StringSchema).and(
    type('unknown').describe('Specifies a name for the promoted customer managed permission.'),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
    ),
  ),
})

export type PromotePermissionCreatedFromPolicyRequest =
  typeof PromotePermissionCreatedFromPolicyRequestSchema.infer

export const PromoteResourceShareCreatedFromPolicyRequestSchema = type({})

export type PromoteResourceShareCreatedFromPolicyRequest =
  typeof PromoteResourceShareCreatedFromPolicyRequestSchema.infer

export const RejectResourceShareInvitationRequestSchema = type({
  resourceShareInvitationArn: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to reject.',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
    ),
  ),
})

export type RejectResourceShareInvitationRequest =
  typeof RejectResourceShareInvitationRequestSchema.infer

export const ReplacePermissionAssociationsRequestSchema = type({
  fromPermissionArn: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to replace.',
    ),
  ),
  'fromPermissionVersion?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies that you want to updated the permissions for only those resource shares that use the specified version of the managed permission.',
    ),
  ),
  toPermissionArn: type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the ARN of the managed permission that you want to associate with resource shares in place of the one specified by <code>fromPerssionArn</code> and <code>fromPermissionVersion</code>.</p> <p>The operation always associates the version that is currently the default for the specified managed permission.</p>',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
    ),
  ),
})

export type ReplacePermissionAssociationsRequest =
  typeof ReplacePermissionAssociationsRequestSchema.infer

export const SetDefaultPermissionVersionRequestSchema = type({
  permissionArn: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the customer managed permission whose default version you want to change.',
    ),
  ),
  permissionVersion: type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the version number that you want to designate as the default for customer managed permission. To see a list of all available version numbers, use <a>ListPermissionVersions</a>.',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
    ),
  ),
})

export type SetDefaultPermissionVersionRequest =
  typeof SetDefaultPermissionVersionRequestSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  'resourceShareArn?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add tags to. You must specify <i>either</i> <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
    ),
  ),
  tags: type(TagListSchema).and(
    type('unknown').describe(
      'A list of one or more tag key and value pairs. The tag key must be present and not be an empty string. The tag value must be present but can be an empty string.',
    ),
  ),
  'resourceArn?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to add tags to. You must specify <i>either</i> <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({
  'resourceShareArn?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove tags from. The tags are removed from the resource share, not the resources in the resource share. You must specify either <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
    ),
  ),
  tagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('Specifies a list of one or more tag keys that you want to remove.'),
  ),
  'resourceArn?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to remove tags from. You must specify either <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
    ),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateResourceShareRequestSchema = type({
  resourceShareArn: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to modify.',
    ),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe(
      'If specified, the new name that you want to attach to the resource share.',
    ),
  ),
  'allowExternalPrincipals?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether principals outside your organization in Organizations can be associated with a resource share.',
    ),
  ),
  'clientToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
    ),
  ),
})

export type UpdateResourceShareRequest = typeof UpdateResourceShareRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postAcceptresourceshareinvitationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      resourceShareInvitationArn: type('string').describe(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to accept.',
      ),
      'clientToken?': type('string').describe(
        '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': AcceptResourceShareInvitationResponseSchema['~standard'] },
})

export const postAssociateresourceshareHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      resourceShareArn: type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add principals or resources to.',
      ),
      'resourceArns?': type(StringSchema)
        .array()
        .describe(
          'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources that you want to share. This can be <code>null</code> if you want to add only principals.',
        ),
      'principals?': type(StringSchema)
        .array()
        .describe(
          '<p>Specifies a list of principals to whom you want to the resource share. This can be <code>null</code> if you want to add only resources.</p> <p>What the principals can do with the resources in the share is determined by the RAM permissions that you associate with the resource share. See <a>AssociateResourceSharePermission</a>.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        ),
      'clientToken?': type('string').describe(
        '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': AssociateResourceShareResponseSchema['~standard'] },
})

export const postAssociateresourcesharepermissionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      resourceShareArn: type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share to which you want to add or replace permissions.',
      ),
      permissionArn: type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission to associate with the resource share. To find the ARN for a permission, use either the <a>ListPermissions</a> operation or go to the <a href="https://console.aws.amazon.com/ram/home#Permissions:">Permissions library</a> page in the RAM console and then choose the name of the permission. The ARN is displayed on the detail page.',
      ),
      'replace?': type('boolean').describe(
        "<p>Specifies whether the specified permission should replace the existing permission associated with the resource share. Use <code>true</code> to replace the current permissions. Use <code>false</code> to add the permission to a resource share that currently doesn't have a permission. The default value is <code>false</code>.</p> <note> <p>A resource share can have only one permission per resource type. If a resource share already has a permission for the specified resource type and you don't set <code>replace</code> to <code>true</code> then the operation returns an error. This helps prevent accidental overwriting of a permission.</p> </note>",
      ),
      'clientToken?': type('string').describe(
        '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      ),
      'permissionVersion?': type('number.integer').describe(
        "<p>Specifies the version of the RAM permission to associate with the resource share. You can specify <i>only</i> the version that is currently set as the default version for the permission. If you also set the <code>replace</code> pararameter to <code>true</code>, then this operation updates an outdated version of the permission to the current default version.</p> <note> <p>You don't need to specify this parameter because the default behavior is to use the version that is currently set as the default version for the permission. This parameter is supported for backwards compatibility.</p> </note>",
      ),
    })['~standard'],
  },
  response: { '~standard': AssociateResourceSharePermissionResponseSchema['~standard'] },
})

export const postCreatepermissionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .and(/[\w.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe(
          'Specifies the name of the customer managed permission. The name must be unique within the Amazon Web Services Region.',
        ),
      resourceType: type('string').describe(
        '<p>Specifies the name of the resource type that this customer managed permission applies to.</p> <p>The format is <code> <i>&lt;service-code&gt;</i>:<i>&lt;resource-type&gt;</i> </code> and is not case sensitive. For example, to specify an Amazon EC2 Subnet, you can use the string <code>ec2:subnet</code>. To see the list of valid values for this parameter, query the <a>ListResourceTypes</a> operation.</p>',
      ),
      policyTemplate: type('string').describe(
        '<p>A string in JSON format string that contains the following elements of a resource-based policy:</p> <ul> <li> <p> <b>Effect</b>: must be set to <code>ALLOW</code>.</p> </li> <li> <p> <b>Action</b>: specifies the actions that are allowed by this customer managed permission. The list must contain only actions that are supported by the specified resource type. For a list of all actions supported by each resource type, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> <li> <p> <b>Condition</b>: (optional) specifies conditional parameters that must evaluate to true when a user attempts an action for that action to be allowed. For more information about the Condition element, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM policies: Condition element</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> </ul> <p>This template can\'t include either the <code>Resource</code> or <code>Principal</code> elements. Those are both filled in by RAM when it instantiates the resource-based policy on each resource shared using this managed permission. The <code>Resource</code> comes from the ARN of the specific resource that you are sharing. The <code>Principal</code> comes from the list of identities added to the resource share.</p>',
      ),
      'clientToken?': type('string').describe(
        '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      ),
      'tags?': type(TagSchema)
        .array()
        .describe(
          'Specifies a list of one or more tag key and value pairs to attach to the permission.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreatePermissionResponseSchema['~standard'] },
})

export const postCreatepermissionversionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      permissionArn: type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the customer managed permission you\'re creating a new version for.',
      ),
      policyTemplate: type('string').describe(
        '<p>A string in JSON format string that contains the following elements of a resource-based policy:</p> <ul> <li> <p> <b>Effect</b>: must be set to <code>ALLOW</code>.</p> </li> <li> <p> <b>Action</b>: specifies the actions that are allowed by this customer managed permission. The list must contain only actions that are supported by the specified resource type. For a list of all actions supported by each resource type, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> <li> <p> <b>Condition</b>: (optional) specifies conditional parameters that must evaluate to true when a user attempts an action for that action to be allowed. For more information about the Condition element, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM policies: Condition element</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> </ul> <p>This template can\'t include either the <code>Resource</code> or <code>Principal</code> elements. Those are both filled in by RAM when it instantiates the resource-based policy on each resource shared using this managed permission. The <code>Resource</code> comes from the ARN of the specific resource that you are sharing. The <code>Principal</code> comes from the list of identities added to the resource share.</p>',
      ),
      'clientToken?': type('string').describe(
        '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': CreatePermissionVersionResponseSchema['~standard'] },
})

export const postCreateresourceshareHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string').describe('Specifies the name of the resource share.'),
      'resourceArns?': type(StringSchema)
        .array()
        .describe(
          'Specifies a list of one or more ARNs of the resources to associate with the resource share.',
        ),
      'principals?': type(StringSchema)
        .array()
        .describe(
          '<p>Specifies a list of one or more principals to associate with the resource share.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        ),
      'tags?': type(TagSchema)
        .array()
        .describe(
          "Specifies one or more tags to attach to the resource share itself. It doesn't attach the tags to the resources associated with the resource share.",
        ),
      'allowExternalPrincipals?': type('boolean').describe(
        'Specifies whether principals outside your organization in Organizations can be associated with a resource share. A value of <code>true</code> lets you share with individual Amazon Web Services accounts that are <i>not</i> in your organization. A value of <code>false</code> only has meaning if your account is a member of an Amazon Web Services Organization. The default value is <code>true</code>.',
      ),
      'clientToken?': type('string').describe(
        '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      ),
      'permissionArns?': type(StringSchema)
        .array()
        .describe(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the RAM permission to associate with the resource share. If you do not specify an ARN for the permission, RAM automatically attaches the default version of the permission for each resource type. You can associate only one permission with each resource type included in the resource share.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateResourceShareResponseSchema['~standard'] },
})

export const deleteDeletepermissionPermissionArnHandler = defineHandler({
  query: { '~standard': type({ permissionArn: 'string', 'clientToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeletePermissionResponseSchema['~standard'] },
})

export const deleteDeletepermissionversionPermissionArnPermissionVersionHandler = defineHandler({
  query: {
    '~standard': type({
      permissionArn: 'string',
      permissionVersion: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'clientToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeletePermissionVersionResponseSchema['~standard'] },
})

export const deleteDeleteresourceshareResourceShareArnHandler = defineHandler({
  query: {
    '~standard': type({ resourceShareArn: 'string', 'clientToken?': 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteResourceShareResponseSchema['~standard'] },
})

export const postDisassociateresourceshareHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      resourceShareArn: type('string').describe(
        'Specifies <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove resources or principals from.',
      ),
      'resourceArns?': type(StringSchema)
        .array()
        .describe(
          'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> for one or more resources that you want to remove from the resource share. After the operation runs, these resources are no longer shared with principals associated with the resource share.',
        ),
      'principals?': type(StringSchema)
        .array()
        .describe(
          '<p>Specifies a list of one or more principals that no longer are to have access to the resources in this resource share.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        ),
      'clientToken?': type('string').describe(
        '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': DisassociateResourceShareResponseSchema['~standard'] },
})

export const postDisassociateresourcesharepermissionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      resourceShareArn: type('string').describe(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove the managed permission from.',
      ),
      permissionArn: type('string').describe(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission to disassociate from the resource share. Changes to permissions take effect immediately.',
      ),
      'clientToken?': type('string').describe(
        '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': DisassociateResourceSharePermissionResponseSchema['~standard'] },
})

export const postEnablesharingwithawsorganizationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': EnableSharingWithAwsOrganizationResponseSchema['~standard'] },
})

export const postGetpermissionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      permissionArn: type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the permission whose contents you want to retrieve. To find the ARN for a permission, use either the <a>ListPermissions</a> operation or go to the <a href="https://console.aws.amazon.com/ram/home#Permissions:">Permissions library</a> page in the RAM console and then choose the name of the permission. The ARN is displayed on the detail page.',
      ),
      'permissionVersion?': type('number.integer').describe(
        "<p>Specifies the version number of the RAM permission to retrieve. If you don't specify this parameter, the operation retrieves the default version.</p> <p>To see the list of available versions, use <a>ListPermissionVersions</a>.</p>",
      ),
    })['~standard'],
  },
  response: { '~standard': GetPermissionResponseSchema['~standard'] },
})

export const postGetresourcepoliciesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      resourceArns: type(StringSchema)
        .array()
        .describe(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources whose policies you want to retrieve.',
        ),
      'principal?': type('string').describe('Specifies the principal.'),
      'nextToken?': type('string').describe(
        "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 500').describe(
        'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetResourcePoliciesResponseSchema['~standard'] },
})

export const postGetresourceshareassociationsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      associationType: type("'PRINCIPAL' | 'RESOURCE'").describe(
        '<p>Specifies whether you want to retrieve the associations that involve a specified resource or principal.</p> <ul> <li> <p> <code>PRINCIPAL</code> – list the principals whose associations you want to see.</p> </li> <li> <p> <code>RESOURCE</code> – list the resources whose associations you want to see.</p> </li> </ul>',
      ),
      'resourceShareArns?': type(StringSchema)
        .array()
        .describe(
          'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share whose associations you want to retrieve.',
        ),
      'resourceArn?': type('string').describe(
        '<p>Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource whose resource shares you want to retrieve.</p> <p>You cannot specify this parameter if the association type is <code>PRINCIPAL</code>.</p>',
      ),
      'principal?': type('string').describe(
        '<p>Specifies the ID of the principal whose resource shares you want to retrieve. This can be an Amazon Web Services account ID, an organization ID, an organizational unit ID, or the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an individual IAM user or role.</p> <p>You cannot specify this parameter if the association type is <code>RESOURCE</code>.</p>',
      ),
      'associationStatus?': type(
        "'ASSOCIATING' | 'ASSOCIATED' | 'FAILED' | 'DISASSOCIATING' | 'DISASSOCIATED'",
      ).describe('Specifies that you want to retrieve only associations that have this status.'),
      'nextToken?': type('string').describe(
        "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 500').describe(
        'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetResourceShareAssociationsResponseSchema['~standard'] },
})

export const postGetresourceshareinvitationsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'resourceShareInvitationArns?': type(StringSchema)
        .array()
        .describe(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share invitations you want information about.',
        ),
      'resourceShareArns?': type(StringSchema)
        .array()
        .describe(
          'Specifies that you want details about invitations only for the resource shares described by this list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> ',
        ),
      'nextToken?': type('string').describe(
        "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 500').describe(
        'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetResourceShareInvitationsResponseSchema['~standard'] },
})

export const postGetresourcesharesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'resourceShareArns?': type(StringSchema)
        .array()
        .describe(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of individual resource shares that you want information about.',
        ),
      'resourceShareStatus?': type(
        "'PENDING' | 'ACTIVE' | 'FAILED' | 'DELETING' | 'DELETED'",
      ).describe(
        'Specifies that you want to retrieve details of only those resource shares that have this status.',
      ),
      resourceOwner: type("'SELF' | 'OTHER-ACCOUNTS'").describe(
        '<p>Specifies that you want to retrieve details of only those resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resource shares that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resource shares that other accounts share with your account</p> </li> </ul>',
      ),
      'name?': type('string').describe(
        'Specifies the name of an individual resource share that you want to retrieve details about.',
      ),
      'tagFilters?': type(TagFilterSchema)
        .array()
        .describe(
          'Specifies that you want to retrieve details of only those resource shares that match the specified tag keys and values.',
        ),
      'nextToken?': type('string').describe(
        "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 500').describe(
        'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      ),
      'permissionArn?': type('string').describe(
        'Specifies that you want to retrieve details of only those resource shares that use the managed permission with this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
      ),
      'permissionVersion?': type('number.integer').describe(
        'Specifies that you want to retrieve details for only those resource shares that use the specified version of the managed permission.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetResourceSharesResponseSchema['~standard'] },
})

export const postListpendinginvitationresourcesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      resourceShareInvitationArn: type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation. You can use <a>GetResourceShareInvitations</a> to find the ARN of the invitation.',
      ),
      'nextToken?': type('string').describe(
        "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 500').describe(
        'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      ),
      'resourceRegionScope?': type("'ALL' | 'REGIONAL' | 'GLOBAL'").describe(
        '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': ListPendingInvitationResourcesResponseSchema['~standard'] },
})

export const postListpermissionassociationsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'permissionArn?': type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission.',
      ),
      'permissionVersion?': type('number.integer').describe(
        "Specifies that you want to list only those associations with resource shares that use this version of the managed permission. If you don't provide a value for this parameter, then the operation returns information about associations with resource shares that use any version of the managed permission.",
      ),
      'associationStatus?': type(
        "'ASSOCIATING' | 'ASSOCIATED' | 'FAILED' | 'DISASSOCIATING' | 'DISASSOCIATED'",
      ).describe(
        'Specifies that you want to list only those associations with resource shares that match this status.',
      ),
      'resourceType?': type('string').describe(
        'Specifies that you want to list only those associations with resource shares that include at least one resource of this resource type.',
      ),
      'featureSet?': type("'CREATED_FROM_POLICY' | 'PROMOTING_TO_STANDARD' | 'STANDARD'").describe(
        'Specifies that you want to list only those associations with resource shares that have a <code>featureSet</code> with this value.',
      ),
      'defaultVersion?': type('boolean').describe(
        '<p>When <code>true</code>, specifies that you want to list only those associations with resource shares that use the default version of the specified managed permission.</p> <p>When <code>false</code> (the default value), lists associations with resource shares that use any version of the specified managed permission.</p>',
      ),
      'nextToken?': type('string').describe(
        "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 500').describe(
        'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListPermissionAssociationsResponseSchema['~standard'] },
})

export const postListpermissionversionsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      permissionArn: type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission whose versions you want to list. You can use the <code>permissionVersion</code> parameter on the <a>AssociateResourceSharePermission</a> operation to specify a non-default version to attach.',
      ),
      'nextToken?': type('string').describe(
        "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 500').describe(
        'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListPermissionVersionsResponseSchema['~standard'] },
})

export const postListpermissionsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'resourceType?': type('string').describe(
        '<p>Specifies that you want to list only those permissions that apply to the specified resource type. This parameter is not case sensitive.</p> <p>For example, to list only permissions that apply to Amazon EC2 subnets, specify <code>ec2:subnet</code>. You can use the <a>ListResourceTypes</a> operation to get the specific string required.</p>',
      ),
      'nextToken?': type('string').describe(
        "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 500').describe(
        'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      ),
      'permissionType?': type("'ALL' | 'AWS_MANAGED' | 'CUSTOMER_MANAGED'").describe(
        "<p>Specifies that you want to list only permissions of this type:</p> <ul> <li> <p> <code>AWS</code> – returns only Amazon Web Services managed permissions.</p> </li> <li> <p> <code>LOCAL</code> – returns only customer managed permissions</p> </li> <li> <p> <code>ALL</code> – returns both Amazon Web Services managed permissions and customer managed permissions.</p> </li> </ul> <p>If you don't specify this parameter, the default is <code>All</code>.</p>",
      ),
    })['~standard'],
  },
  response: { '~standard': ListPermissionsResponseSchema['~standard'] },
})

export const postListprincipalsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      resourceOwner: type("'SELF' | 'OTHER-ACCOUNTS'").describe(
        '<p>Specifies that you want to list information for only resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – principals that your account is sharing resources with</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – principals that are sharing resources with your account</p> </li> </ul>',
      ),
      'resourceArn?': type('string').describe(
        'Specifies that you want to list principal information for the resource share with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
      ),
      'principals?': type(StringSchema)
        .array()
        .describe(
          '<p>Specifies that you want to list information for only the listed principals.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        ),
      'resourceType?': type('string').describe(
        '<p>Specifies that you want to list information for only principals associated with resource shares that include the specified resource type.</p> <p>For a list of valid values, query the <a>ListResourceTypes</a> operation.</p>',
      ),
      'resourceShareArns?': type(StringSchema)
        .array()
        .describe(
          'Specifies that you want to list information for only principals associated with the resource shares specified by a list the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
        ),
      'nextToken?': type('string').describe(
        "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 500').describe(
        'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListPrincipalsResponseSchema['~standard'] },
})

export const postListreplacepermissionassociationsworkHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'workIds?': type(StringSchema)
        .array()
        .describe(
          'A list of IDs. These values come from the <code>id</code>field of the <code>replacePermissionAssociationsWork</code>structure returned by the <a>ReplacePermissionAssociations</a> operation. ',
        ),
      'status?': type("'IN_PROGRESS' | 'COMPLETED' | 'FAILED'").describe(
        'Specifies that you want to see only the details about requests with a status that matches this value.',
      ),
      'nextToken?': type('string').describe(
        "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 500').describe(
        'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListReplacePermissionAssociationsWorkResponseSchema['~standard'] },
})

export const postListresourcesharepermissionsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      resourceShareArn: type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share for which you want to retrieve the associated permissions.',
      ),
      'nextToken?': type('string').describe(
        "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 500').describe(
        'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListResourceSharePermissionsResponseSchema['~standard'] },
})

export const postListresourcetypesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'nextToken?': type('string').describe(
        "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 500').describe(
        'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      ),
      'resourceRegionScope?': type("'ALL' | 'REGIONAL' | 'GLOBAL'").describe(
        '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': ListResourceTypesResponseSchema['~standard'] },
})

export const postListresourcesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      resourceOwner: type("'SELF' | 'OTHER-ACCOUNTS'").describe(
        '<p>Specifies that you want to list only the resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resources that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resources that other accounts share with your account</p> </li> </ul>',
      ),
      'principal?': type('string').describe(
        'Specifies that you want to list only the resource shares that are associated with the specified principal.',
      ),
      'resourceType?': type('string').describe(
        '<p>Specifies that you want to list only the resource shares that include resources of the specified resource type.</p> <p>For valid values, query the <a>ListResourceTypes</a> operation.</p>',
      ),
      'resourceArns?': type(StringSchema)
        .array()
        .describe(
          'Specifies that you want to list only the resource shares that include resources with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
        ),
      'resourceShareArns?': type(StringSchema)
        .array()
        .describe(
          'Specifies that you want to list only resources in the resource shares identified by the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
        ),
      'nextToken?': type('string').describe(
        "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 500').describe(
        'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      ),
      'resourceRegionScope?': type("'ALL' | 'REGIONAL' | 'GLOBAL'").describe(
        '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': ListResourcesResponseSchema['~standard'] },
})

export const postPromotepermissioncreatedfrompolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      permissionArn: type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the <code>CREATED_FROM_POLICY</code> permission that you want to promote. You can get this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> by calling the <a>ListResourceSharePermissions</a> operation.',
      ),
      name: type('string').describe(
        'Specifies a name for the promoted customer managed permission.',
      ),
      'clientToken?': type('string').describe(
        '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': PromotePermissionCreatedFromPolicyResponseSchema['~standard'] },
})

export const postPromoteresourcesharecreatedfrompolicyResourceShareArnHandler = defineHandler({
  query: { '~standard': type({ resourceShareArn: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': PromoteResourceShareCreatedFromPolicyResponseSchema['~standard'] },
})

export const postRejectresourceshareinvitationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      resourceShareInvitationArn: type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to reject.',
      ),
      'clientToken?': type('string').describe(
        '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': RejectResourceShareInvitationResponseSchema['~standard'] },
})

export const postReplacepermissionassociationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      fromPermissionArn: type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to replace.',
      ),
      'fromPermissionVersion?': type('number.integer').describe(
        'Specifies that you want to updated the permissions for only those resource shares that use the specified version of the managed permission.',
      ),
      toPermissionArn: type('string').describe(
        '<p>Specifies the ARN of the managed permission that you want to associate with resource shares in place of the one specified by <code>fromPerssionArn</code> and <code>fromPermissionVersion</code>.</p> <p>The operation always associates the version that is currently the default for the specified managed permission.</p>',
      ),
      'clientToken?': type('string').describe(
        '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': ReplacePermissionAssociationsResponseSchema['~standard'] },
})

export const postSetdefaultpermissionversionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      permissionArn: type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the customer managed permission whose default version you want to change.',
      ),
      permissionVersion: type('number.integer').describe(
        'Specifies the version number that you want to designate as the default for customer managed permission. To see a list of all available version numbers, use <a>ListPermissionVersions</a>.',
      ),
      'clientToken?': type('string').describe(
        '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': SetDefaultPermissionVersionResponseSchema['~standard'] },
})

export const postTagresourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'resourceShareArn?': type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add tags to. You must specify <i>either</i> <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
      ),
      tags: type(TagSchema)
        .array()
        .describe(
          'A list of one or more tag key and value pairs. The tag key must be present and not be an empty string. The tag value must be present but can be an empty string.',
        ),
      'resourceArn?': type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to add tags to. You must specify <i>either</i> <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postUntagresourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'resourceShareArn?': type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove tags from. The tags are removed from the resource share, not the resources in the resource share. You must specify either <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
      ),
      tagKeys: type(TagKeySchema)
        .array()
        .describe('Specifies a list of one or more tag keys that you want to remove.'),
      'resourceArn?': type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to remove tags from. You must specify either <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
      ),
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postUpdateresourceshareHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      resourceShareArn: type('string').describe(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to modify.',
      ),
      'name?': type('string').describe(
        'If specified, the new name that you want to attach to the resource share.',
      ),
      'allowExternalPrincipals?': type('boolean').describe(
        'Specifies whether principals outside your organization in Organizations can be associated with a resource share.',
      ),
      'clientToken?': type('string').describe(
        '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateResourceShareResponseSchema['~standard'] },
})
