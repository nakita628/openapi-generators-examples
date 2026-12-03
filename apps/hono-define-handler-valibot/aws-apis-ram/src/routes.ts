import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const DateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const ResourceShareInvitationStatusSchema = v.picklist([
  'PENDING',
  'ACCEPTED',
  'REJECTED',
  'EXPIRED',
])

export type ResourceShareInvitationStatus = v.InferOutput<
  typeof ResourceShareInvitationStatusSchema
>

export const ResourceShareAssociationTypeSchema = v.picklist(['PRINCIPAL', 'RESOURCE'])

export type ResourceShareAssociationType = v.InferOutput<typeof ResourceShareAssociationTypeSchema>

export const ResourceShareAssociationStatusSchema = v.picklist([
  'ASSOCIATING',
  'ASSOCIATED',
  'FAILED',
  'DISASSOCIATING',
  'DISASSOCIATED',
])

export type ResourceShareAssociationStatus = v.InferOutput<
  typeof ResourceShareAssociationStatusSchema
>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ResourceShareAssociationSchema = v.pipe(
  v.partial(
    v.object({
      resourceShareArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share.',
          ),
        ),
      ]),
      resourceShareName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the resource share.')),
      ]),
      associatedEntity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The associated entity. This can be either of the following:</p> <ul> <li> <p>For a resource association, this is the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource.</p> </li> <li> <p>For principal associations, this is one of the following:</p> <ul> <li> <p>The ID of an Amazon Web Services account</p> </li> <li> <p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations</p> </li> <li> <p>The ARN of an organizational unit (OU) in Organizations</p> </li> <li> <p>The ARN of an IAM role</p> </li> <li> <p>The ARN of an IAM user</p> </li> </ul> </li> </ul>',
          ),
        ),
      ]),
      associationType: v.intersect([
        ResourceShareAssociationTypeSchema,
        v.pipe(v.any(), v.description('The type of entity included in this association.')),
      ]),
      status: v.intersect([
        ResourceShareAssociationStatusSchema,
        v.pipe(v.any(), v.description('The current status of the association.')),
      ]),
      statusMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A message about the status of the association.')),
      ]),
      creationTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time when the association was created.')),
      ]),
      lastUpdatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time when the association was last updated.')),
      ]),
      external: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the principal belongs to the same organization in Organizations as the Amazon Web Services account that owns the resource share.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes an association between a resource share and either a principal or a resource.',
  ),
)

export type ResourceShareAssociation = v.InferOutput<typeof ResourceShareAssociationSchema>

export const ResourceShareAssociationListSchema = v.array(ResourceShareAssociationSchema)

export type ResourceShareAssociationList = v.InferOutput<typeof ResourceShareAssociationListSchema>

export const ResourceShareInvitationSchema = v.pipe(
  v.partial(
    v.object({
      resourceShareInvitationArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation.',
          ),
        ),
      ]),
      resourceShareName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the resource share.')),
      ]),
      resourceShareArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share',
          ),
        ),
      ]),
      senderAccountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Amazon Web Services account that sent the invitation.'),
        ),
      ]),
      receiverAccountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Amazon Web Services account that received the invitation.'),
        ),
      ]),
      invitationTimestamp: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time when the invitation was sent.')),
      ]),
      status: v.intersect([
        ResourceShareInvitationStatusSchema,
        v.pipe(v.any(), v.description('The current status of the invitation.')),
      ]),
      resourceShareAssociations: v.intersect([
        ResourceShareAssociationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'To view the resources associated with a pending resource share invitation, use <a>ListPendingInvitationResources</a>.This member has been deprecated. Use ListPendingInvitationResources.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      receiverArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the IAM user or role that received the invitation.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes an invitation for an Amazon Web Services account to join a resource share.',
  ),
)

export type ResourceShareInvitation = v.InferOutput<typeof ResourceShareInvitationSchema>

export const AcceptResourceShareInvitationResponseSchema = v.partial(
  v.object({
    resourceShareInvitation: v.intersect([
      ResourceShareInvitationSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains information about the specified invitation.'),
      ),
    ]),
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        ),
      ),
    ]),
  }),
)

export type AcceptResourceShareInvitationResponse = v.InferOutput<
  typeof AcceptResourceShareInvitationResponseSchema
>

export const MalformedArnExceptionSchema = v.any()

export type MalformedArnException = v.InferOutput<typeof MalformedArnExceptionSchema>

export const OperationNotPermittedExceptionSchema = v.any()

export type OperationNotPermittedException = v.InferOutput<
  typeof OperationNotPermittedExceptionSchema
>

export const ResourceShareInvitationArnNotFoundExceptionSchema = v.any()

export type ResourceShareInvitationArnNotFoundException = v.InferOutput<
  typeof ResourceShareInvitationArnNotFoundExceptionSchema
>

export const ResourceShareInvitationAlreadyAcceptedExceptionSchema = v.any()

export type ResourceShareInvitationAlreadyAcceptedException = v.InferOutput<
  typeof ResourceShareInvitationAlreadyAcceptedExceptionSchema
>

export const ResourceShareInvitationAlreadyRejectedExceptionSchema = v.any()

export type ResourceShareInvitationAlreadyRejectedException = v.InferOutput<
  typeof ResourceShareInvitationAlreadyRejectedExceptionSchema
>

export const ResourceShareInvitationExpiredExceptionSchema = v.any()

export type ResourceShareInvitationExpiredException = v.InferOutput<
  typeof ResourceShareInvitationExpiredExceptionSchema
>

export const ServerInternalExceptionSchema = v.any()

export type ServerInternalException = v.InferOutput<typeof ServerInternalExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const InvalidClientTokenExceptionSchema = v.any()

export type InvalidClientTokenException = v.InferOutput<typeof InvalidClientTokenExceptionSchema>

export const IdempotentParameterMismatchExceptionSchema = v.any()

export type IdempotentParameterMismatchException = v.InferOutput<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const AssociateResourceShareResponseSchema = v.partial(
  v.object({
    resourceShareAssociations: v.intersect([
      ResourceShareAssociationListSchema,
      v.pipe(
        v.any(),
        v.description('An array of objects that contain information about the associations.'),
      ),
    ]),
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        ),
      ),
    ]),
  }),
)

export type AssociateResourceShareResponse = v.InferOutput<
  typeof AssociateResourceShareResponseSchema
>

export const UnknownResourceExceptionSchema = v.any()

export type UnknownResourceException = v.InferOutput<typeof UnknownResourceExceptionSchema>

export const InvalidStateTransitionExceptionSchema = v.any()

export type InvalidStateTransitionException = v.InferOutput<
  typeof InvalidStateTransitionExceptionSchema
>

export const ResourceShareLimitExceededExceptionSchema = v.any()

export type ResourceShareLimitExceededException = v.InferOutput<
  typeof ResourceShareLimitExceededExceptionSchema
>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const AssociateResourceSharePermissionResponseSchema = v.partial(
  v.object({
    returnValue: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
        ),
      ),
    ]),
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        ),
      ),
    ]),
  }),
)

export type AssociateResourceSharePermissionResponse = v.InferOutput<
  typeof AssociateResourceSharePermissionResponseSchema
>

export const PermissionTypeSchema = v.picklist(['CUSTOMER_MANAGED', 'AWS_MANAGED'])

export type PermissionType = v.InferOutput<typeof PermissionTypeSchema>

export const PermissionFeatureSetSchema = v.picklist([
  'CREATED_FROM_POLICY',
  'PROMOTING_TO_STANDARD',
  'STANDARD',
])

export type PermissionFeatureSet = v.InferOutput<typeof PermissionFeatureSetSchema>

export const TagKeySchema = v.string()

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.string()

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The key, or name, attached to the tag. Every tag must have a key. Key names are case sensitive.',
          ),
        ),
      ]),
      value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string value attached to the tag. The value can be an empty string. Key values are case sensitive.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A structure containing a tag. A tag is metadata that you can attach to your resources to help organize and categorize them. You can also use them to help you secure your resources. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_tags.html">Controlling access to Amazon Web Services resources using tags</a>.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference Guide</i>.</p>',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const ResourceSharePermissionSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the permission you want information about.',
          ),
        ),
      ]),
      version: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The version of the permission associated with this resource share.'),
        ),
      ]),
      defaultVersion: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the version of the managed permission used by this resource share is the default version for this managed permission.',
          ),
        ),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of this managed permission.')),
      ]),
      resourceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of resource to which this permission applies. This takes the form of: <code>service-code</code>:<code>resource-code</code>, and is case-insensitive. For example, an Amazon EC2 Subnet would be represented by the string <code>ec2:subnet</code>.',
          ),
        ),
      ]),
      status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the permission.')),
      ]),
      creationTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time when the permission was created.')),
      ]),
      lastUpdatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time when the permission was last updated.')),
      ]),
      isResourceTypeDefault: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the managed permission associated with this resource share is the default managed permission for all resources of this resource type.',
          ),
        ),
      ]),
      permissionType: v.intersect([
        PermissionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of managed permission. This can be one of the following values:</p> <ul> <li> <p> <code>AWS_MANAGED</code> – Amazon Web Services created and manages this managed permission. You can associate it with your resource shares, but you can't modify it.</p> </li> <li> <p> <code>CUSTOMER_MANAGED</code> – You, or another principal in your account created this managed permission. You can associate it with your resource shares and create new versions that have different permissions.</p> </li> </ul>",
          ),
        ),
      ]),
      featureSet: v.intersect([
        PermissionFeatureSetSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates what features are available for this resource share. This parameter can have one of the following values:</p> <ul> <li> <p> <b>STANDARD</b> – A resource share that supports all functionality. These resource shares are visible to all principals you share the resource share with. You can modify these resource shares in RAM using the console or APIs. This resource share might have been created by RAM, or it might have been <b>CREATED_FROM_POLICY</b> and then promoted.</p> </li> <li> <p> <b>CREATED_FROM_POLICY</b> – The customer manually shared a resource by attaching a resource-based policy. That policy did not match any existing managed permissions, so RAM created this customer managed permission automatically on the customer's behalf based on the attached policy document. This type of resource share is visible only to the Amazon Web Services account that created it. You can't modify it in RAM unless you promote it. For more information, see <a>PromoteResourceShareCreatedFromPolicy</a>.</p> </li> <li> <p> <b>PROMOTING_TO_STANDARD</b> – This resource share was originally <code>CREATED_FROM_POLICY</code>, but the customer ran the <a>PromoteResourceShareCreatedFromPolicy</a> and that operation is still in progress. This value changes to <code>STANDARD</code> when complete.</p> </li> </ul>",
          ),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('A list of the tag key value pairs currently attached to the permission.'),
        ),
      ]),
    }),
  ),
  v.description('Information about an RAM permission.'),
)

export type ResourceSharePermissionSummary = v.InferOutput<
  typeof ResourceSharePermissionSummarySchema
>

export const CreatePermissionResponseSchema = v.partial(
  v.object({
    permission: v.intersect([
      ResourceSharePermissionSummarySchema,
      v.pipe(
        v.any(),
        v.description('A structure with information about this customer managed permission.'),
      ),
    ]),
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        ),
      ),
    ]),
  }),
)

