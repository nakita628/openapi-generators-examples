import { t } from 'elysia'

export const StringSchema = t.String()

export const DateTimeSchema = t.Date()

export const ResourceShareInvitationStatusSchema = t.UnionEnum(
  ['PENDING', 'ACCEPTED', 'REJECTED', 'EXPIRED'],
  { default: undefined },
)

export const ResourceShareAssociationTypeSchema = t.UnionEnum(['PRINCIPAL', 'RESOURCE'], {
  default: undefined,
})

export const ResourceShareAssociationStatusSchema = t.UnionEnum(
  ['ASSOCIATING', 'ASSOCIATED', 'FAILED', 'DISASSOCIATING', 'DISASSOCIATED'],
  { default: undefined },
)

export const BooleanSchema = t.Boolean()

export const ResourceShareAssociationSchema = t.Object(
  {
    resourceShareArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceShareName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    associatedEntity: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    associationType: t.Optional(t.Intersect([ResourceShareAssociationTypeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ResourceShareAssociationStatusSchema, t.Unknown()])),
    statusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    external: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an association between a resource share and either a principal or a resource.',
  },
)

export const ResourceShareAssociationListSchema = t.Array(ResourceShareAssociationSchema)

export const ResourceShareInvitationSchema = t.Object(
  {
    resourceShareInvitationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceShareName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceShareArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    senderAccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    receiverAccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    invitationTimestamp: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ResourceShareInvitationStatusSchema, t.Unknown()])),
    resourceShareAssociations: t.Optional(
      t.Intersect([ResourceShareAssociationListSchema, t.Unknown()]),
    ),
    receiverArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an invitation for an Amazon Web Services account to join a resource share.',
  },
)

