import { t } from 'elysia'

export const ApplicationArnSchema = t.String({
  pattern:
    'arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:/applications/[a-z0-9]+',
})

export const AttributeGroupArnSchema = t.String({
  pattern:
    'arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:/attribute-groups/[-.\\w]+',
})

export const AssociateAttributeGroupResponseSchema = t.Object({
  applicationArn: t.Optional(t.Intersect([ApplicationArnSchema, t.Unknown()])),
  attributeGroupArn: t.Optional(t.Intersect([AttributeGroupArnSchema, t.Unknown()])),
})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ArnSchema = t.String({
  pattern:
    'arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]{2}(-gov)?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)',
  minLength: 1,
  maxLength: 1600,
})

export const AssociateResourceResponseSchema = t.Object({
  applicationArn: t.Optional(t.Intersect([ApplicationArnSchema, t.Unknown()])),
  resourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const ThrottlingExceptionSchema = t.Unknown()

export const ApplicationIdSchema = t.String({ pattern: '[a-z0-9]+', minLength: 26, maxLength: 26 })

export const NameSchema = t.String({ pattern: '[-.\\w]+', minLength: 1, maxLength: 256 })

export const DescriptionSchema = t.String({ maxLength: 1024 })

export const TimestampSchema = t.Date()

export const TagValueSchema = t.String({
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*',
  maxLength: 256,
})

export const TagsSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const ApplicationSchema = t.Object(
  {
    id: t.Optional(t.Intersect([ApplicationIdSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ApplicationArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a Amazon Web Services Service Catalog AppRegistry application that is the top-level node in a hierarchy of related cloud resource abstractions.',
  },
)

export const CreateApplicationResponseSchema = t.Object({
  application: t.Optional(t.Intersect([ApplicationSchema, t.Unknown()])),
})

export const AttributeGroupIdSchema = t.String({
  pattern: '[-.\\w]+',
  minLength: 1,
  maxLength: 256,
})

export const AttributeGroupSchema = t.Object(
  {
    id: t.Optional(t.Intersect([AttributeGroupIdSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([AttributeGroupArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a Amazon Web Services Service Catalog AppRegistry attribute group that is rich metadata which describes an application and its components.',
  },
)

export const CreateAttributeGroupResponseSchema = t.Object({
  attributeGroup: t.Optional(t.Intersect([AttributeGroupSchema, t.Unknown()])),
})

export const ApplicationSummarySchema = t.Object(
  {
    id: t.Optional(t.Intersect([ApplicationIdSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ApplicationArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Summary of a Amazon Web Services Service Catalog AppRegistry application.' },
)

export const DeleteApplicationResponseSchema = t.Object({
  application: t.Optional(t.Intersect([ApplicationSummarySchema, t.Unknown()])),
})

export const CreatedBySchema = t.String({
  pattern: '^(?!-)([a-z0-9-]+\\.)+(aws\\.internal|amazonaws\\.com(\\.cn)?)$',
  minLength: 1,
  maxLength: 128,
})

export const AttributeGroupSummarySchema = t.Object(
  {
    id: t.Optional(t.Intersect([AttributeGroupIdSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([AttributeGroupArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
  },
  { description: 'Summary of a Amazon Web Services Service Catalog AppRegistry attribute group.' },
)

export const DeleteAttributeGroupResponseSchema = t.Object({
  attributeGroup: t.Optional(t.Intersect([AttributeGroupSummarySchema, t.Unknown()])),
})

export const DisassociateAttributeGroupResponseSchema = t.Object({
  applicationArn: t.Optional(t.Intersect([ApplicationArnSchema, t.Unknown()])),
  attributeGroupArn: t.Optional(t.Intersect([AttributeGroupArnSchema, t.Unknown()])),
})

export const DisassociateResourceResponseSchema = t.Object({
  applicationArn: t.Optional(t.Intersect([ApplicationArnSchema, t.Unknown()])),
  resourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const AssociationCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ResourceGroupStateSchema = t.UnionEnum(
  ['CREATING', 'CREATE_COMPLETE', 'CREATE_FAILED', 'UPDATING', 'UPDATE_COMPLETE', 'UPDATE_FAILED'],
  { default: undefined },
)

export const StringSchema = t.String()

export const ResourceGroupSchema = t.Object(
  {
    state: t.Optional(t.Intersect([ResourceGroupStateSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The information about the resource group integration.' },
)

export const IntegrationsSchema = t.Object(
  { resourceGroup: t.Optional(t.Intersect([ResourceGroupSchema, t.Unknown()])) },
  { description: ' The information about the service integration.' },
)

export const GetApplicationResponseSchema = t.Object({
  id: t.Optional(t.Intersect([ApplicationIdSchema, t.Unknown()])),
  arn: t.Optional(t.Intersect([ApplicationArnSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  associatedResourceCount: t.Optional(t.Intersect([AssociationCountSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  integrations: t.Optional(t.Intersect([IntegrationsSchema, t.Unknown()])),
})

export const ResourceSpecifierSchema = t.String({ pattern: '\\S+', minLength: 1, maxLength: 256 })

export const StackArnSchema = t.String({
  pattern:
    'arn:aws[-a-z]*:cloudformation:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:stack/[a-zA-Z][-A-Za-z0-9]{0,127}/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}',
})

export const ResourceIntegrationsSchema = t.Object(
  { resourceGroup: t.Optional(t.Intersect([ResourceGroupSchema, t.Unknown()])) },
  { description: 'The service integration information about the resource.' },
)

export const ResourceSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceSpecifierSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([StackArnSchema, t.Unknown()])),
    associationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    integrations: t.Optional(t.Intersect([ResourceIntegrationsSchema, t.Unknown()])),
  },
  { description: ' The information about the resource.' },
)

export const GetAssociatedResourceResponseSchema = t.Object({
  resource: t.Optional(t.Intersect([ResourceSchema, t.Unknown()])),
})

export const AttributesSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 8000,
})

export const GetAttributeGroupResponseSchema = t.Object({
  id: t.Optional(t.Intersect([AttributeGroupIdSchema, t.Unknown()])),
  arn: t.Optional(t.Intersect([AttributeGroupArnSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
  creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  createdBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
})

export const TagKeyConfigSchema = t.String({
  pattern: '^(?!\\s+$)[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*',
  minLength: 0,
  maxLength: 128,
})

export const TagQueryConfigurationSchema = t.Object(
  { tagKey: t.Optional(t.Intersect([TagKeyConfigSchema, t.Unknown()])) },
  {
    description:
      ' The definition of <code>tagQuery</code>. Specifies which resources are associated with an application. ',
  },
)

export const AppRegistryConfigurationSchema = t.Object(
  { tagQueryConfiguration: t.Optional(t.Intersect([TagQueryConfigurationSchema, t.Unknown()])) },
  { description: ' Includes all of the AppRegistry settings. ' },
)

export const GetConfigurationResponseSchema = t.Object({
  configuration: t.Optional(t.Intersect([AppRegistryConfigurationSchema, t.Unknown()])),
})

export const ApplicationSummariesSchema = t.Array(ApplicationSummarySchema)

export const NextTokenSchema = t.String({
  pattern: '[A-Za-z0-9+/=]+',
  minLength: 1,
  maxLength: 2024,
})

export const ListApplicationsResponseSchema = t.Object({
  applications: t.Optional(t.Intersect([ApplicationSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AttributeGroupIdsSchema = t.Array(AttributeGroupIdSchema)

export const ListAssociatedAttributeGroupsResponseSchema = t.Object({
  attributeGroups: t.Optional(t.Intersect([AttributeGroupIdsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ResourceTypeSchema = t.UnionEnum(['CFN_STACK', 'RESOURCE_TAG_VALUE'], {
  default: undefined,
})

export const ResourceDetailsSchema = t.Object(
  { tagValue: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])) },
  { description: ' The details related to the resource. ' },
)

export const ResourceInfoSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceSpecifierSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    resourceDetails: t.Optional(t.Intersect([ResourceDetailsSchema, t.Unknown()])),
  },
  { description: 'The information about the resource.' },
)

export const ResourcesSchema = t.Array(ResourceInfoSchema)

export const ListAssociatedResourcesResponseSchema = t.Object({
  resources: t.Optional(t.Intersect([ResourcesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AttributeGroupSummariesSchema = t.Array(AttributeGroupSummarySchema)

export const ListAttributeGroupsResponseSchema = t.Object({
  attributeGroups: t.Optional(t.Intersect([AttributeGroupSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AttributeGroupDetailsSchema = t.Object(
  {
    id: t.Optional(t.Intersect([AttributeGroupIdSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([AttributeGroupArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    createdBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
  },
  { description: ' The details related to a specific AttributeGroup. ' },
)

export const AttributeGroupDetailsListSchema = t.Array(AttributeGroupDetailsSchema)

export const ListAttributeGroupsForApplicationResponseSchema = t.Object({
  attributeGroupsDetails: t.Optional(t.Intersect([AttributeGroupDetailsListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const SyncActionSchema = t.UnionEnum(['START_SYNC', 'NO_ACTION'], { default: undefined })

export const SyncResourceResponseSchema = t.Object({
  applicationArn: t.Optional(t.Intersect([ApplicationArnSchema, t.Unknown()])),
  resourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  actionTaken: t.Optional(t.Intersect([SyncActionSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({ pattern: '[a-zA-Z+-=._:/]+', minLength: 1, maxLength: 128 })

export const UpdateApplicationResponseSchema = t.Object({
  application: t.Optional(t.Intersect([ApplicationSchema, t.Unknown()])),
})

export const UpdateAttributeGroupResponseSchema = t.Object({
  attributeGroup: t.Optional(t.Intersect([AttributeGroupSchema, t.Unknown()])),
})

export const ApplicationSpecifierSchema = t.String({
  pattern:
    '([-.\\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:/applications/[-.\\w]+)',
  minLength: 1,
  maxLength: 256,
})

export const AttributeGroupSpecifierSchema = t.String({
  pattern:
    '([-.\\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:/attribute-groups/[-.\\w]+)',
  minLength: 1,
  maxLength: 512,
})

export const AssociateAttributeGroupRequestSchema = t.Object(
  {},
  { title: 'AssociateAttributeGroupRequest' },
)

export const AssociateResourceRequestSchema = t.Object({}, { title: 'AssociateResourceRequest' })

export const ClientTokenSchema = t.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 128,
})

export const CreateApplicationRequestSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
  },
  { title: 'CreateApplicationRequest' },
)

export const CreateAttributeGroupRequestSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    attributes: t.Intersect([AttributesSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    clientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
  },
  { title: 'CreateAttributeGroupRequest' },
)

export const DeleteApplicationRequestSchema = t.Object({}, { title: 'DeleteApplicationRequest' })

export const DeleteAttributeGroupRequestSchema = t.Object(
  {},
  { title: 'DeleteAttributeGroupRequest' },
)

export const DisassociateAttributeGroupRequestSchema = t.Object(
  {},
  { title: 'DisassociateAttributeGroupRequest' },
)

export const DisassociateResourceRequestSchema = t.Object(
  {},
  { title: 'DisassociateResourceRequest' },
)

export const GetApplicationRequestSchema = t.Object({}, { title: 'GetApplicationRequest' })

export const GetAssociatedResourceRequestSchema = t.Object(
  {},
  { title: 'GetAssociatedResourceRequest' },
)

export const GetAttributeGroupRequestSchema = t.Object({}, { title: 'GetAttributeGroupRequest' })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListApplicationsRequestSchema = t.Object({}, { title: 'ListApplicationsRequest' })

export const ListAssociatedAttributeGroupsRequestSchema = t.Object(
  {},
  { title: 'ListAssociatedAttributeGroupsRequest' },
)

export const ListAssociatedResourcesRequestSchema = t.Object(
  {},
  { title: 'ListAssociatedResourcesRequest' },
)

export const ListAttributeGroupsForApplicationRequestSchema = t.Object(
  {},
  { title: 'ListAttributeGroupsForApplicationRequest' },
)

export const ListAttributeGroupsRequestSchema = t.Object(
  {},
  { title: 'ListAttributeGroupsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const PutConfigurationRequestSchema = t.Object(
  { configuration: t.Intersect([AppRegistryConfigurationSchema, t.Unknown()]) },
  { title: 'PutConfigurationRequest' },
)

export const SyncResourceRequestSchema = t.Object({}, { title: 'SyncResourceRequest' })

export const TagKeysSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagsSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateApplicationRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateApplicationRequest' },
)

export const UpdateAttributeGroupRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
  },
  { title: 'UpdateAttributeGroupRequest' },
)