export type CreatePermissionResponse = v.InferOutput<typeof CreatePermissionResponseSchema>

export const InvalidPolicyExceptionSchema = v.any()

export type InvalidPolicyException = v.InferOutput<typeof InvalidPolicyExceptionSchema>

export const PermissionAlreadyExistsExceptionSchema = v.any()

export type PermissionAlreadyExistsException = v.InferOutput<
  typeof PermissionAlreadyExistsExceptionSchema
>

export const MalformedPolicyTemplateExceptionSchema = v.any()

export type MalformedPolicyTemplateException = v.InferOutput<
  typeof MalformedPolicyTemplateExceptionSchema
>

export const PermissionLimitExceededExceptionSchema = v.any()

export type PermissionLimitExceededException = v.InferOutput<
  typeof PermissionLimitExceededExceptionSchema
>

export const PermissionStatusSchema = v.picklist([
  'ATTACHABLE',
  'UNATTACHABLE',
  'DELETING',
  'DELETED',
])

export type PermissionStatus = v.InferOutput<typeof PermissionStatusSchema>

export const ResourceSharePermissionDetailSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of this RAM managed permission.',
          ),
        ),
      ]),
      version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the permission described in this response.')),
      ]),
      defaultVersion: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the version of the permission represented in this response is the default version for this permission.',
          ),
        ),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of this permission.')),
      ]),
      resourceType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The resource type to which this permission applies.')),
      ]),
      permission: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The permission's effect and actions in JSON format. The <code>effect</code> indicates whether the specified actions are allowed or denied. The <code>actions</code> list the operations to which the principal is granted or denied access.",
          ),
        ),
      ]),
      creationTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time when the permission was created.')),
      ]),
      lastUpdatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time when the permission was last updated.')),
      ]),
      isResourceTypeDefault: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the version of the permission represented in this response is the default version for all resources of this resource type.',
          ),
        ),
      ]),
      permissionType: v.intersect([
        PermissionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of managed permission. This can be one of the following values:</p> <ul> <li> <p> <code>AWS_MANAGED</code> – Amazon Web Services created and manages this managed permission. You can associate it with your resource shares, but you can't modify it.</p> </li> <li> <p> <code>CUSTOMER_MANAGED</code> – You, or another principal in your account created this managed permission. You can associate it with your resource shares and create new versions that have different permissions.</p> </li> </ul>",
          ),
        ),
      ]),
      featureSet: v.intersect([
        PermissionFeatureSetSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates what features are available for this resource share. This parameter can have one of the following values:</p> <ul> <li> <p> <b>STANDARD</b> – A resource share that supports all functionality. These resource shares are visible to all principals you share the resource share with. You can modify these resource shares in RAM using the console or APIs. This resource share might have been created by RAM, or it might have been <b>CREATED_FROM_POLICY</b> and then promoted.</p> </li> <li> <p> <b>CREATED_FROM_POLICY</b> – The customer manually shared a resource by attaching a resource-based policy. That policy did not match any existing managed permissions, so RAM created this customer managed permission automatically on the customer's behalf based on the attached policy document. This type of resource share is visible only to the Amazon Web Services account that created it. You can't modify it in RAM unless you promote it. For more information, see <a>PromoteResourceShareCreatedFromPolicy</a>.</p> </li> <li> <p> <b>PROMOTING_TO_STANDARD</b> – This resource share was originally <code>CREATED_FROM_POLICY</code>, but the customer ran the <a>PromoteResourceShareCreatedFromPolicy</a> and that operation is still in progress. This value changes to <code>STANDARD</code> when complete.</p> </li> </ul>",
          ),
        ),
      ]),
      status: v.intersect([
        PermissionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The current status of the association between the permission and the resource share. The following are the possible values:</p> <ul> <li> <p> <code>ATTACHABLE</code> – This permission or version can be associated with resource shares.</p> </li> <li> <p> <code>UNATTACHABLE</code> – This permission or version can't currently be associated with resource shares.</p> </li> <li> <p> <code>DELETING</code> – This permission or version is in the process of being deleted.</p> </li> <li> <p> <code>DELETED</code> – This permission or version is deleted.</p> </li> </ul>",
          ),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('The tag key and value pairs attached to the resource share.'),
        ),
      ]),
    }),
  ),
  v.description('Information about a RAM managed permission.'),
)

export type ResourceSharePermissionDetail = v.InferOutput<
  typeof ResourceSharePermissionDetailSchema
>

export const CreatePermissionVersionResponseSchema = v.partial(
  v.object({
    permission: ResourceSharePermissionDetailSchema,
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        ),
      ),
    ]),
  }),
)

export type CreatePermissionVersionResponse = v.InferOutput<
  typeof CreatePermissionVersionResponseSchema
>

export const PermissionVersionsLimitExceededExceptionSchema = v.any()

export type PermissionVersionsLimitExceededException = v.InferOutput<
  typeof PermissionVersionsLimitExceededExceptionSchema
>

export const ResourceShareStatusSchema = v.picklist([
  'PENDING',
  'ACTIVE',
  'FAILED',
  'DELETING',
  'DELETED',
])

export type ResourceShareStatus = v.InferOutput<typeof ResourceShareStatusSchema>

export const ResourceShareFeatureSetSchema = v.picklist([
  'CREATED_FROM_POLICY',
  'PROMOTING_TO_STANDARD',
  'STANDARD',
])

export type ResourceShareFeatureSet = v.InferOutput<typeof ResourceShareFeatureSetSchema>

export const ResourceShareSchema = v.pipe(
  v.partial(
    v.object({
      resourceShareArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share',
          ),
        ),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the resource share.')),
      ]),
      owningAccountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Amazon Web Services account that owns the resource share.'),
        ),
      ]),
      allowExternalPrincipals: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether principals outside your organization in Organizations can be associated with a resource share.</p> <ul> <li> <p> <code>True</code> – the resource share can be shared with any Amazon Web Services account.</p> </li> <li> <p> <code>False</code> – the resource share can be shared with only accounts in the same organization as the account that owns the resource share.</p> </li> </ul>',
          ),
        ),
      ]),
      status: v.intersect([
        ResourceShareStatusSchema,
        v.pipe(v.any(), v.description('The current status of the resource share.')),
      ]),
      statusMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A message about the status of the resource share.')),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('The tag key and value pairs attached to the resource share.'),
        ),
      ]),
      creationTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time when the resource share was created.')),
      ]),
      lastUpdatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the resource share was last updated.'),
        ),
      ]),
      featureSet: v.intersect([
        ResourceShareFeatureSetSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates what features are available for this resource share. This parameter can have one of the following values:</p> <ul> <li> <p> <b>STANDARD</b> – A resource share that supports all functionality. These resource shares are visible to all principals you share the resource share with. You can modify these resource shares in RAM using the console or APIs. This resource share might have been created by RAM, or it might have been <b>CREATED_FROM_POLICY</b> and then promoted.</p> </li> <li> <p> <b>CREATED_FROM_POLICY</b> – The customer manually shared a resource by attaching a resource-based policy. That policy did not match any existing managed permissions, so RAM created this customer managed permission automatically on the customer's behalf based on the attached policy document. This type of resource share is visible only to the Amazon Web Services account that created it. You can't modify it in RAM unless you promote it. For more information, see <a>PromoteResourceShareCreatedFromPolicy</a>.</p> </li> <li> <p> <b>PROMOTING_TO_STANDARD</b> – This resource share was originally <code>CREATED_FROM_POLICY</code>, but the customer ran the <a>PromoteResourceShareCreatedFromPolicy</a> and that operation is still in progress. This value changes to <code>STANDARD</code> when complete.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a resource share in RAM.'),
)

export type ResourceShare = v.InferOutput<typeof ResourceShareSchema>

export const CreateResourceShareResponseSchema = v.partial(
  v.object({
    resourceShare: v.intersect([
      ResourceShareSchema,
      v.pipe(v.any(), v.description('An object with information about the new resource share.')),
    ]),
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        ),
      ),
    ]),
  }),
)

export type CreateResourceShareResponse = v.InferOutput<typeof CreateResourceShareResponseSchema>

export const TagPolicyViolationExceptionSchema = v.any()

export type TagPolicyViolationException = v.InferOutput<typeof TagPolicyViolationExceptionSchema>

export const DeletePermissionResponseSchema = v.partial(
  v.object({
    returnValue: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('A boolean that indicates whether the delete operations succeeded.'),
      ),
    ]),
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        ),
      ),
    ]),
    permissionStatus: v.intersect([
      PermissionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'This operation is performed asynchronously, and this response parameter indicates the current status.',
        ),
      ),
    ]),
  }),
)

export type DeletePermissionResponse = v.InferOutput<typeof DeletePermissionResponseSchema>

export const DeletePermissionVersionResponseSchema = v.partial(
  v.object({
    returnValue: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('A boolean value that indicates whether the operation is successful.'),
      ),
    ]),
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        ),
      ),
    ]),
    permissionStatus: v.intersect([
      PermissionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'This operation is performed asynchronously, and this response parameter indicates the current status.',
        ),
      ),
    ]),
  }),
)

export type DeletePermissionVersionResponse = v.InferOutput<
  typeof DeletePermissionVersionResponseSchema
>

export const DeleteResourceShareResponseSchema = v.partial(
  v.object({
    returnValue: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
        ),
      ),
    ]),
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        ),
      ),
    ]),
  }),
)

export type DeleteResourceShareResponse = v.InferOutput<typeof DeleteResourceShareResponseSchema>

export const DisassociateResourceShareResponseSchema = v.partial(
  v.object({
    resourceShareAssociations: v.intersect([
      ResourceShareAssociationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects with information about the updated associations for this resource share.',
        ),
      ),
    ]),
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        ),
      ),
    ]),
  }),
)

export type DisassociateResourceShareResponse = v.InferOutput<
  typeof DisassociateResourceShareResponseSchema
>

export const DisassociateResourceSharePermissionResponseSchema = v.partial(
  v.object({
    returnValue: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
        ),
      ),
    ]),
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        ),
      ),
    ]),
  }),
)

export type DisassociateResourceSharePermissionResponse = v.InferOutput<
  typeof DisassociateResourceSharePermissionResponseSchema
>

export const EnableSharingWithAwsOrganizationResponseSchema = v.partial(
  v.object({
    returnValue: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
        ),
      ),
    ]),
  }),
)

export type EnableSharingWithAwsOrganizationResponse = v.InferOutput<
  typeof EnableSharingWithAwsOrganizationResponseSchema
>

export const GetPermissionResponseSchema = v.partial(
  v.object({
    permission: v.intersect([
      ResourceSharePermissionDetailSchema,
      v.pipe(v.any(), v.description('An object with details about the permission.')),
    ]),
  }),
)

export type GetPermissionResponse = v.InferOutput<typeof GetPermissionResponseSchema>

export const PolicySchema = v.string()

export type Policy = v.InferOutput<typeof PolicySchema>

export const PolicyListSchema = v.array(PolicySchema)