export const AcceptResourceShareInvitationResponseSchema = t.Object({
  resourceShareInvitation: t.Optional(t.Intersect([ResourceShareInvitationSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const MalformedArnExceptionSchema = t.Unknown()

export const OperationNotPermittedExceptionSchema = t.Unknown()

export const ResourceShareInvitationArnNotFoundExceptionSchema = t.Unknown()

export const ResourceShareInvitationAlreadyAcceptedExceptionSchema = t.Unknown()

export const ResourceShareInvitationAlreadyRejectedExceptionSchema = t.Unknown()

export const ResourceShareInvitationExpiredExceptionSchema = t.Unknown()

export const ServerInternalExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const InvalidClientTokenExceptionSchema = t.Unknown()

export const IdempotentParameterMismatchExceptionSchema = t.Unknown()

export const AssociateResourceShareResponseSchema = t.Object({
  resourceShareAssociations: t.Optional(
    t.Intersect([ResourceShareAssociationListSchema, t.Unknown()]),
  ),
  clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UnknownResourceExceptionSchema = t.Unknown()

export const InvalidStateTransitionExceptionSchema = t.Unknown()

export const ResourceShareLimitExceededExceptionSchema = t.Unknown()

export const InvalidParameterExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const AssociateResourceSharePermissionResponseSchema = t.Object({
  returnValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PermissionTypeSchema = t.UnionEnum(['CUSTOMER_MANAGED', 'AWS_MANAGED'], {
  default: undefined,
})

export const PermissionFeatureSetSchema = t.UnionEnum(
  ['CREATED_FROM_POLICY', 'PROMOTING_TO_STANDARD', 'STANDARD'],
  { default: undefined },
)

export const TagKeySchema = t.String()

export const TagValueSchema = t.String()

export const TagSchema = t.Object(
  {
    key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A structure containing a tag. A tag is metadata that you can attach to your resources to help organize and categorize them. You can also use them to help you secure your resources. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_tags.html">Controlling access to Amazon Web Services resources using tags</a>.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference Guide</i>.</p>',
  },
)

export const TagListSchema = t.Array(TagSchema)

export const ResourceSharePermissionSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    defaultVersion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    isResourceTypeDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    permissionType: t.Optional(t.Intersect([PermissionTypeSchema, t.Unknown()])),
    featureSet: t.Optional(t.Intersect([PermissionFeatureSetSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Information about an RAM permission.' },
)

export const CreatePermissionResponseSchema = t.Object({
  permission: t.Optional(t.Intersect([ResourceSharePermissionSummarySchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InvalidPolicyExceptionSchema = t.Unknown()

export const PermissionAlreadyExistsExceptionSchema = t.Unknown()

export const MalformedPolicyTemplateExceptionSchema = t.Unknown()

export const PermissionLimitExceededExceptionSchema = t.Unknown()

export const PermissionStatusSchema = t.UnionEnum(
  ['ATTACHABLE', 'UNATTACHABLE', 'DELETING', 'DELETED'],
  { default: undefined },
)

export const ResourceSharePermissionDetailSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    defaultVersion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    permission: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    isResourceTypeDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    permissionType: t.Optional(t.Intersect([PermissionTypeSchema, t.Unknown()])),
    featureSet: t.Optional(t.Intersect([PermissionFeatureSetSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([PermissionStatusSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Information about a RAM managed permission.' },
)

export const CreatePermissionVersionResponseSchema = t.Object({
  permission: t.Optional(ResourceSharePermissionDetailSchema),
  clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PermissionVersionsLimitExceededExceptionSchema = t.Unknown()

export const ResourceShareStatusSchema = t.UnionEnum(
  ['PENDING', 'ACTIVE', 'FAILED', 'DELETING', 'DELETED'],
  { default: undefined },
)

export const ResourceShareFeatureSetSchema = t.UnionEnum(
  ['CREATED_FROM_POLICY', 'PROMOTING_TO_STANDARD', 'STANDARD'],
  { default: undefined },
)

export const ResourceShareSchema = t.Object(
  {
    resourceShareArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    owningAccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    allowExternalPrincipals: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ResourceShareStatusSchema, t.Unknown()])),
    statusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    featureSet: t.Optional(t.Intersect([ResourceShareFeatureSetSchema, t.Unknown()])),
  },
  { description: 'Describes a resource share in RAM.' },
)

export const CreateResourceShareResponseSchema = t.Object({
  resourceShare: t.Optional(t.Intersect([ResourceShareSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TagPolicyViolationExceptionSchema = t.Unknown()

export const DeletePermissionResponseSchema = t.Object({
  returnValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  permissionStatus: t.Optional(t.Intersect([PermissionStatusSchema, t.Unknown()])),
})

export const DeletePermissionVersionResponseSchema = t.Object({
  returnValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  permissionStatus: t.Optional(t.Intersect([PermissionStatusSchema, t.Unknown()])),
})

export const DeleteResourceShareResponseSchema = t.Object({
  returnValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DisassociateResourceShareResponseSchema = t.Object({
  resourceShareAssociations: t.Optional(
    t.Intersect([ResourceShareAssociationListSchema, t.Unknown()]),
  ),
  clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DisassociateResourceSharePermissionResponseSchema = t.Object({
  returnValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const EnableSharingWithAwsOrganizationResponseSchema = t.Object({
  returnValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const GetPermissionResponseSchema = t.Object({
  permission: t.Optional(t.Intersect([ResourceSharePermissionDetailSchema, t.Unknown()])),
})

export const PolicySchema = t.String()

export const PolicyListSchema = t.Array(PolicySchema)

export const GetResourcePoliciesResponseSchema = t.Object({
  policies: t.Optional(t.Intersect([PolicyListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const ResourceArnNotFoundExceptionSchema = t.Unknown()

export const GetResourceShareAssociationsResponseSchema = t.Object({
  resourceShareAssociations: t.Optional(
    t.Intersect([ResourceShareAssociationListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ResourceShareInvitationListSchema = t.Array(ResourceShareInvitationSchema)

export const GetResourceShareInvitationsResponseSchema = t.Object({
  resourceShareInvitations: t.Optional(
    t.Intersect([ResourceShareInvitationListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InvalidMaxResultsExceptionSchema = t.Unknown()

export const ResourceShareListSchema = t.Array(ResourceShareSchema)

export const GetResourceSharesResponseSchema = t.Object({
  resourceShares: t.Optional(t.Intersect([ResourceShareListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TagValueListSchema = t.Array(TagValueSchema)

export const TagFilterSchema = t.Object(
  {
    tagKey: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    tagValues: t.Optional(t.Intersect([TagValueListSchema, t.Unknown()])),
  },
  {
    description:
      'A tag key and optional list of possible values that you can use to filter results for tagged resources.',
  },
)

export const ResourceStatusSchema = t.UnionEnum(
  ['AVAILABLE', 'ZONAL_RESOURCE_INACCESSIBLE', 'LIMIT_EXCEEDED', 'UNAVAILABLE', 'PENDING'],
  { default: undefined },
)

export const ResourceRegionScopeSchema = t.UnionEnum(['REGIONAL', 'GLOBAL'], { default: undefined })

export const ResourceSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceShareArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ResourceStatusSchema, t.Unknown()])),
    statusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    resourceRegionScope: t.Optional(t.Intersect([ResourceRegionScopeSchema, t.Unknown()])),
  },
  { description: 'Describes a resource associated with a resource share in RAM.' },
)

export const ResourceListSchema = t.Array(ResourceSchema)

export const ListPendingInvitationResourcesResponseSchema = t.Object({
  resources: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const MissingRequiredParameterExceptionSchema = t.Unknown()

export const AssociatedPermissionSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    permissionVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    defaultVersion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    featureSet: t.Optional(t.Intersect([PermissionFeatureSetSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    resourceShareArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description: 'An object that describes a managed permission associated with a resource share.',
  },
)

export const AssociatedPermissionListSchema = t.Array(AssociatedPermissionSchema)

export const ListPermissionAssociationsResponseSchema = t.Object({
  permissions: t.Optional(t.Intersect([AssociatedPermissionListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ResourceSharePermissionListSchema = t.Array(ResourceSharePermissionSummarySchema)

export const ListPermissionVersionsResponseSchema = t.Object({
  permissions: t.Optional(t.Intersect([ResourceSharePermissionListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListPermissionsResponseSchema = t.Object({
  permissions: t.Optional(t.Intersect([ResourceSharePermissionListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PrincipalSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceShareArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    external: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes a principal for use with Resource Access Manager.' },
)

export const PrincipalListSchema = t.Array(PrincipalSchema)

export const ListPrincipalsResponseSchema = t.Object({
  principals: t.Optional(t.Intersect([PrincipalListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ReplacePermissionAssociationsWorkStatusSchema = t.UnionEnum(
  ['IN_PROGRESS', 'COMPLETED', 'FAILED'],
  { default: undefined },
)

export const ReplacePermissionAssociationsWorkSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    fromPermissionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    fromPermissionVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    toPermissionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    toPermissionVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ReplacePermissionAssociationsWorkStatusSchema, t.Unknown()])),
    statusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  {
    description:
      'A structure that represents the background work that RAM performs when you invoke the <a>ReplacePermissionAssociations</a> operation.',
  },
)

export const ReplacePermissionAssociationsWorkListSchema = t.Array(
  ReplacePermissionAssociationsWorkSchema,
)

export const ListReplacePermissionAssociationsWorkResponseSchema = t.Object({
  replacePermissionAssociationsWorks: t.Optional(
    t.Intersect([ReplacePermissionAssociationsWorkListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListResourceSharePermissionsResponseSchema = t.Object({
  permissions: t.Optional(t.Intersect([ResourceSharePermissionListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ServiceNameAndResourceTypeSchema = t.Object(
  {
    resourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    serviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceRegionScope: t.Optional(t.Intersect([ResourceRegionScopeSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a shareable resource type and the Amazon Web Services service to which resources of that type belong.',
  },
)

export const ServiceNameAndResourceTypeListSchema = t.Array(ServiceNameAndResourceTypeSchema)

export const ListResourceTypesResponseSchema = t.Object({
  resourceTypes: t.Optional(t.Intersect([ServiceNameAndResourceTypeListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListResourcesResponseSchema = t.Object({
  resources: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InvalidResourceTypeExceptionSchema = t.Unknown()

export const PromotePermissionCreatedFromPolicyResponseSchema = t.Object({
  permission: t.Optional(ResourceSharePermissionSummarySchema),
  clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PromoteResourceShareCreatedFromPolicyResponseSchema = t.Object({
  returnValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const UnmatchedPolicyPermissionExceptionSchema = t.Unknown()

export const RejectResourceShareInvitationResponseSchema = t.Object({
  resourceShareInvitation: t.Optional(t.Intersect([ResourceShareInvitationSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ReplacePermissionAssociationsResponseSchema = t.Object({
  replacePermissionAssociationsWork: t.Optional(
    t.Intersect([ReplacePermissionAssociationsWorkSchema, t.Unknown()]),
  ),
  clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SetDefaultPermissionVersionResponseSchema = t.Object({
  returnValue: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const TagLimitExceededExceptionSchema = t.Unknown()

export const UntagResourceResponseSchema = t.Object({})

export const UpdateResourceShareResponseSchema = t.Object({
  resourceShare: t.Optional(t.Intersect([ResourceShareSchema, t.Unknown()])),
  clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AcceptResourceShareInvitationRequestSchema = t.Object(
  {
    resourceShareInvitationArn: t.Intersect([StringSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'AcceptResourceShareInvitationRequest' },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const AssociateResourceSharePermissionRequestSchema = t.Object(
  {
    resourceShareArn: t.Intersect([StringSchema, t.Unknown()]),
    permissionArn: t.Intersect([StringSchema, t.Unknown()]),
    replace: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    permissionVersion: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'AssociateResourceSharePermissionRequest' },
)

export const ResourceArnListSchema = t.Array(StringSchema)

export const PrincipalArnOrIdListSchema = t.Array(StringSchema)

export const AssociateResourceShareRequestSchema = t.Object(
  {
    resourceShareArn: t.Intersect([StringSchema, t.Unknown()]),
    resourceArns: t.Optional(t.Intersect([ResourceArnListSchema, t.Unknown()])),
    principals: t.Optional(t.Intersect([PrincipalArnOrIdListSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'AssociateResourceShareRequest' },
)

export const PermissionNameSchema = t.String({ pattern: '[\\w.-]*', minLength: 1, maxLength: 36 })

export const CreatePermissionRequestSchema = t.Object(
  {
    name: t.Intersect([PermissionNameSchema, t.Unknown()]),
    resourceType: t.Intersect([StringSchema, t.Unknown()]),
    policyTemplate: t.Intersect([PolicySchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreatePermissionRequest' },
)

export const CreatePermissionVersionRequestSchema = t.Object(
  {
    permissionArn: t.Intersect([StringSchema, t.Unknown()]),
    policyTemplate: t.Intersect([PolicySchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreatePermissionVersionRequest' },
)

export const PermissionArnListSchema = t.Array(StringSchema)

export const CreateResourceShareRequestSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    resourceArns: t.Optional(t.Intersect([ResourceArnListSchema, t.Unknown()])),
    principals: t.Optional(t.Intersect([PrincipalArnOrIdListSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    allowExternalPrincipals: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    permissionArns: t.Optional(t.Intersect([PermissionArnListSchema, t.Unknown()])),
  },
  { title: 'CreateResourceShareRequest' },
)

export const DeletePermissionRequestSchema = t.Object({}, { title: 'DeletePermissionRequest' })

export const DeletePermissionVersionRequestSchema = t.Object(
  {},
  { title: 'DeletePermissionVersionRequest' },
)

export const DeleteResourceShareRequestSchema = t.Object(
  {},
  { title: 'DeleteResourceShareRequest' },
)

export const DisassociateResourceSharePermissionRequestSchema = t.Object(
  {
    resourceShareArn: t.Intersect([StringSchema, t.Unknown()]),
    permissionArn: t.Intersect([StringSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DisassociateResourceSharePermissionRequest' },
)

export const DisassociateResourceShareRequestSchema = t.Object(
  {
    resourceShareArn: t.Intersect([StringSchema, t.Unknown()]),
    resourceArns: t.Optional(t.Intersect([ResourceArnListSchema, t.Unknown()])),
    principals: t.Optional(t.Intersect([PrincipalArnOrIdListSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DisassociateResourceShareRequest' },
)

export const EnableSharingWithAwsOrganizationRequestSchema = t.Object(
  {},
  { title: 'EnableSharingWithAwsOrganizationRequest' },
)

export const GetPermissionRequestSchema = t.Object(
  {
    permissionArn: t.Intersect([StringSchema, t.Unknown()]),
    permissionVersion: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'GetPermissionRequest' },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 500 })

export const GetResourcePoliciesRequestSchema = t.Object(
  {
    resourceArns: t.Intersect([ResourceArnListSchema, t.Unknown()]),
    principal: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetResourcePoliciesRequest' },
)

export const ResourceShareArnListSchema = t.Array(StringSchema)

export const GetResourceShareAssociationsRequestSchema = t.Object(
  {
    associationType: t.Intersect([ResourceShareAssociationTypeSchema, t.Unknown()]),
    resourceShareArns: t.Optional(t.Intersect([ResourceShareArnListSchema, t.Unknown()])),
    resourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    principal: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    associationStatus: t.Optional(t.Intersect([ResourceShareAssociationStatusSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetResourceShareAssociationsRequest' },
)

export const ResourceShareInvitationArnListSchema = t.Array(StringSchema)

export const GetResourceShareInvitationsRequestSchema = t.Object(
  {
    resourceShareInvitationArns: t.Optional(
      t.Intersect([ResourceShareInvitationArnListSchema, t.Unknown()]),
    ),
    resourceShareArns: t.Optional(t.Intersect([ResourceShareArnListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetResourceShareInvitationsRequest' },
)

export const ResourceOwnerSchema = t.UnionEnum(['SELF', 'OTHER-ACCOUNTS'], { default: undefined })

export const TagFiltersSchema = t.Array(TagFilterSchema)

export const GetResourceSharesRequestSchema = t.Object(
  {
    resourceShareArns: t.Optional(t.Intersect([ResourceShareArnListSchema, t.Unknown()])),
    resourceShareStatus: t.Optional(t.Intersect([ResourceShareStatusSchema, t.Unknown()])),
    resourceOwner: t.Intersect([ResourceOwnerSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tagFilters: t.Optional(t.Intersect([TagFiltersSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    permissionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    permissionVersion: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'GetResourceSharesRequest' },
)

export const ResourceRegionScopeFilterSchema = t.UnionEnum(['ALL', 'REGIONAL', 'GLOBAL'], {
  default: undefined,
})

export const ListPendingInvitationResourcesRequestSchema = t.Object(
  {
    resourceShareInvitationArn: t.Intersect([StringSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    resourceRegionScope: t.Optional(t.Intersect([ResourceRegionScopeFilterSchema, t.Unknown()])),
  },
  { title: 'ListPendingInvitationResourcesRequest' },
)

export const ListPermissionAssociationsRequestSchema = t.Object(
  {
    permissionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    permissionVersion: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    associationStatus: t.Optional(t.Intersect([ResourceShareAssociationStatusSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    featureSet: t.Optional(t.Intersect([PermissionFeatureSetSchema, t.Unknown()])),
    defaultVersion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListPermissionAssociationsRequest' },
)

export const ListPermissionVersionsRequestSchema = t.Object(
  {
    permissionArn: t.Intersect([StringSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListPermissionVersionsRequest' },
)

export const PermissionTypeFilterSchema = t.UnionEnum(['ALL', 'AWS_MANAGED', 'CUSTOMER_MANAGED'], {
  default: undefined,
})

export const ListPermissionsRequestSchema = t.Object(
  {
    resourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    permissionType: t.Optional(t.Intersect([PermissionTypeFilterSchema, t.Unknown()])),
  },
  { title: 'ListPermissionsRequest' },
)

export const ListPrincipalsRequestSchema = t.Object(
  {
    resourceOwner: t.Intersect([ResourceOwnerSchema, t.Unknown()]),
    resourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    principals: t.Optional(t.Intersect([PrincipalArnOrIdListSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceShareArns: t.Optional(t.Intersect([ResourceShareArnListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListPrincipalsRequest' },
)

export const ReplacePermissionAssociationsWorkIdListSchema = t.Array(StringSchema)

export const ListReplacePermissionAssociationsWorkRequestSchema = t.Object(
  {
    workIds: t.Optional(t.Intersect([ReplacePermissionAssociationsWorkIdListSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ReplacePermissionAssociationsWorkStatusSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListReplacePermissionAssociationsWorkRequest' },
)

export const ListResourceSharePermissionsRequestSchema = t.Object(
  {
    resourceShareArn: t.Intersect([StringSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListResourceSharePermissionsRequest' },
)

export const ListResourceTypesRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    resourceRegionScope: t.Optional(t.Intersect([ResourceRegionScopeFilterSchema, t.Unknown()])),
  },
  { title: 'ListResourceTypesRequest' },
)

export const ListResourcesRequestSchema = t.Object(
  {
    resourceOwner: t.Intersect([ResourceOwnerSchema, t.Unknown()]),
    principal: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceArns: t.Optional(t.Intersect([ResourceArnListSchema, t.Unknown()])),
    resourceShareArns: t.Optional(t.Intersect([ResourceShareArnListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    resourceRegionScope: t.Optional(t.Intersect([ResourceRegionScopeFilterSchema, t.Unknown()])),
  },
  { title: 'ListResourcesRequest' },
)

export const PromotePermissionCreatedFromPolicyRequestSchema = t.Object(
  {
    permissionArn: t.Intersect([StringSchema, t.Unknown()]),
    name: t.Intersect([StringSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'PromotePermissionCreatedFromPolicyRequest' },
)

export const PromoteResourceShareCreatedFromPolicyRequestSchema = t.Object(
  {},
  { title: 'PromoteResourceShareCreatedFromPolicyRequest' },
)

export const RejectResourceShareInvitationRequestSchema = t.Object(
  {
    resourceShareInvitationArn: t.Intersect([StringSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'RejectResourceShareInvitationRequest' },
)

export const ReplacePermissionAssociationsRequestSchema = t.Object(
  {
    fromPermissionArn: t.Intersect([StringSchema, t.Unknown()]),
    fromPermissionVersion: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    toPermissionArn: t.Intersect([StringSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ReplacePermissionAssociationsRequest' },
)

export const SetDefaultPermissionVersionRequestSchema = t.Object(
  {
    permissionArn: t.Intersect([StringSchema, t.Unknown()]),
    permissionVersion: t.Intersect([IntegerSchema, t.Unknown()]),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'SetDefaultPermissionVersionRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema)

export const TagResourceRequestSchema = t.Object(
  {
    resourceShareArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Intersect([TagListSchema, t.Unknown()]),
    resourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object(
  {
    resourceShareArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
    resourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateResourceShareRequestSchema = t.Object(
  {
    resourceShareArn: t.Intersect([StringSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    allowExternalPrincipals: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateResourceShareRequest' },
)