export type PolicyList = v.InferOutput<typeof PolicyListSchema>

export const GetResourcePoliciesResponseSchema = v.partial(
  v.object({
    policies: v.intersect([
      PolicyListSchema,
      v.pipe(v.any(), v.description('An array of resource policy documents in JSON format.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        ),
      ),
    ]),
  }),
)

export type GetResourcePoliciesResponse = v.InferOutput<typeof GetResourcePoliciesResponseSchema>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const ResourceArnNotFoundExceptionSchema = v.any()

export type ResourceArnNotFoundException = v.InferOutput<typeof ResourceArnNotFoundExceptionSchema>

export const GetResourceShareAssociationsResponseSchema = v.partial(
  v.object({
    resourceShareAssociations: v.intersect([
      ResourceShareAssociationListSchema,
      v.pipe(
        v.any(),
        v.description('An array of objects that contain the details about the associations.'),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        ),
      ),
    ]),
  }),
)

export type GetResourceShareAssociationsResponse = v.InferOutput<
  typeof GetResourceShareAssociationsResponseSchema
>

export const ResourceShareInvitationListSchema = v.array(ResourceShareInvitationSchema)

export type ResourceShareInvitationList = v.InferOutput<typeof ResourceShareInvitationListSchema>

export const GetResourceShareInvitationsResponseSchema = v.partial(
  v.object({
    resourceShareInvitations: v.intersect([
      ResourceShareInvitationListSchema,
      v.pipe(
        v.any(),
        v.description('An array of objects that contain the details about the invitations.'),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        ),
      ),
    ]),
  }),
)

export type GetResourceShareInvitationsResponse = v.InferOutput<
  typeof GetResourceShareInvitationsResponseSchema
>

export const InvalidMaxResultsExceptionSchema = v.any()

export type InvalidMaxResultsException = v.InferOutput<typeof InvalidMaxResultsExceptionSchema>

export const ResourceShareListSchema = v.array(ResourceShareSchema)

export type ResourceShareList = v.InferOutput<typeof ResourceShareListSchema>

export const GetResourceSharesResponseSchema = v.partial(
  v.object({
    resourceShares: v.intersect([
      ResourceShareListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that contain the information about the resource shares.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        ),
      ),
    ]),
  }),
)

export type GetResourceSharesResponse = v.InferOutput<typeof GetResourceSharesResponseSchema>

export const TagValueListSchema = v.array(TagValueSchema)

export type TagValueList = v.InferOutput<typeof TagValueListSchema>

export const TagFilterSchema = v.pipe(
  v.partial(
    v.object({
      tagKey: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description("The tag key. This must have a valid string value and can't be empty."),
        ),
      ]),
      tagValues: v.intersect([
        TagValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of zero or more tag values. If no values are provided, then the filter matches any tag with the specified key, regardless of its value.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A tag key and optional list of possible values that you can use to filter results for tagged resources.',
  ),
)

export type TagFilter = v.InferOutput<typeof TagFilterSchema>

export const ResourceStatusSchema = v.picklist([
  'AVAILABLE',
  'ZONAL_RESOURCE_INACCESSIBLE',
  'LIMIT_EXCEEDED',
  'UNAVAILABLE',
  'PENDING',
])

export type ResourceStatus = v.InferOutput<typeof ResourceStatusSchema>

export const ResourceRegionScopeSchema = v.picklist(['REGIONAL', 'GLOBAL'])

export type ResourceRegionScope = v.InferOutput<typeof ResourceRegionScopeSchema>

export const ResourceSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource.',
          ),
        ),
      ]),
      type: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource type. This takes the form of: <code>service-code</code>:<code>resource-code</code>, and is case-insensitive. For example, an Amazon EC2 Subnet would be represented by the string <code>ec2:subnet</code>.',
          ),
        ),
      ]),
      resourceShareArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share this resource is associated with.',
          ),
        ),
      ]),
      resourceGroupArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource group. This value is available only if the resource is part of a resource group.',
          ),
        ),
      ]),
      status: v.intersect([
        ResourceStatusSchema,
        v.pipe(v.any(), v.description('The current status of the resource.')),
      ]),
      statusMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A message about the status of the resource.')),
      ]),
      creationTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the resource was associated with the resource share.',
          ),
        ),
      ]),
      lastUpdatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date an time when the association between the resource and the resource share was last updated.',
          ),
        ),
      ]),
      resourceRegionScope: v.intersect([
        ResourceRegionScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the scope of visibility of this resource:</p> <ul> <li> <p> <b>REGIONAL</b> – The resource can be accessed only by using requests that target the Amazon Web Services Region in which the resource exists.</p> </li> <li> <p> <b>GLOBAL</b> – The resource can be accessed from any Amazon Web Services Region.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a resource associated with a resource share in RAM.'),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ResourceListSchema = v.array(ResourceSchema)

export type ResourceList = v.InferOutput<typeof ResourceListSchema>

export const ListPendingInvitationResourcesResponseSchema = v.partial(
  v.object({
    resources: v.intersect([
      ResourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that contain the information about the resources included the specified resource share.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        ),
      ),
    ]),
  }),
)

export type ListPendingInvitationResourcesResponse = v.InferOutput<
  typeof ListPendingInvitationResourcesResponseSchema
>

export const MissingRequiredParameterExceptionSchema = v.any()

export type MissingRequiredParameterException = v.InferOutput<
  typeof MissingRequiredParameterExceptionSchema
>

export const AssociatedPermissionSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the associated managed permission.',
          ),
        ),
      ]),
      permissionVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the permission currently associated with the resource share.',
          ),
        ),
      ]),
      defaultVersion: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the associated resource share is using the default version of the permission.',
          ),
        ),
      ]),
      resourceType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The resource type to which this permission applies.')),
      ]),
      status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The current status of the association between the permission and the resource share. The following are the possible values:</p> <ul> <li> <p> <code>ATTACHABLE</code> – This permission or version can be associated with resource shares.</p> </li> <li> <p> <code>UNATTACHABLE</code> – This permission or version can't currently be associated with resource shares.</p> </li> <li> <p> <code>DELETING</code> – This permission or version is in the process of being deleted.</p> </li> <li> <p> <code>DELETED</code> – This permission or version is deleted.</p> </li> </ul>",
          ),
        ),
      ]),
      featureSet: v.intersect([
        PermissionFeatureSetSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates what features are available for this resource share. This parameter can have one of the following values:</p> <ul> <li> <p> <b>STANDARD</b> – A resource share that supports all functionality. These resource shares are visible to all principals you share the resource share with. You can modify these resource shares in RAM using the console or APIs. This resource share might have been created by RAM, or it might have been <b>CREATED_FROM_POLICY</b> and then promoted.</p> </li> <li> <p> <b>CREATED_FROM_POLICY</b> – The customer manually shared a resource by attaching a resource-based policy. That policy did not match any existing managed permissions, so RAM created this customer managed permission automatically on the customer's behalf based on the attached policy document. This type of resource share is visible only to the Amazon Web Services account that created it. You can't modify it in RAM unless you promote it. For more information, see <a>PromoteResourceShareCreatedFromPolicy</a>.</p> </li> <li> <p> <b>PROMOTING_TO_STANDARD</b> – This resource share was originally <code>CREATED_FROM_POLICY</code>, but the customer ran the <a>PromoteResourceShareCreatedFromPolicy</a> and that operation is still in progress. This value changes to <code>STANDARD</code> when complete.</p> </li> </ul>",
          ),
        ),
      ]),
      lastUpdatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the association between the permission and the resource share was last updated.',
          ),
        ),
      ]),
      resourceShareArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource share associated with this permission.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that describes a managed permission associated with a resource share.'),
)

export type AssociatedPermission = v.InferOutput<typeof AssociatedPermissionSchema>

export const AssociatedPermissionListSchema = v.array(AssociatedPermissionSchema)

export type AssociatedPermissionList = v.InferOutput<typeof AssociatedPermissionListSchema>

export const ListPermissionAssociationsResponseSchema = v.partial(
  v.object({
    permissions: v.intersect([
      AssociatedPermissionListSchema,
      v.pipe(
        v.any(),
        v.description('A structure with information about this customer managed permission.'),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        ),
      ),
    ]),
  }),
)

export type ListPermissionAssociationsResponse = v.InferOutput<
  typeof ListPermissionAssociationsResponseSchema
>

export const ResourceSharePermissionListSchema = v.array(ResourceSharePermissionSummarySchema)

export type ResourceSharePermissionList = v.InferOutput<typeof ResourceSharePermissionListSchema>

export const ListPermissionVersionsResponseSchema = v.partial(
  v.object({
    permissions: v.intersect([
      ResourceSharePermissionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that contain details for each of the available versions.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        ),
      ),
    ]),
  }),
)

export type ListPermissionVersionsResponse = v.InferOutput<
  typeof ListPermissionVersionsResponseSchema
>

export const ListPermissionsResponseSchema = v.partial(
  v.object({
    permissions: v.intersect([
      ResourceSharePermissionListSchema,
      v.pipe(v.any(), v.description('An array of objects with information about the permissions.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        ),
      ),
    ]),
  }),
)

export type ListPermissionsResponse = v.InferOutput<typeof ListPermissionsResponseSchema>

export const PrincipalSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the principal that can be associated with a resource share.'),
        ),
      ]),
      resourceShareArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource share the principal is associated with.',
          ),
        ),
      ]),
      creationTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the principal was associated with the resource share.',
          ),
        ),
      ]),
      lastUpdatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the association between the resource share and the principal was last updated.',
          ),
        ),
      ]),
      external: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates the relationship between the Amazon Web Services account the principal belongs to and the account that owns the resource share:</p> <ul> <li> <p> <code>True</code> – The two accounts belong to same organization.</p> </li> <li> <p> <code>False</code> – The two accounts do not belong to the same organization.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a principal for use with Resource Access Manager.'),
)

export type Principal = v.InferOutput<typeof PrincipalSchema>

export const PrincipalListSchema = v.array(PrincipalSchema)

export type PrincipalList = v.InferOutput<typeof PrincipalListSchema>

export const ListPrincipalsResponseSchema = v.partial(
  v.object({
    principals: v.intersect([
      PrincipalListSchema,
      v.pipe(
        v.any(),
        v.description('An array of objects that contain the details about the principals.'),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        ),
      ),
    ]),
  }),
)

export type ListPrincipalsResponse = v.InferOutput<typeof ListPrincipalsResponseSchema>

export const ReplacePermissionAssociationsWorkStatusSchema = v.picklist([
  'IN_PROGRESS',
  'COMPLETED',
  'FAILED',
])

export type ReplacePermissionAssociationsWorkStatus = v.InferOutput<
  typeof ReplacePermissionAssociationsWorkStatusSchema
>

export const ReplacePermissionAssociationsWorkSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the background task associated with one <a>ReplacePermissionAssociations</a> request.',
          ),
        ),
      ]),
      fromPermissionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that this background task is replacing.',
          ),
        ),
      ]),
      fromPermissionVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the managed permission that this background task is replacing.',
          ),
        ),
      ]),
      toPermissionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the managed permission that this background task is associating with the resource shares in place of the managed permission and version specified in <code>fromPermissionArn</code> and <code>fromPermissionVersion</code>.',
          ),
        ),
      ]),
      toPermissionVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the managed permission that this background task is associating with the resource shares. This is always the version that is currently the default for this managed permission.',
          ),
        ),
      ]),
      status: v.intersect([
        ReplacePermissionAssociationsWorkStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the current status of the background tasks for the specified ID. The output is one of the following strings:</p> <ul> <li> <p> <code>IN_PROGRESS</code> </p> </li> <li> <p> <code>COMPLETED</code> </p> </li> <li> <p> <code>FAILED</code> </p> </li> </ul>',
          ),
        ),
      ]),
      statusMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the reason for a <code>FAILED</code> status. This field is present only when there <code>status</code> is <code>FAILED</code>.',
          ),
        ),
      ]),
      creationTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when this asynchronous background task was created.'),
        ),
      ]),
      lastUpdatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the status of this background task was last updated.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A structure that represents the background work that RAM performs when you invoke the <a>ReplacePermissionAssociations</a> operation.',
  ),
)

export type ReplacePermissionAssociationsWork = v.InferOutput<
  typeof ReplacePermissionAssociationsWorkSchema
>

export const ReplacePermissionAssociationsWorkListSchema = v.array(
  ReplacePermissionAssociationsWorkSchema,
)

export type ReplacePermissionAssociationsWorkList = v.InferOutput<
  typeof ReplacePermissionAssociationsWorkListSchema
>

export const ListReplacePermissionAssociationsWorkResponseSchema = v.partial(
  v.object({
    replacePermissionAssociationsWorks: v.intersect([
      ReplacePermissionAssociationsWorkListSchema,
      v.pipe(
        v.any(),
        v.description('An array of data structures that provide details of the matching work IDs.'),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        ),
      ),
    ]),
  }),
)

export type ListReplacePermissionAssociationsWorkResponse = v.InferOutput<
  typeof ListReplacePermissionAssociationsWorkResponseSchema
>

export const ListResourceSharePermissionsResponseSchema = v.partial(
  v.object({
    permissions: v.intersect([
      ResourceSharePermissionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the permissions associated with the resource share.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        ),
      ),
    ]),
  }),
)

export type ListResourceSharePermissionsResponse = v.InferOutput<
  typeof ListResourceSharePermissionsResponseSchema
>

export const ServiceNameAndResourceTypeSchema = v.pipe(
  v.partial(
    v.object({
      resourceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the resource. This takes the form of: <code>service-code</code>:<code>resource-code</code>, and is case-insensitive. For example, an Amazon EC2 Subnet would be represented by the string <code>ec2:subnet</code>.',
          ),
        ),
      ]),
      serviceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Amazon Web Services service to which resources of this type belong.',
          ),
        ),
      ]),
      resourceRegionScope: v.intersect([
        ResourceRegionScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the scope of visibility of resources of this type:</p> <ul> <li> <p> <b>REGIONAL</b> – The resource can be accessed only by using requests that target the Amazon Web Services Region in which the resource exists.</p> </li> <li> <p> <b>GLOBAL</b> – The resource can be accessed from any Amazon Web Services Region.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about a shareable resource type and the Amazon Web Services service to which resources of that type belong.',
  ),
)

export type ServiceNameAndResourceType = v.InferOutput<typeof ServiceNameAndResourceTypeSchema>

export const ServiceNameAndResourceTypeListSchema = v.array(ServiceNameAndResourceTypeSchema)

export type ServiceNameAndResourceTypeList = v.InferOutput<
  typeof ServiceNameAndResourceTypeListSchema
>

export const ListResourceTypesResponseSchema = v.partial(
  v.object({
    resourceTypes: v.intersect([
      ServiceNameAndResourceTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that contain information about the resource types that can be shared using RAM.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        ),
      ),
    ]),
  }),
)

export type ListResourceTypesResponse = v.InferOutput<typeof ListResourceTypesResponseSchema>

export const ListResourcesResponseSchema = v.partial(
  v.object({
    resources: v.intersect([
      ResourceListSchema,
      v.pipe(
        v.any(),
        v.description('An array of objects that contain information about the resources.'),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If present, this value indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>. This indicates that this is the last page of results.',
        ),
      ),
    ]),
  }),
)

export type ListResourcesResponse = v.InferOutput<typeof ListResourcesResponseSchema>

export const InvalidResourceTypeExceptionSchema = v.any()

export type InvalidResourceTypeException = v.InferOutput<typeof InvalidResourceTypeExceptionSchema>

export const PromotePermissionCreatedFromPolicyResponseSchema = v.partial(
  v.object({
    permission: ResourceSharePermissionSummarySchema,
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        ),
      ),
    ]),
  }),
)

export type PromotePermissionCreatedFromPolicyResponse = v.InferOutput<
  typeof PromotePermissionCreatedFromPolicyResponseSchema
>

export const PromoteResourceShareCreatedFromPolicyResponseSchema = v.partial(
  v.object({
    returnValue: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A return value of <code>true</code> indicates that the request succeeded. A value of <code>false</code> indicates that the request failed.',
        ),
      ),
    ]),
  }),
)

export type PromoteResourceShareCreatedFromPolicyResponse = v.InferOutput<
  typeof PromoteResourceShareCreatedFromPolicyResponseSchema
>

export const UnmatchedPolicyPermissionExceptionSchema = v.any()

export type UnmatchedPolicyPermissionException = v.InferOutput<
  typeof UnmatchedPolicyPermissionExceptionSchema
>

export const RejectResourceShareInvitationResponseSchema = v.partial(
  v.object({
    resourceShareInvitation: v.intersect([
      ResourceShareInvitationSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains the details about the rejected invitation.'),
      ),
    ]),
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        ),
      ),
    ]),
  }),
)

export type RejectResourceShareInvitationResponse = v.InferOutput<
  typeof RejectResourceShareInvitationResponseSchema
>

export const ReplacePermissionAssociationsResponseSchema = v.partial(
  v.object({
    replacePermissionAssociationsWork: v.intersect([
      ReplacePermissionAssociationsWorkSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies a data structure that you can use to track the asynchronous tasks that RAM performs to complete this operation. You can use the <a>ListReplacePermissionAssociationsWork</a> operation and pass the <code>id</code> value returned in this structure.',
        ),
      ),
    ]),
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        ),
      ),
    ]),
  }),
)

export type ReplacePermissionAssociationsResponse = v.InferOutput<
  typeof ReplacePermissionAssociationsResponseSchema
>

export const SetDefaultPermissionVersionResponseSchema = v.partial(
  v.object({
    returnValue: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('A boolean value that indicates whether the operation was successful.'),
      ),
    ]),
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        ),
      ),
    ]),
  }),
)

export type SetDefaultPermissionVersionResponse = v.InferOutput<
  typeof SetDefaultPermissionVersionResponseSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagLimitExceededExceptionSchema = v.any()

export type TagLimitExceededException = v.InferOutput<typeof TagLimitExceededExceptionSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateResourceShareResponseSchema = v.partial(
  v.object({
    resourceShare: v.intersect([
      ResourceShareSchema,
      v.pipe(v.any(), v.description('Information about the resource share.')),
    ]),
    clientToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The idempotency identifier associated with this request. If you want to repeat the same operation in an idempotent manner then you must include this value in the <code>clientToken</code> request parameter of that later call. All other parameters must also have the same values that you used in the first call.',
        ),
      ),
    ]),
  }),
)

export type UpdateResourceShareResponse = v.InferOutput<typeof UpdateResourceShareResponseSchema>

export const AcceptResourceShareInvitationRequestSchema = v.object({
  resourceShareInvitationArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to accept.',
      ),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ]),
  ),
})

export type AcceptResourceShareInvitationRequest = v.InferOutput<
  typeof AcceptResourceShareInvitationRequestSchema
>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const AssociateResourceSharePermissionRequestSchema = v.object({
  resourceShareArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share to which you want to add or replace permissions.',
      ),
    ),
  ]),
  permissionArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission to associate with the resource share. To find the ARN for a permission, use either the <a>ListPermissions</a> operation or go to the <a href="https://console.aws.amazon.com/ram/home#Permissions:">Permissions library</a> page in the RAM console and then choose the name of the permission. The ARN is displayed on the detail page.',
      ),
    ),
  ]),
  replace: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies whether the specified permission should replace the existing permission associated with the resource share. Use <code>true</code> to replace the current permissions. Use <code>false</code> to add the permission to a resource share that currently doesn't have a permission. The default value is <code>false</code>.</p> <note> <p>A resource share can have only one permission per resource type. If a resource share already has a permission for the specified resource type and you don't set <code>replace</code> to <code>true</code> then the operation returns an error. This helps prevent accidental overwriting of a permission.</p> </note>",
        ),
      ),
    ]),
  ),
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ]),
  ),
  permissionVersion: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies the version of the RAM permission to associate with the resource share. You can specify <i>only</i> the version that is currently set as the default version for the permission. If you also set the <code>replace</code> pararameter to <code>true</code>, then this operation updates an outdated version of the permission to the current default version.</p> <note> <p>You don't need to specify this parameter because the default behavior is to use the version that is currently set as the default version for the permission. This parameter is supported for backwards compatibility.</p> </note>",
        ),
      ),
    ]),
  ),
})

export type AssociateResourceSharePermissionRequest = v.InferOutput<
  typeof AssociateResourceSharePermissionRequestSchema
>

export const ResourceArnListSchema = v.array(StringSchema)

export type ResourceArnList = v.InferOutput<typeof ResourceArnListSchema>

export const PrincipalArnOrIdListSchema = v.array(StringSchema)

export type PrincipalArnOrIdList = v.InferOutput<typeof PrincipalArnOrIdListSchema>

export const AssociateResourceShareRequestSchema = v.object({
  resourceShareArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add principals or resources to.',
      ),
    ),
  ]),
  resourceArns: v.optional(
    v.intersect([
      ResourceArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources that you want to share. This can be <code>null</code> if you want to add only principals.',
        ),
      ),
    ]),
  ),
  principals: v.optional(
    v.intersect([
      PrincipalArnOrIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a list of principals to whom you want to the resource share. This can be <code>null</code> if you want to add only resources.</p> <p>What the principals can do with the resources in the share is determined by the RAM permissions that you associate with the resource share. See <a>AssociateResourceSharePermission</a>.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        ),
      ),
    ]),
  ),
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ]),
  ),
})

export type AssociateResourceShareRequest = v.InferOutput<
  typeof AssociateResourceShareRequestSchema
>

export const PermissionNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w.-]*/),
  v.minCodePoints(1),
  v.maxCodePoints(36),
)

export type PermissionName = v.InferOutput<typeof PermissionNameSchema>

export const CreatePermissionRequestSchema = v.object({
  name: v.intersect([
    PermissionNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the name of the customer managed permission. The name must be unique within the Amazon Web Services Region.',
      ),
    ),
  ]),
  resourceType: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Specifies the name of the resource type that this customer managed permission applies to.</p> <p>The format is <code> <i>&lt;service-code&gt;</i>:<i>&lt;resource-type&gt;</i> </code> and is not case sensitive. For example, to specify an Amazon EC2 Subnet, you can use the string <code>ec2:subnet</code>. To see the list of valid values for this parameter, query the <a>ListResourceTypes</a> operation.</p>',
      ),
    ),
  ]),
  policyTemplate: v.intersect([
    PolicySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A string in JSON format string that contains the following elements of a resource-based policy:</p> <ul> <li> <p> <b>Effect</b>: must be set to <code>ALLOW</code>.</p> </li> <li> <p> <b>Action</b>: specifies the actions that are allowed by this customer managed permission. The list must contain only actions that are supported by the specified resource type. For a list of all actions supported by each resource type, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> <li> <p> <b>Condition</b>: (optional) specifies conditional parameters that must evaluate to true when a user attempts an action for that action to be allowed. For more information about the Condition element, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM policies: Condition element</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> </ul> <p>This template can\'t include either the <code>Resource</code> or <code>Principal</code> elements. Those are both filled in by RAM when it instantiates the resource-based policy on each resource shared using this managed permission. The <code>Resource</code> comes from the ARN of the specific resource that you are sharing. The <code>Principal</code> comes from the list of identities added to the resource share.</p>',
      ),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies a list of one or more tag key and value pairs to attach to the permission.',
        ),
      ),
    ]),
  ),
})

export type CreatePermissionRequest = v.InferOutput<typeof CreatePermissionRequestSchema>

export const CreatePermissionVersionRequestSchema = v.object({
  permissionArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the customer managed permission you\'re creating a new version for.',
      ),
    ),
  ]),
  policyTemplate: v.intersect([
    PolicySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A string in JSON format string that contains the following elements of a resource-based policy:</p> <ul> <li> <p> <b>Effect</b>: must be set to <code>ALLOW</code>.</p> </li> <li> <p> <b>Action</b>: specifies the actions that are allowed by this customer managed permission. The list must contain only actions that are supported by the specified resource type. For a list of all actions supported by each resource type, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> <li> <p> <b>Condition</b>: (optional) specifies conditional parameters that must evaluate to true when a user attempts an action for that action to be allowed. For more information about the Condition element, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM policies: Condition element</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> </ul> <p>This template can\'t include either the <code>Resource</code> or <code>Principal</code> elements. Those are both filled in by RAM when it instantiates the resource-based policy on each resource shared using this managed permission. The <code>Resource</code> comes from the ARN of the specific resource that you are sharing. The <code>Principal</code> comes from the list of identities added to the resource share.</p>',
      ),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ]),
  ),
})

export type CreatePermissionVersionRequest = v.InferOutput<
  typeof CreatePermissionVersionRequestSchema
>

export const PermissionArnListSchema = v.array(StringSchema)

export type PermissionArnList = v.InferOutput<typeof PermissionArnListSchema>

export const CreateResourceShareRequestSchema = v.object({
  name: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Specifies the name of the resource share.')),
  ]),
  resourceArns: v.optional(
    v.intersect([
      ResourceArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies a list of one or more ARNs of the resources to associate with the resource share.',
        ),
      ),
    ]),
  ),
  principals: v.optional(
    v.intersect([
      PrincipalArnOrIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a list of one or more principals to associate with the resource share.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies one or more tags to attach to the resource share itself. It doesn't attach the tags to the resources associated with the resource share.",
        ),
      ),
    ]),
  ),
  allowExternalPrincipals: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether principals outside your organization in Organizations can be associated with a resource share. A value of <code>true</code> lets you share with individual Amazon Web Services accounts that are <i>not</i> in your organization. A value of <code>false</code> only has meaning if your account is a member of an Amazon Web Services Organization. The default value is <code>true</code>.',
        ),
      ),
    ]),
  ),
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ]),
  ),
  permissionArns: v.optional(
    v.intersect([
      PermissionArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the RAM permission to associate with the resource share. If you do not specify an ARN for the permission, RAM automatically attaches the default version of the permission for each resource type. You can associate only one permission with each resource type included in the resource share.',
        ),
      ),
    ]),
  ),
})

export type CreateResourceShareRequest = v.InferOutput<typeof CreateResourceShareRequestSchema>

export const DeletePermissionRequestSchema = v.partial(v.object({}))

export type DeletePermissionRequest = v.InferOutput<typeof DeletePermissionRequestSchema>

export const DeletePermissionVersionRequestSchema = v.partial(v.object({}))

export type DeletePermissionVersionRequest = v.InferOutput<
  typeof DeletePermissionVersionRequestSchema
>

export const DeleteResourceShareRequestSchema = v.partial(v.object({}))

export type DeleteResourceShareRequest = v.InferOutput<typeof DeleteResourceShareRequestSchema>

export const DisassociateResourceSharePermissionRequestSchema = v.object({
  resourceShareArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove the managed permission from.',
      ),
    ),
  ]),
  permissionArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission to disassociate from the resource share. Changes to permissions take effect immediately.',
      ),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ]),
  ),
})

export type DisassociateResourceSharePermissionRequest = v.InferOutput<
  typeof DisassociateResourceSharePermissionRequestSchema
>

export const DisassociateResourceShareRequestSchema = v.object({
  resourceShareArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove resources or principals from.',
      ),
    ),
  ]),
  resourceArns: v.optional(
    v.intersect([
      ResourceArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> for one or more resources that you want to remove from the resource share. After the operation runs, these resources are no longer shared with principals associated with the resource share.',
        ),
      ),
    ]),
  ),
  principals: v.optional(
    v.intersect([
      PrincipalArnOrIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a list of one or more principals that no longer are to have access to the resources in this resource share.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        ),
      ),
    ]),
  ),
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ]),
  ),
})

export type DisassociateResourceShareRequest = v.InferOutput<
  typeof DisassociateResourceShareRequestSchema
>

export const EnableSharingWithAwsOrganizationRequestSchema = v.partial(v.object({}))

export type EnableSharingWithAwsOrganizationRequest = v.InferOutput<
  typeof EnableSharingWithAwsOrganizationRequestSchema
>

export const GetPermissionRequestSchema = v.object({
  permissionArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the permission whose contents you want to retrieve. To find the ARN for a permission, use either the <a>ListPermissions</a> operation or go to the <a href="https://console.aws.amazon.com/ram/home#Permissions:">Permissions library</a> page in the RAM console and then choose the name of the permission. The ARN is displayed on the detail page.',
      ),
    ),
  ]),
  permissionVersion: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies the version number of the RAM permission to retrieve. If you don't specify this parameter, the operation retrieves the default version.</p> <p>To see the list of available versions, use <a>ListPermissionVersions</a>.</p>",
        ),
      ),
    ]),
  ),
})

export type GetPermissionRequest = v.InferOutput<typeof GetPermissionRequestSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const GetResourcePoliciesRequestSchema = v.object({
  resourceArns: v.intersect([
    ResourceArnListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources whose policies you want to retrieve.',
      ),
    ),
  ]),
  principal: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Specifies the principal.'))]),
  ),
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ]),
  ),
})

export type GetResourcePoliciesRequest = v.InferOutput<typeof GetResourcePoliciesRequestSchema>

export const ResourceShareArnListSchema = v.array(StringSchema)

export type ResourceShareArnList = v.InferOutput<typeof ResourceShareArnListSchema>

export const GetResourceShareAssociationsRequestSchema = v.object({
  associationType: v.intersect([
    ResourceShareAssociationTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Specifies whether you want to retrieve the associations that involve a specified resource or principal.</p> <ul> <li> <p> <code>PRINCIPAL</code> – list the principals whose associations you want to see.</p> </li> <li> <p> <code>RESOURCE</code> – list the resources whose associations you want to see.</p> </li> </ul>',
      ),
    ),
  ]),
  resourceShareArns: v.optional(
    v.intersect([
      ResourceShareArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share whose associations you want to retrieve.',
        ),
      ),
    ]),
  ),
  resourceArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource whose resource shares you want to retrieve.</p> <p>You cannot specify this parameter if the association type is <code>PRINCIPAL</code>.</p>',
        ),
      ),
    ]),
  ),
  principal: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the ID of the principal whose resource shares you want to retrieve. This can be an Amazon Web Services account ID, an organization ID, an organizational unit ID, or the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an individual IAM user or role.</p> <p>You cannot specify this parameter if the association type is <code>RESOURCE</code>.</p>',
        ),
      ),
    ]),
  ),
  associationStatus: v.optional(
    v.intersect([
      ResourceShareAssociationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that you want to retrieve only associations that have this status.',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ]),
  ),
})

export type GetResourceShareAssociationsRequest = v.InferOutput<
  typeof GetResourceShareAssociationsRequestSchema
>

export const ResourceShareInvitationArnListSchema = v.array(StringSchema)

export type ResourceShareInvitationArnList = v.InferOutput<
  typeof ResourceShareInvitationArnListSchema
>

export const GetResourceShareInvitationsRequestSchema = v.partial(
  v.object({
    resourceShareInvitationArns: v.intersect([
      ResourceShareInvitationArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share invitations you want information about.',
        ),
      ),
    ]),
    resourceShareArns: v.intersect([
      ResourceShareArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that you want details about invitations only for the resource shares described by this list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> ',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ]),
  }),
)

export type GetResourceShareInvitationsRequest = v.InferOutput<
  typeof GetResourceShareInvitationsRequestSchema
>

export const ResourceOwnerSchema = v.picklist(['SELF', 'OTHER-ACCOUNTS'])

export type ResourceOwner = v.InferOutput<typeof ResourceOwnerSchema>

export const TagFiltersSchema = v.array(TagFilterSchema)

export type TagFilters = v.InferOutput<typeof TagFiltersSchema>

export const GetResourceSharesRequestSchema = v.object({
  resourceShareArns: v.optional(
    v.intersect([
      ResourceShareArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of individual resource shares that you want information about.',
        ),
      ),
    ]),
  ),
  resourceShareStatus: v.optional(
    v.intersect([
      ResourceShareStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that you want to retrieve details of only those resource shares that have this status.',
        ),
      ),
    ]),
  ),
  resourceOwner: v.intersect([
    ResourceOwnerSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Specifies that you want to retrieve details of only those resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resource shares that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resource shares that other accounts share with your account</p> </li> </ul>',
      ),
    ),
  ]),
  name: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the name of an individual resource share that you want to retrieve details about.',
        ),
      ),
    ]),
  ),
  tagFilters: v.optional(
    v.intersect([
      TagFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that you want to retrieve details of only those resource shares that match the specified tag keys and values.',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ]),
  ),
  permissionArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that you want to retrieve details of only those resource shares that use the managed permission with this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
        ),
      ),
    ]),
  ),
  permissionVersion: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that you want to retrieve details for only those resource shares that use the specified version of the managed permission.',
        ),
      ),
    ]),
  ),
})

export type GetResourceSharesRequest = v.InferOutput<typeof GetResourceSharesRequestSchema>

export const ResourceRegionScopeFilterSchema = v.picklist(['ALL', 'REGIONAL', 'GLOBAL'])

export type ResourceRegionScopeFilter = v.InferOutput<typeof ResourceRegionScopeFilterSchema>

export const ListPendingInvitationResourcesRequestSchema = v.object({
  resourceShareInvitationArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation. You can use <a>GetResourceShareInvitations</a> to find the ARN of the invitation.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ]),
  ),
  resourceRegionScope: v.optional(
    v.intersect([
      ResourceRegionScopeFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
        ),
      ),
    ]),
  ),
})

export type ListPendingInvitationResourcesRequest = v.InferOutput<
  typeof ListPendingInvitationResourcesRequestSchema
>

export const ListPermissionAssociationsRequestSchema = v.partial(
  v.object({
    permissionArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission.',
        ),
      ),
    ]),
    permissionVersion: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies that you want to list only those associations with resource shares that use this version of the managed permission. If you don't provide a value for this parameter, then the operation returns information about associations with resource shares that use any version of the managed permission.",
        ),
      ),
    ]),
    associationStatus: v.intersect([
      ResourceShareAssociationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that you want to list only those associations with resource shares that match this status.',
        ),
      ),
    ]),
    resourceType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that you want to list only those associations with resource shares that include at least one resource of this resource type.',
        ),
      ),
    ]),
    featureSet: v.intersect([
      PermissionFeatureSetSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that you want to list only those associations with resource shares that have a <code>featureSet</code> with this value.',
        ),
      ),
    ]),
    defaultVersion: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When <code>true</code>, specifies that you want to list only those associations with resource shares that use the default version of the specified managed permission.</p> <p>When <code>false</code> (the default value), lists associations with resource shares that use any version of the specified managed permission.</p>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ]),
  }),
)

export type ListPermissionAssociationsRequest = v.InferOutput<
  typeof ListPermissionAssociationsRequestSchema
>

export const ListPermissionVersionsRequestSchema = v.object({
  permissionArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission whose versions you want to list. You can use the <code>permissionVersion</code> parameter on the <a>AssociateResourceSharePermission</a> operation to specify a non-default version to attach.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ]),
  ),
})

export type ListPermissionVersionsRequest = v.InferOutput<
  typeof ListPermissionVersionsRequestSchema
>

export const PermissionTypeFilterSchema = v.picklist(['ALL', 'AWS_MANAGED', 'CUSTOMER_MANAGED'])

export type PermissionTypeFilter = v.InferOutput<typeof PermissionTypeFilterSchema>

export const ListPermissionsRequestSchema = v.partial(
  v.object({
    resourceType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies that you want to list only those permissions that apply to the specified resource type. This parameter is not case sensitive.</p> <p>For example, to list only permissions that apply to Amazon EC2 subnets, specify <code>ec2:subnet</code>. You can use the <a>ListResourceTypes</a> operation to get the specific string required.</p>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ]),
    permissionType: v.intersect([
      PermissionTypeFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies that you want to list only permissions of this type:</p> <ul> <li> <p> <code>AWS</code> – returns only Amazon Web Services managed permissions.</p> </li> <li> <p> <code>LOCAL</code> – returns only customer managed permissions</p> </li> <li> <p> <code>ALL</code> – returns both Amazon Web Services managed permissions and customer managed permissions.</p> </li> </ul> <p>If you don't specify this parameter, the default is <code>All</code>.</p>",
        ),
      ),
    ]),
  }),
)

export type ListPermissionsRequest = v.InferOutput<typeof ListPermissionsRequestSchema>

export const ListPrincipalsRequestSchema = v.object({
  resourceOwner: v.intersect([
    ResourceOwnerSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Specifies that you want to list information for only resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – principals that your account is sharing resources with</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – principals that are sharing resources with your account</p> </li> </ul>',
      ),
    ),
  ]),
  resourceArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that you want to list principal information for the resource share with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
        ),
      ),
    ]),
  ),
  principals: v.optional(
    v.intersect([
      PrincipalArnOrIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies that you want to list information for only the listed principals.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        ),
      ),
    ]),
  ),
  resourceType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies that you want to list information for only principals associated with resource shares that include the specified resource type.</p> <p>For a list of valid values, query the <a>ListResourceTypes</a> operation.</p>',
        ),
      ),
    ]),
  ),
  resourceShareArns: v.optional(
    v.intersect([
      ResourceShareArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that you want to list information for only principals associated with the resource shares specified by a list the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ]),
  ),
})

export type ListPrincipalsRequest = v.InferOutput<typeof ListPrincipalsRequestSchema>

export const ReplacePermissionAssociationsWorkIdListSchema = v.array(StringSchema)

export type ReplacePermissionAssociationsWorkIdList = v.InferOutput<
  typeof ReplacePermissionAssociationsWorkIdListSchema
>

export const ListReplacePermissionAssociationsWorkRequestSchema = v.partial(
  v.object({
    workIds: v.intersect([
      ReplacePermissionAssociationsWorkIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of IDs. These values come from the <code>id</code>field of the <code>replacePermissionAssociationsWork</code>structure returned by the <a>ReplacePermissionAssociations</a> operation. ',
        ),
      ),
    ]),
    status: v.intersect([
      ReplacePermissionAssociationsWorkStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that you want to see only the details about requests with a status that matches this value.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ]),
  }),
)

export type ListReplacePermissionAssociationsWorkRequest = v.InferOutput<
  typeof ListReplacePermissionAssociationsWorkRequestSchema
>

export const ListResourceSharePermissionsRequestSchema = v.object({
  resourceShareArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share for which you want to retrieve the associated permissions.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ]),
  ),
})

export type ListResourceSharePermissionsRequest = v.InferOutput<
  typeof ListResourceSharePermissionsRequestSchema
>

export const ListResourceTypesRequestSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ]),
    resourceRegionScope: v.intersect([
      ResourceRegionScopeFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
        ),
      ),
    ]),
  }),
)

export type ListResourceTypesRequest = v.InferOutput<typeof ListResourceTypesRequestSchema>

export const ListResourcesRequestSchema = v.object({
  resourceOwner: v.intersect([
    ResourceOwnerSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Specifies that you want to list only the resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resources that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resources that other accounts share with your account</p> </li> </ul>',
      ),
    ),
  ]),
  principal: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that you want to list only the resource shares that are associated with the specified principal.',
        ),
      ),
    ]),
  ),
  resourceType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies that you want to list only the resource shares that include resources of the specified resource type.</p> <p>For valid values, query the <a>ListResourceTypes</a> operation.</p>',
        ),
      ),
    ]),
  ),
  resourceArns: v.optional(
    v.intersect([
      ResourceArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that you want to list only the resource shares that include resources with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
        ),
      ),
    ]),
  ),
  resourceShareArns: v.optional(
    v.intersect([
      ResourceShareArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that you want to list only resources in the resource shares identified by the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ]),
  ),
  resourceRegionScope: v.optional(
    v.intersect([
      ResourceRegionScopeFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
        ),
      ),
    ]),
  ),
})

export type ListResourcesRequest = v.InferOutput<typeof ListResourcesRequestSchema>

export const PromotePermissionCreatedFromPolicyRequestSchema = v.object({
  permissionArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the <code>CREATED_FROM_POLICY</code> permission that you want to promote. You can get this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> by calling the <a>ListResourceSharePermissions</a> operation.',
      ),
    ),
  ]),
  name: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('Specifies a name for the promoted customer managed permission.'),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ]),
  ),
})

export type PromotePermissionCreatedFromPolicyRequest = v.InferOutput<
  typeof PromotePermissionCreatedFromPolicyRequestSchema
>

export const PromoteResourceShareCreatedFromPolicyRequestSchema = v.partial(v.object({}))

export type PromoteResourceShareCreatedFromPolicyRequest = v.InferOutput<
  typeof PromoteResourceShareCreatedFromPolicyRequestSchema
>

export const RejectResourceShareInvitationRequestSchema = v.object({
  resourceShareInvitationArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to reject.',
      ),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ]),
  ),
})

export type RejectResourceShareInvitationRequest = v.InferOutput<
  typeof RejectResourceShareInvitationRequestSchema
>

export const ReplacePermissionAssociationsRequestSchema = v.object({
  fromPermissionArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to replace.',
      ),
    ),
  ]),
  fromPermissionVersion: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies that you want to updated the permissions for only those resource shares that use the specified version of the managed permission.',
        ),
      ),
    ]),
  ),
  toPermissionArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Specifies the ARN of the managed permission that you want to associate with resource shares in place of the one specified by <code>fromPerssionArn</code> and <code>fromPermissionVersion</code>.</p> <p>The operation always associates the version that is currently the default for the specified managed permission.</p>',
      ),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ]),
  ),
})

export type ReplacePermissionAssociationsRequest = v.InferOutput<
  typeof ReplacePermissionAssociationsRequestSchema
>

export const SetDefaultPermissionVersionRequestSchema = v.object({
  permissionArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the customer managed permission whose default version you want to change.',
      ),
    ),
  ]),
  permissionVersion: v.intersect([
    IntegerSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the version number that you want to designate as the default for customer managed permission. To see a list of all available version numbers, use <a>ListPermissionVersions</a>.',
      ),
    ),
  ]),
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ]),
  ),
})

export type SetDefaultPermissionVersionRequest = v.InferOutput<
  typeof SetDefaultPermissionVersionRequestSchema
>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  resourceShareArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add tags to. You must specify <i>either</i> <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
        ),
      ),
    ]),
  ),
  tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of one or more tag key and value pairs. The tag key must be present and not be an empty string. The tag value must be present but can be an empty string.',
      ),
    ),
  ]),
  resourceArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to add tags to. You must specify <i>either</i> <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
        ),
      ),
    ]),
  ),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.object({
  resourceShareArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove tags from. The tags are removed from the resource share, not the resources in the resource share. You must specify either <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
        ),
      ),
    ]),
  ),
  tagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description('Specifies a list of one or more tag keys that you want to remove.'),
    ),
  ]),
  resourceArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to remove tags from. You must specify either <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
        ),
      ),
    ]),
  ),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateResourceShareRequestSchema = v.object({
  resourceShareArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to modify.',
      ),
    ),
  ]),
  name: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('If specified, the new name that you want to attach to the resource share.'),
      ),
    ]),
  ),
  allowExternalPrincipals: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether principals outside your organization in Organizations can be associated with a resource share.',
        ),
      ),
    ]),
  ),
  clientToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ]),
  ),
})

export type UpdateResourceShareRequest = v.InferOutput<typeof UpdateResourceShareRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postAcceptresourceshareinvitationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceShareInvitationArn: v.pipe(
      v.string(),
      v.description(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to accept.',
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ),
  }),
  response: AcceptResourceShareInvitationResponseSchema,
})

export const postAssociateresourceshareHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceShareArn: v.pipe(
      v.string(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add principals or resources to.',
      ),
    ),
    resourceArns: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources that you want to share. This can be <code>null</code> if you want to add only principals.',
        ),
      ),
    ),
    principals: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          '<p>Specifies a list of principals to whom you want to the resource share. This can be <code>null</code> if you want to add only resources.</p> <p>What the principals can do with the resources in the share is determined by the RAM permissions that you associate with the resource share. See <a>AssociateResourceSharePermission</a>.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        ),
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ),
  }),
  response: AssociateResourceShareResponseSchema,
})

export const postAssociateresourcesharepermissionHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceShareArn: v.pipe(
      v.string(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share to which you want to add or replace permissions.',
      ),
    ),
    permissionArn: v.pipe(
      v.string(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission to associate with the resource share. To find the ARN for a permission, use either the <a>ListPermissions</a> operation or go to the <a href="https://console.aws.amazon.com/ram/home#Permissions:">Permissions library</a> page in the RAM console and then choose the name of the permission. The ARN is displayed on the detail page.',
      ),
    ),
    replace: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "<p>Specifies whether the specified permission should replace the existing permission associated with the resource share. Use <code>true</code> to replace the current permissions. Use <code>false</code> to add the permission to a resource share that currently doesn't have a permission. The default value is <code>false</code>.</p> <note> <p>A resource share can have only one permission per resource type. If a resource share already has a permission for the specified resource type and you don't set <code>replace</code> to <code>true</code> then the operation returns an error. This helps prevent accidental overwriting of a permission.</p> </note>",
        ),
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ),
    permissionVersion: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "<p>Specifies the version of the RAM permission to associate with the resource share. You can specify <i>only</i> the version that is currently set as the default version for the permission. If you also set the <code>replace</code> pararameter to <code>true</code>, then this operation updates an outdated version of the permission to the current default version.</p> <note> <p>You don't need to specify this parameter because the default behavior is to use the version that is currently set as the default version for the permission. This parameter is supported for backwards compatibility.</p> </note>",
        ),
      ),
    ),
  }),
  response: AssociateResourceSharePermissionResponseSchema,
})

export const postCreatepermissionHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.regex(/[\w.-]*/), v.minCodePoints(1), v.maxCodePoints(36)),
      v.description(
        'Specifies the name of the customer managed permission. The name must be unique within the Amazon Web Services Region.',
      ),
    ),
    resourceType: v.pipe(
      v.string(),
      v.description(
        '<p>Specifies the name of the resource type that this customer managed permission applies to.</p> <p>The format is <code> <i>&lt;service-code&gt;</i>:<i>&lt;resource-type&gt;</i> </code> and is not case sensitive. For example, to specify an Amazon EC2 Subnet, you can use the string <code>ec2:subnet</code>. To see the list of valid values for this parameter, query the <a>ListResourceTypes</a> operation.</p>',
      ),
    ),
    policyTemplate: v.pipe(
      v.string(),
      v.description(
        '<p>A string in JSON format string that contains the following elements of a resource-based policy:</p> <ul> <li> <p> <b>Effect</b>: must be set to <code>ALLOW</code>.</p> </li> <li> <p> <b>Action</b>: specifies the actions that are allowed by this customer managed permission. The list must contain only actions that are supported by the specified resource type. For a list of all actions supported by each resource type, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> <li> <p> <b>Condition</b>: (optional) specifies conditional parameters that must evaluate to true when a user attempts an action for that action to be allowed. For more information about the Condition element, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM policies: Condition element</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> </ul> <p>This template can\'t include either the <code>Resource</code> or <code>Principal</code> elements. Those are both filled in by RAM when it instantiates the resource-based policy on each resource shared using this managed permission. The <code>Resource</code> comes from the ARN of the specific resource that you are sharing. The <code>Principal</code> comes from the list of identities added to the resource share.</p>',
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(TagSchema),
        v.description(
          'Specifies a list of one or more tag key and value pairs to attach to the permission.',
        ),
      ),
    ),
  }),
  response: CreatePermissionResponseSchema,
})

export const postCreatepermissionversionHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    permissionArn: v.pipe(
      v.string(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the customer managed permission you\'re creating a new version for.',
      ),
    ),
    policyTemplate: v.pipe(
      v.string(),
      v.description(
        '<p>A string in JSON format string that contains the following elements of a resource-based policy:</p> <ul> <li> <p> <b>Effect</b>: must be set to <code>ALLOW</code>.</p> </li> <li> <p> <b>Action</b>: specifies the actions that are allowed by this customer managed permission. The list must contain only actions that are supported by the specified resource type. For a list of all actions supported by each resource type, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/reference_policies_actions-resources-contextkeys.html">Actions, resources, and condition keys for Amazon Web Services services</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> <li> <p> <b>Condition</b>: (optional) specifies conditional parameters that must evaluate to true when a user attempts an action for that action to be allowed. For more information about the Condition element, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM policies: Condition element</a> in the <i>Identity and Access Management User Guide</i>.</p> </li> </ul> <p>This template can\'t include either the <code>Resource</code> or <code>Principal</code> elements. Those are both filled in by RAM when it instantiates the resource-based policy on each resource shared using this managed permission. The <code>Resource</code> comes from the ARN of the specific resource that you are sharing. The <code>Principal</code> comes from the list of identities added to the resource share.</p>',
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ),
  }),
  response: CreatePermissionVersionResponseSchema,
})

export const postCreateresourceshareHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    name: v.pipe(v.string(), v.description('Specifies the name of the resource share.')),
    resourceArns: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          'Specifies a list of one or more ARNs of the resources to associate with the resource share.',
        ),
      ),
    ),
    principals: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          '<p>Specifies a list of one or more principals to associate with the resource share.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(TagSchema),
        v.description(
          "Specifies one or more tags to attach to the resource share itself. It doesn't attach the tags to the resources associated with the resource share.",
        ),
      ),
    ),
    allowExternalPrincipals: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether principals outside your organization in Organizations can be associated with a resource share. A value of <code>true</code> lets you share with individual Amazon Web Services accounts that are <i>not</i> in your organization. A value of <code>false</code> only has meaning if your account is a member of an Amazon Web Services Organization. The default value is <code>true</code>.',
        ),
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ),
    permissionArns: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the RAM permission to associate with the resource share. If you do not specify an ARN for the permission, RAM automatically attaches the default version of the permission for each resource type. You can associate only one permission with each resource type included in the resource share.',
        ),
      ),
    ),
  }),
  response: CreateResourceShareResponseSchema,
})

export const deleteDeletepermissionPermissionArnHandler = defineHandler({
  query: v.object({ permissionArn: v.string(), clientToken: v.optional(v.string()) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeletePermissionResponseSchema,
})

export const deleteDeletepermissionversionPermissionArnPermissionVersionHandler = defineHandler({
  query: v.object({
    permissionArn: v.string(),
    permissionVersion: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    clientToken: v.optional(v.string()),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeletePermissionVersionResponseSchema,
})

export const deleteDeleteresourceshareResourceShareArnHandler = defineHandler({
  query: v.object({ resourceShareArn: v.string(), clientToken: v.optional(v.string()) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteResourceShareResponseSchema,
})

export const postDisassociateresourceshareHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceShareArn: v.pipe(
      v.string(),
      v.description(
        'Specifies <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove resources or principals from.',
      ),
    ),
    resourceArns: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> for one or more resources that you want to remove from the resource share. After the operation runs, these resources are no longer shared with principals associated with the resource share.',
        ),
      ),
    ),
    principals: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          '<p>Specifies a list of one or more principals that no longer are to have access to the resources in this resource share.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        ),
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ),
  }),
  response: DisassociateResourceShareResponseSchema,
})

export const postDisassociateresourcesharepermissionHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceShareArn: v.pipe(
      v.string(),
      v.description(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove the managed permission from.',
      ),
    ),
    permissionArn: v.pipe(
      v.string(),
      v.description(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission to disassociate from the resource share. Changes to permissions take effect immediately.',
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ),
  }),
  response: DisassociateResourceSharePermissionResponseSchema,
})

export const postEnablesharingwithawsorganizationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: EnableSharingWithAwsOrganizationResponseSchema,
})

export const postGetpermissionHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    permissionArn: v.pipe(
      v.string(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the permission whose contents you want to retrieve. To find the ARN for a permission, use either the <a>ListPermissions</a> operation or go to the <a href="https://console.aws.amazon.com/ram/home#Permissions:">Permissions library</a> page in the RAM console and then choose the name of the permission. The ARN is displayed on the detail page.',
      ),
    ),
    permissionVersion: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "<p>Specifies the version number of the RAM permission to retrieve. If you don't specify this parameter, the operation retrieves the default version.</p> <p>To see the list of available versions, use <a>ListPermissionVersions</a>.</p>",
        ),
      ),
    ),
  }),
  response: GetPermissionResponseSchema,
})

export const postGetresourcepoliciesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceArns: v.pipe(
      v.array(StringSchema),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources whose policies you want to retrieve.',
      ),
    ),
    principal: v.optional(v.pipe(v.string(), v.description('Specifies the principal.'))),
    nextToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ),
  }),
  response: GetResourcePoliciesResponseSchema,
})

export const postGetresourceshareassociationsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    associationType: v.pipe(
      v.picklist(['PRINCIPAL', 'RESOURCE']),
      v.description(
        '<p>Specifies whether you want to retrieve the associations that involve a specified resource or principal.</p> <ul> <li> <p> <code>PRINCIPAL</code> – list the principals whose associations you want to see.</p> </li> <li> <p> <code>RESOURCE</code> – list the resources whose associations you want to see.</p> </li> </ul>',
      ),
    ),
    resourceShareArns: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share whose associations you want to retrieve.',
        ),
      ),
    ),
    resourceArn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of a resource whose resource shares you want to retrieve.</p> <p>You cannot specify this parameter if the association type is <code>PRINCIPAL</code>.</p>',
        ),
      ),
    ),
    principal: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>Specifies the ID of the principal whose resource shares you want to retrieve. This can be an Amazon Web Services account ID, an organization ID, an organizational unit ID, or the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an individual IAM user or role.</p> <p>You cannot specify this parameter if the association type is <code>RESOURCE</code>.</p>',
        ),
      ),
    ),
    associationStatus: v.optional(
      v.pipe(
        v.picklist(['ASSOCIATING', 'ASSOCIATED', 'FAILED', 'DISASSOCIATING', 'DISASSOCIATED']),
        v.description(
          'Specifies that you want to retrieve only associations that have this status.',
        ),
      ),
    ),
    nextToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ),
  }),
  response: GetResourceShareAssociationsResponseSchema,
})

export const postGetresourceshareinvitationsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      resourceShareInvitationArns: v.pipe(
        v.array(StringSchema),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resource share invitations you want information about.',
        ),
      ),
      resourceShareArns: v.pipe(
        v.array(StringSchema),
        v.description(
          'Specifies that you want details about invitations only for the resource shares described by this list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> ',
        ),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    }),
  ),
  response: GetResourceShareInvitationsResponseSchema,
})

export const postGetresourcesharesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceShareArns: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of individual resource shares that you want information about.',
        ),
      ),
    ),
    resourceShareStatus: v.optional(
      v.pipe(
        v.picklist(['PENDING', 'ACTIVE', 'FAILED', 'DELETING', 'DELETED']),
        v.description(
          'Specifies that you want to retrieve details of only those resource shares that have this status.',
        ),
      ),
    ),
    resourceOwner: v.pipe(
      v.picklist(['SELF', 'OTHER-ACCOUNTS']),
      v.description(
        '<p>Specifies that you want to retrieve details of only those resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resource shares that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resource shares that other accounts share with your account</p> </li> </ul>',
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the name of an individual resource share that you want to retrieve details about.',
        ),
      ),
    ),
    tagFilters: v.optional(
      v.pipe(
        v.array(TagFilterSchema),
        v.description(
          'Specifies that you want to retrieve details of only those resource shares that match the specified tag keys and values.',
        ),
      ),
    ),
    nextToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ),
    permissionArn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies that you want to retrieve details of only those resource shares that use the managed permission with this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
        ),
      ),
    ),
    permissionVersion: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Specifies that you want to retrieve details for only those resource shares that use the specified version of the managed permission.',
        ),
      ),
    ),
  }),
  response: GetResourceSharesResponseSchema,
})

export const postListpendinginvitationresourcesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceShareInvitationArn: v.pipe(
      v.string(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation. You can use <a>GetResourceShareInvitations</a> to find the ARN of the invitation.',
      ),
    ),
    nextToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ),
    resourceRegionScope: v.optional(
      v.pipe(
        v.picklist(['ALL', 'REGIONAL', 'GLOBAL']),
        v.description(
          '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
        ),
      ),
    ),
  }),
  response: ListPendingInvitationResourcesResponseSchema,
})

export const postListpermissionassociationsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      permissionArn: v.pipe(
        v.string(),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission.',
        ),
      ),
      permissionVersion: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Specifies that you want to list only those associations with resource shares that use this version of the managed permission. If you don't provide a value for this parameter, then the operation returns information about associations with resource shares that use any version of the managed permission.",
        ),
      ),
      associationStatus: v.pipe(
        v.picklist(['ASSOCIATING', 'ASSOCIATED', 'FAILED', 'DISASSOCIATING', 'DISASSOCIATED']),
        v.description(
          'Specifies that you want to list only those associations with resource shares that match this status.',
        ),
      ),
      resourceType: v.pipe(
        v.string(),
        v.description(
          'Specifies that you want to list only those associations with resource shares that include at least one resource of this resource type.',
        ),
      ),
      featureSet: v.pipe(
        v.picklist(['CREATED_FROM_POLICY', 'PROMOTING_TO_STANDARD', 'STANDARD']),
        v.description(
          'Specifies that you want to list only those associations with resource shares that have a <code>featureSet</code> with this value.',
        ),
      ),
      defaultVersion: v.pipe(
        v.boolean(),
        v.description(
          '<p>When <code>true</code>, specifies that you want to list only those associations with resource shares that use the default version of the specified managed permission.</p> <p>When <code>false</code> (the default value), lists associations with resource shares that use any version of the specified managed permission.</p>',
        ),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    }),
  ),
  response: ListPermissionAssociationsResponseSchema,
})

export const postListpermissionversionsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    permissionArn: v.pipe(
      v.string(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the RAM permission whose versions you want to list. You can use the <code>permissionVersion</code> parameter on the <a>AssociateResourceSharePermission</a> operation to specify a non-default version to attach.',
      ),
    ),
    nextToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ),
  }),
  response: ListPermissionVersionsResponseSchema,
})

export const postListpermissionsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      resourceType: v.pipe(
        v.string(),
        v.description(
          '<p>Specifies that you want to list only those permissions that apply to the specified resource type. This parameter is not case sensitive.</p> <p>For example, to list only permissions that apply to Amazon EC2 subnets, specify <code>ec2:subnet</code>. You can use the <a>ListResourceTypes</a> operation to get the specific string required.</p>',
        ),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
      permissionType: v.pipe(
        v.picklist(['ALL', 'AWS_MANAGED', 'CUSTOMER_MANAGED']),
        v.description(
          "<p>Specifies that you want to list only permissions of this type:</p> <ul> <li> <p> <code>AWS</code> – returns only Amazon Web Services managed permissions.</p> </li> <li> <p> <code>LOCAL</code> – returns only customer managed permissions</p> </li> <li> <p> <code>ALL</code> – returns both Amazon Web Services managed permissions and customer managed permissions.</p> </li> </ul> <p>If you don't specify this parameter, the default is <code>All</code>.</p>",
        ),
      ),
    }),
  ),
  response: ListPermissionsResponseSchema,
})

export const postListprincipalsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceOwner: v.pipe(
      v.picklist(['SELF', 'OTHER-ACCOUNTS']),
      v.description(
        '<p>Specifies that you want to list information for only resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – principals that your account is sharing resources with</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – principals that are sharing resources with your account</p> </li> </ul>',
      ),
    ),
    resourceArn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies that you want to list principal information for the resource share with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a>.',
        ),
      ),
    ),
    principals: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          '<p>Specifies that you want to list information for only the listed principals.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
        ),
      ),
    ),
    resourceType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>Specifies that you want to list information for only principals associated with resource shares that include the specified resource type.</p> <p>For a list of valid values, query the <a>ListResourceTypes</a> operation.</p>',
        ),
      ),
    ),
    resourceShareArns: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          'Specifies that you want to list information for only principals associated with the resource shares specified by a list the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
        ),
      ),
    ),
    nextToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ),
  }),
  response: ListPrincipalsResponseSchema,
})

export const postListreplacepermissionassociationsworkHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      workIds: v.pipe(
        v.array(StringSchema),
        v.description(
          'A list of IDs. These values come from the <code>id</code>field of the <code>replacePermissionAssociationsWork</code>structure returned by the <a>ReplacePermissionAssociations</a> operation. ',
        ),
      ),
      status: v.pipe(
        v.picklist(['IN_PROGRESS', 'COMPLETED', 'FAILED']),
        v.description(
          'Specifies that you want to see only the details about requests with a status that matches this value.',
        ),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    }),
  ),
  response: ListReplacePermissionAssociationsWorkResponseSchema,
})

export const postListresourcesharepermissionsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceShareArn: v.pipe(
      v.string(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share for which you want to retrieve the associated permissions.',
      ),
    ),
    nextToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ),
  }),
  response: ListResourceSharePermissionsResponseSchema,
})

export const postListresourcetypesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
      resourceRegionScope: v.pipe(
        v.picklist(['ALL', 'REGIONAL', 'GLOBAL']),
        v.description(
          '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
        ),
      ),
    }),
  ),
  response: ListResourceTypesResponseSchema,
})

export const postListresourcesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceOwner: v.pipe(
      v.picklist(['SELF', 'OTHER-ACCOUNTS']),
      v.description(
        '<p>Specifies that you want to list only the resource shares that match the following:</p> <ul> <li> <p> <b> <code>SELF</code> </b> – resources that your account shares with other accounts</p> </li> <li> <p> <b> <code>OTHER-ACCOUNTS</code> </b> – resources that other accounts share with your account</p> </li> </ul>',
      ),
    ),
    principal: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies that you want to list only the resource shares that are associated with the specified principal.',
        ),
      ),
    ),
    resourceType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>Specifies that you want to list only the resource shares that include resources of the specified resource type.</p> <p>For valid values, query the <a>ListResourceTypes</a> operation.</p>',
        ),
      ),
    ),
    resourceArns: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          'Specifies that you want to list only the resource shares that include resources with the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
        ),
      ),
    ),
    resourceShareArns: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          'Specifies that you want to list only resources in the resource shares identified by the specified <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.',
        ),
      ),
    ),
    nextToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
        ),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
        v.description(
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        ),
      ),
    ),
    resourceRegionScope: v.optional(
      v.pipe(
        v.picklist(['ALL', 'REGIONAL', 'GLOBAL']),
        v.description(
          '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
        ),
      ),
    ),
  }),
  response: ListResourcesResponseSchema,
})

export const postPromotepermissioncreatedfrompolicyHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    permissionArn: v.pipe(
      v.string(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the <code>CREATED_FROM_POLICY</code> permission that you want to promote. You can get this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> by calling the <a>ListResourceSharePermissions</a> operation.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Specifies a name for the promoted customer managed permission.'),
    ),
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ),
  }),
  response: PromotePermissionCreatedFromPolicyResponseSchema,
})

export const postPromoteresourcesharecreatedfrompolicyResourceShareArnHandler = defineHandler({
  query: v.object({ resourceShareArn: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: PromoteResourceShareCreatedFromPolicyResponseSchema,
})

export const postRejectresourceshareinvitationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceShareInvitationArn: v.pipe(
      v.string(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the invitation that you want to reject.',
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ),
  }),
  response: RejectResourceShareInvitationResponseSchema,
})

export const postReplacepermissionassociationsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    fromPermissionArn: v.pipe(
      v.string(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to replace.',
      ),
    ),
    fromPermissionVersion: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Specifies that you want to updated the permissions for only those resource shares that use the specified version of the managed permission.',
        ),
      ),
    ),
    toPermissionArn: v.pipe(
      v.string(),
      v.description(
        '<p>Specifies the ARN of the managed permission that you want to associate with resource shares in place of the one specified by <code>fromPerssionArn</code> and <code>fromPermissionVersion</code>.</p> <p>The operation always associates the version that is currently the default for the specified managed permission.</p>',
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ),
  }),
  response: ReplacePermissionAssociationsResponseSchema,
})

export const postSetdefaultpermissionversionHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    permissionArn: v.pipe(
      v.string(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the customer managed permission whose default version you want to change.',
      ),
    ),
    permissionVersion: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Specifies the version number that you want to designate as the default for customer managed permission. To see a list of all available version numbers, use <a>ListPermissionVersions</a>.',
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ),
  }),
  response: SetDefaultPermissionVersionResponseSchema,
})

export const postTagresourceHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceShareArn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add tags to. You must specify <i>either</i> <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
        ),
      ),
    ),
    tags: v.pipe(
      v.array(TagSchema),
      v.description(
        'A list of one or more tag key and value pairs. The tag key must be present and not be an empty string. The tag value must be present but can be an empty string.',
      ),
    ),
    resourceArn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to add tags to. You must specify <i>either</i> <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
        ),
      ),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const postUntagresourceHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceShareArn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove tags from. The tags are removed from the resource share, not the resources in the resource share. You must specify either <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
        ),
      ),
    ),
    tagKeys: v.pipe(
      v.array(TagKeySchema),
      v.description('Specifies a list of one or more tag keys that you want to remove.'),
    ),
    resourceArn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to remove tags from. You must specify either <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
        ),
      ),
    ),
  }),
  response: UntagResourceResponseSchema,
})

export const postUpdateresourceshareHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceShareArn: v.pipe(
      v.string(),
      v.description(
        'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to modify.',
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('If specified, the new name that you want to attach to the resource share.'),
      ),
    ),
    allowExternalPrincipals: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether principals outside your organization in Organizations can be associated with a resource share.',
        ),
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
        ),
      ),
    ),
  }),
  response: UpdateResourceShareResponseSchema,
})
