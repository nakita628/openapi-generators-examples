import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApplicationArnSchema = type('string').and(
  /arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[a-z0-9]+/,
)

export type ApplicationArn = typeof ApplicationArnSchema.infer

export const AttributeGroupArnSchema = type('string').and(
  /arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+/,
)

export type AttributeGroupArn = typeof AttributeGroupArnSchema.infer

export const AssociateAttributeGroupResponseSchema = type({
  'applicationArn?': type(ApplicationArnSchema).and(
    type('unknown').describe(
      'The Amazon resource name (ARN) of the application that was augmented with attributes.',
    ),
  ),
  'attributeGroupArn?': type(AttributeGroupArnSchema).and(
    type('unknown').describe(
      "The Amazon resource name (ARN) of the attribute group that contains the application's new attributes.",
    ),
  ),
})

export type AssociateAttributeGroupResponse = typeof AssociateAttributeGroupResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ArnSchema = type('string')
  .and(/arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type Arn = typeof ArnSchema.infer

export const AssociateResourceResponseSchema = type({
  'applicationArn?': type(ApplicationArnSchema).and(
    type('unknown').describe(
      'The Amazon resource name (ARN) of the application that was augmented with attributes.',
    ),
  ),
  'resourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon resource name (ARN) that specifies the resource.'),
  ),
})

export type AssociateResourceResponse = typeof AssociateResourceResponseSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ApplicationIdSchema = type('string')
  .and(/[a-z0-9]+/)
  .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))

export type ApplicationId = typeof ApplicationIdSchema.infer

export const NameSchema = type('string')
  .and(/[-.\w]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Name = typeof NameSchema.infer

export const DescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type Description = typeof DescriptionSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const TagValueSchema = type('string')
  .and(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagsSchema = type({ '[string]': TagValueSchema })

export type Tags = typeof TagsSchema.infer

export const ApplicationSchema = type({
  'id?': type(ApplicationIdSchema).and(
    type('unknown').describe('The identifier of the application.'),
  ),
  'arn?': type(ApplicationArnSchema).and(
    type('unknown').describe(
      'The Amazon resource name (ARN) that specifies the application across services.',
    ),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe(
      'The name of the application. The name must be unique in the region in which you are creating the application.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the application.'),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The ISO-8601 formatted timestamp of the moment when the application was created.',
    ),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The ISO-8601 formatted timestamp of the moment when the application was last updated.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe('Key-value pairs you can use to associate with the application.'),
  ),
}).describe(
  'Represents a Amazon Web Services Service Catalog AppRegistry application that is the top-level node in a hierarchy of related cloud resource abstractions.',
)

export type Application = typeof ApplicationSchema.infer

export const CreateApplicationResponseSchema = type({
  'application?': type(ApplicationSchema).and(
    type('unknown').describe('Information about the application.'),
  ),
})

export type CreateApplicationResponse = typeof CreateApplicationResponseSchema.infer

export const AttributeGroupIdSchema = type('string')
  .and(/[-.\w]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AttributeGroupId = typeof AttributeGroupIdSchema.infer

export const AttributeGroupSchema = type({
  'id?': type(AttributeGroupIdSchema).and(
    type('unknown').describe(
      'The globally unique attribute group identifier of the attribute group.',
    ),
  ),
  'arn?': type(AttributeGroupArnSchema).and(
    type('unknown').describe(
      'The Amazon resource name (ARN) that specifies the attribute group across services.',
    ),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the attribute group.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the attribute group that the user provides.'),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The ISO-8601 formatted timestamp of the moment the attribute group was created.',
    ),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The ISO-8601 formatted timestamp of the moment the attribute group was last updated. This time is the same as the creationTime for a newly created attribute group.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe('Key-value pairs you can use to associate with the attribute group.'),
  ),
}).describe(
  'Represents a Amazon Web Services Service Catalog AppRegistry attribute group that is rich metadata which describes an application and its components.',
)

export type AttributeGroup = typeof AttributeGroupSchema.infer

export const CreateAttributeGroupResponseSchema = type({
  'attributeGroup?': type(AttributeGroupSchema).and(
    type('unknown').describe('Information about the attribute group.'),
  ),
})

export type CreateAttributeGroupResponse = typeof CreateAttributeGroupResponseSchema.infer

export const ApplicationSummarySchema = type({
  'id?': type(ApplicationIdSchema).and(
    type('unknown').describe('The identifier of the application.'),
  ),
  'arn?': type(ApplicationArnSchema).and(
    type('unknown').describe(
      'The Amazon resource name (ARN) that specifies the application across services.',
    ),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe(
      'The name of the application. The name must be unique in the region in which you are creating the application.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the application.'),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The ISO-8601 formatted timestamp of the moment when the application was created.',
    ),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The ISO-8601 formatted timestamp of the moment when the application was last updated.',
    ),
  ),
}).describe('Summary of a Amazon Web Services Service Catalog AppRegistry application.')

export type ApplicationSummary = typeof ApplicationSummarySchema.infer

export const DeleteApplicationResponseSchema = type({
  'application?': type(ApplicationSummarySchema).and(
    type('unknown').describe('Information about the deleted application.'),
  ),
})

export type DeleteApplicationResponse = typeof DeleteApplicationResponseSchema.infer

export const CreatedBySchema = type('string')
  .and(/^(?!-)([a-z0-9-]+\.)+(aws\.internal|amazonaws\.com(\.cn)?)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CreatedBy = typeof CreatedBySchema.infer

export const AttributeGroupSummarySchema = type({
  'id?': type(AttributeGroupIdSchema).and(
    type('unknown').describe(
      'The globally unique attribute group identifier of the attribute group.',
    ),
  ),
  'arn?': type(AttributeGroupArnSchema).and(
    type('unknown').describe(
      'The Amazon resource name (ARN) that specifies the attribute group across services.',
    ),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the attribute group.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the attribute group that the user provides.'),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The ISO-8601 formatted timestamp of the moment the attribute group was created.',
    ),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The ISO-8601 formatted timestamp of the moment the attribute group was last updated. This time is the same as the creationTime for a newly created attribute group.',
    ),
  ),
  'createdBy?': type(CreatedBySchema).and(
    type('unknown').describe('The service principal that created the attribute group.'),
  ),
}).describe('Summary of a Amazon Web Services Service Catalog AppRegistry attribute group.')

export type AttributeGroupSummary = typeof AttributeGroupSummarySchema.infer

export const DeleteAttributeGroupResponseSchema = type({
  'attributeGroup?': type(AttributeGroupSummarySchema).and(
    type('unknown').describe('Information about the deleted attribute group.'),
  ),
})

export type DeleteAttributeGroupResponse = typeof DeleteAttributeGroupResponseSchema.infer

export const DisassociateAttributeGroupResponseSchema = type({
  'applicationArn?': type(ApplicationArnSchema).and(
    type('unknown').describe('The Amazon resource name (ARN) that specifies the application.'),
  ),
  'attributeGroupArn?': type(AttributeGroupArnSchema).and(
    type('unknown').describe('The Amazon resource name (ARN) that specifies the attribute group.'),
  ),
})

export type DisassociateAttributeGroupResponse =
  typeof DisassociateAttributeGroupResponseSchema.infer

export const DisassociateResourceResponseSchema = type({
  'applicationArn?': type(ApplicationArnSchema).and(
    type('unknown').describe('The Amazon resource name (ARN) that specifies the application.'),
  ),
  'resourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon resource name (ARN) that specifies the resource.'),
  ),
})

export type DisassociateResourceResponse = typeof DisassociateResourceResponseSchema.infer

export const AssociationCountSchema = type('number.integer >= 0')

export type AssociationCount = typeof AssociationCountSchema.infer

export const ResourceGroupStateSchema = type(
  "'CREATING' | 'CREATE_COMPLETE' | 'CREATE_FAILED' | 'UPDATING' | 'UPDATE_COMPLETE' | 'UPDATE_FAILED'",
)

export type ResourceGroupState = typeof ResourceGroupStateSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const ResourceGroupSchema = type({
  'state?': type(ResourceGroupStateSchema).and(
    type('unknown').describe(
      '<p>The state of the propagation process for the resource group. The states includes:</p> <p> <code>CREATING </code>if the resource group is in the process of being created.</p> <p> <code>CREATE_COMPLETE</code> if the resource group was created successfully.</p> <p> <code>CREATE_FAILED</code> if the resource group failed to be created.</p> <p> <code>UPDATING</code> if the resource group is in the process of being updated.</p> <p> <code>UPDATE_COMPLETE</code> if the resource group updated successfully.</p> <p> <code>UPDATE_FAILED</code> if the resource group could not update successfully.</p>',
    ),
  ),
  'arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon resource name (ARN) of the resource group.'),
  ),
  'errorMessage?': type(StringSchema).and(
    type('unknown').describe(
      'The error message that generates when the propagation process for the resource group fails.',
    ),
  ),
}).describe('The information about the resource group integration.')

export type ResourceGroup = typeof ResourceGroupSchema.infer

export const IntegrationsSchema = type({
  'resourceGroup?': type(ResourceGroupSchema).and(
    type('unknown').describe(' The information about the resource group integration.'),
  ),
}).describe(' The information about the service integration.')

export type Integrations = typeof IntegrationsSchema.infer

export const GetApplicationResponseSchema = type({
  'id?': type(ApplicationIdSchema).and(
    type('unknown').describe('The identifier of the application.'),
  ),
  'arn?': type(ApplicationArnSchema).and(
    type('unknown').describe(
      'The Amazon resource name (ARN) that specifies the application across services.',
    ),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe(
      'The name of the application. The name must be unique in the region in which you are creating the application.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the application.'),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The ISO-8601 formatted timestamp of the moment when the application was created.',
    ),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The ISO-8601 formatted timestamp of the moment when the application was last updated.',
    ),
  ),
  'associatedResourceCount?': type(AssociationCountSchema).and(
    type('unknown').describe(
      'The number of top-level resources that were registered as part of this application.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe('Key-value pairs associated with the application.'),
  ),
  'integrations?': type(IntegrationsSchema).and(
    type('unknown').describe(
      ' The information about the integration of the application with other services, such as Resource Groups. ',
    ),
  ),
})

export type GetApplicationResponse = typeof GetApplicationResponseSchema.infer

export const ResourceSpecifierSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ResourceSpecifier = typeof ResourceSpecifierSchema.infer

export const StackArnSchema = type('string').and(
  /arn:aws[-a-z]*:cloudformation:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:stack\/[a-zA-Z][-A-Za-z0-9]{0,127}\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}/,
)

export type StackArn = typeof StackArnSchema.infer

export const ResourceIntegrationsSchema = type({
  'resourceGroup?': type(ResourceGroupSchema).and(
    type('unknown').describe('The information about the integration of Resource Groups.'),
  ),
}).describe('The service integration information about the resource.')

export type ResourceIntegrations = typeof ResourceIntegrationsSchema.infer

export const ResourceSchema = type({
  'name?': type(ResourceSpecifierSchema).and(type('unknown').describe('The name of the resource.')),
  'arn?': type(StackArnSchema).and(
    type('unknown').describe('The Amazon resource name (ARN) of the resource.'),
  ),
  'associationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the resource was associated with the application.'),
  ),
  'integrations?': type(ResourceIntegrationsSchema).and(
    type('unknown').describe('The service integration information about the resource. '),
  ),
}).describe(' The information about the resource.')

export type Resource = typeof ResourceSchema.infer

export const GetAssociatedResourceResponseSchema = type({
  'resource?': type(ResourceSchema).and(
    type('unknown').describe('The resource associated with the application.'),
  ),
})

export type GetAssociatedResourceResponse = typeof GetAssociatedResourceResponseSchema.infer

export const AttributesSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8000 || ctx.mustBe('at most 8000 characters'))

export type Attributes = typeof AttributesSchema.infer

export const GetAttributeGroupResponseSchema = type({
  'id?': type(AttributeGroupIdSchema).and(
    type('unknown').describe('The identifier of the attribute group.'),
  ),
  'arn?': type(AttributeGroupArnSchema).and(
    type('unknown').describe(
      'The Amazon resource name (ARN) that specifies the attribute group across services.',
    ),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the attribute group.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the attribute group that the user provides.'),
  ),
  'attributes?': type(AttributesSchema).and(
    type('unknown').describe(
      'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
    ),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The ISO-8601 formatted timestamp of the moment the attribute group was created.',
    ),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The ISO-8601 formatted timestamp of the moment the attribute group was last updated. This time is the same as the creationTime for a newly created attribute group.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe('Key-value pairs associated with the attribute group.'),
  ),
  'createdBy?': type(CreatedBySchema).and(
    type('unknown').describe('The service principal that created the attribute group.'),
  ),
})

export type GetAttributeGroupResponse = typeof GetAttributeGroupResponseSchema.infer

export const TagKeyConfigSchema = type('string')
  .and(/^(?!\s+$)[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeyConfig = typeof TagKeyConfigSchema.infer

export const TagQueryConfigurationSchema = type({
  'tagKey?': type(TagKeyConfigSchema).and(
    type('unknown').describe(
      ' Condition in the IAM policy that associates resources to an application. ',
    ),
  ),
}).describe(
  ' The definition of <code>tagQuery</code>. Specifies which resources are associated with an application. ',
)

export type TagQueryConfiguration = typeof TagQueryConfigurationSchema.infer

export const AppRegistryConfigurationSchema = type({
  'tagQueryConfiguration?': type(TagQueryConfigurationSchema).and(
    type('unknown').describe(' Includes the definition of a <code>tagQuery</code>. '),
  ),
}).describe(' Includes all of the AppRegistry settings. ')

export type AppRegistryConfiguration = typeof AppRegistryConfigurationSchema.infer

export const GetConfigurationResponseSchema = type({
  'configuration?': type(AppRegistryConfigurationSchema).and(
    type('unknown').describe(' Retrieves <code>TagKey</code> configuration from an account. '),
  ),
})

export type GetConfigurationResponse = typeof GetConfigurationResponseSchema.infer

export const ApplicationSummariesSchema = type(ApplicationSummarySchema).array()

export type ApplicationSummaries = typeof ApplicationSummariesSchema.infer

export const NextTokenSchema = type('string')
  .and(/[A-Za-z0-9+\/=]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2024 || ctx.mustBe('at most 2024 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListApplicationsResponseSchema = type({
  'applications?': type(ApplicationSummariesSchema).and(
    type('unknown').describe('This list of applications.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next page of results after a previous API call. ',
    ),
  ),
})

export type ListApplicationsResponse = typeof ListApplicationsResponseSchema.infer

export const AttributeGroupIdsSchema = type(AttributeGroupIdSchema).array()

export type AttributeGroupIds = typeof AttributeGroupIdsSchema.infer

export const ListAssociatedAttributeGroupsResponseSchema = type({
  'attributeGroups?': type(AttributeGroupIdsSchema).and(
    type('unknown').describe('A list of attribute group IDs.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next page of results after a previous API call. ',
    ),
  ),
})

export type ListAssociatedAttributeGroupsResponse =
  typeof ListAssociatedAttributeGroupsResponseSchema.infer

export const ResourceTypeSchema = type("'CFN_STACK' | 'RESOURCE_TAG_VALUE'")

export type ResourceType = typeof ResourceTypeSchema.infer

export const ResourceDetailsSchema = type({
  'tagValue?': type(TagValueSchema).and(type('unknown').describe('The value of the tag.')),
}).describe(' The details related to the resource. ')

export type ResourceDetails = typeof ResourceDetailsSchema.infer

export const ResourceInfoSchema = type({
  'name?': type(ResourceSpecifierSchema).and(type('unknown').describe('The name of the resource.')),
  'arn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon resource name (ARN) that specifies the resource across services.',
    ),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      ' Provides information about the Service Catalog App Registry resource type. ',
    ),
  ),
  'resourceDetails?': type(ResourceDetailsSchema).and(
    type('unknown').describe(' The details related to the resource. '),
  ),
}).describe('The information about the resource.')

export type ResourceInfo = typeof ResourceInfoSchema.infer

export const ResourcesSchema = type(ResourceInfoSchema).array()

export type Resources = typeof ResourcesSchema.infer

export const ListAssociatedResourcesResponseSchema = type({
  'resources?': type(ResourcesSchema).and(
    type('unknown').describe('Information about the resources.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next page of results after a previous API call. ',
    ),
  ),
})

export type ListAssociatedResourcesResponse = typeof ListAssociatedResourcesResponseSchema.infer

export const AttributeGroupSummariesSchema = type(AttributeGroupSummarySchema).array()

export type AttributeGroupSummaries = typeof AttributeGroupSummariesSchema.infer

export const ListAttributeGroupsResponseSchema = type({
  'attributeGroups?': type(AttributeGroupSummariesSchema).and(
    type('unknown').describe('This list of attribute groups.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next page of results after a previous API call. ',
    ),
  ),
})

export type ListAttributeGroupsResponse = typeof ListAttributeGroupsResponseSchema.infer

export const AttributeGroupDetailsSchema = type({
  'id?': type(AttributeGroupIdSchema).and(
    type('unknown').describe('The unique identifier of the attribute group.'),
  ),
  'arn?': type(AttributeGroupArnSchema).and(
    type('unknown').describe('The Amazon resource name (ARN) that specifies the attribute group.'),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe(
      "<important> <p> This field is no longer supported. We recommend you don't use the field when using <code>ListAttributeGroupsForApplication</code>. </p> </important> <p> The name of the attribute group. </p>This field is deprecated. We recommend not using the field when using ListAttributeGroupsForApplication.",
    ),
  ),
  'createdBy?': type(CreatedBySchema).and(
    type('unknown').describe('The service principal that created the attribute group.'),
  ),
}).describe(' The details related to a specific AttributeGroup. ')

export type AttributeGroupDetails = typeof AttributeGroupDetailsSchema.infer

export const AttributeGroupDetailsListSchema = type(AttributeGroupDetailsSchema).array()

export type AttributeGroupDetailsList = typeof AttributeGroupDetailsListSchema.infer

export const ListAttributeGroupsForApplicationResponseSchema = type({
  'attributeGroupsDetails?': type(AttributeGroupDetailsListSchema).and(
    type('unknown').describe(' The details related to a specific attribute group. '),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next page of results after a previous API call.',
    ),
  ),
})

export type ListAttributeGroupsForApplicationResponse =
  typeof ListAttributeGroupsForApplicationResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagsSchema).and(type('unknown').describe('The tags on the resource.')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const SyncActionSchema = type("'START_SYNC' | 'NO_ACTION'")

export type SyncAction = typeof SyncActionSchema.infer

export const SyncResourceResponseSchema = type({
  'applicationArn?': type(ApplicationArnSchema).and(
    type('unknown').describe('The Amazon resource name (ARN) that specifies the application.'),
  ),
  'resourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon resource name (ARN) that specifies the resource.'),
  ),
  'actionTaken?': type(SyncActionSchema).and(
    type('unknown').describe(
      'The results of the output if an application is associated with an ARN value, which could be <code>syncStarted</code> or None.',
    ),
  ),
})

export type SyncResourceResponse = typeof SyncResourceResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/[a-zA-Z+-=._:\/]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateApplicationResponseSchema = type({
  'application?': type(ApplicationSchema).and(
    type('unknown').describe('The updated information of the application.'),
  ),
})

export type UpdateApplicationResponse = typeof UpdateApplicationResponseSchema.infer

export const UpdateAttributeGroupResponseSchema = type({
  'attributeGroup?': type(AttributeGroupSchema).and(
    type('unknown').describe('The updated information of the attribute group.'),
  ),
})

export type UpdateAttributeGroupResponse = typeof UpdateAttributeGroupResponseSchema.infer

export const ApplicationSpecifierSchema = type('string')
  .and(
    /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ApplicationSpecifier = typeof ApplicationSpecifierSchema.infer

export const AttributeGroupSpecifierSchema = type('string')
  .and(
    /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type AttributeGroupSpecifier = typeof AttributeGroupSpecifierSchema.infer

export const AssociateAttributeGroupRequestSchema = type({})

export type AssociateAttributeGroupRequest = typeof AssociateAttributeGroupRequestSchema.infer

export const AssociateResourceRequestSchema = type({})

export type AssociateResourceRequest = typeof AssociateResourceRequestSchema.infer

export const ClientTokenSchema = type('string')
  .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ClientToken = typeof ClientTokenSchema.infer

export const CreateApplicationRequestSchema = type({
  name: type(NameSchema).and(
    type('unknown').describe(
      'The name of the application. The name must be unique in the region in which you are creating the application.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the application.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe('Key-value pairs you can use to associate with the application.'),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
    ),
  ),
})

export type CreateApplicationRequest = typeof CreateApplicationRequestSchema.infer

export const CreateAttributeGroupRequestSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the attribute group.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the attribute group that the user provides.'),
  ),
  attributes: type(AttributesSchema).and(
    type('unknown').describe(
      'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe('Key-value pairs you can use to associate with the attribute group.'),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
    ),
  ),
})

export type CreateAttributeGroupRequest = typeof CreateAttributeGroupRequestSchema.infer

export const DeleteApplicationRequestSchema = type({})

export type DeleteApplicationRequest = typeof DeleteApplicationRequestSchema.infer

export const DeleteAttributeGroupRequestSchema = type({})

export type DeleteAttributeGroupRequest = typeof DeleteAttributeGroupRequestSchema.infer

export const DisassociateAttributeGroupRequestSchema = type({})

export type DisassociateAttributeGroupRequest = typeof DisassociateAttributeGroupRequestSchema.infer

export const DisassociateResourceRequestSchema = type({})

export type DisassociateResourceRequest = typeof DisassociateResourceRequestSchema.infer

export const GetApplicationRequestSchema = type({})

export type GetApplicationRequest = typeof GetApplicationRequestSchema.infer

export const GetAssociatedResourceRequestSchema = type({})

export type GetAssociatedResourceRequest = typeof GetAssociatedResourceRequestSchema.infer

export const GetAttributeGroupRequestSchema = type({})

export type GetAttributeGroupRequest = typeof GetAttributeGroupRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListApplicationsRequestSchema = type({})

export type ListApplicationsRequest = typeof ListApplicationsRequestSchema.infer

export const ListAssociatedAttributeGroupsRequestSchema = type({})

export type ListAssociatedAttributeGroupsRequest =
  typeof ListAssociatedAttributeGroupsRequestSchema.infer

export const ListAssociatedResourcesRequestSchema = type({})

export type ListAssociatedResourcesRequest = typeof ListAssociatedResourcesRequestSchema.infer

export const ListAttributeGroupsForApplicationRequestSchema = type({})

export type ListAttributeGroupsForApplicationRequest =
  typeof ListAttributeGroupsForApplicationRequestSchema.infer

export const ListAttributeGroupsRequestSchema = type({})

export type ListAttributeGroupsRequest = typeof ListAttributeGroupsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutConfigurationRequestSchema = type({
  configuration: type(AppRegistryConfigurationSchema).and(
    type('unknown').describe(' Associates a <code>TagKey</code> configuration to an account. '),
  ),
})

export type PutConfigurationRequest = typeof PutConfigurationRequestSchema.infer

export const SyncResourceRequestSchema = type({})

export type SyncResourceRequest = typeof SyncResourceRequestSchema.infer

export const TagKeysSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagKeys = typeof TagKeysSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagsSchema).and(
    type('unknown').describe('The new or modified tags for the resource.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateApplicationRequestSchema = type({
  'name?': type(NameSchema).and(
    type('unknown').describe(
      'Deprecated: The new name of the application. The name must be unique in the region in which you are updating the application. Please do not use this field as we have stopped supporting name updates.Name update for application is deprecated.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The new description of the application.'),
  ),
})

export type UpdateApplicationRequest = typeof UpdateApplicationRequestSchema.infer

export const UpdateAttributeGroupRequestSchema = type({
  'name?': type(NameSchema).and(
    type('unknown').describe(
      'Deprecated: The new name of the attribute group. The name must be unique in the region in which you are updating the attribute group. Please do not use this field as we have stopped supporting name updates.Name update for attribute group is deprecated.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the attribute group that the user provides.'),
  ),
  'attributes?': type(AttributesSchema).and(
    type('unknown').describe(
      'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
    ),
  ),
})

export type UpdateAttributeGroupRequest = typeof UpdateAttributeGroupRequestSchema.infer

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

export const putApplicationsApplicationAttributeGroupsAttributeGroupHandler = defineHandler({
  param: {
    '~standard': type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      attributeGroup: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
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
  response: { '~standard': AssociateAttributeGroupResponseSchema['~standard'] },
})

export const deleteApplicationsApplicationAttributeGroupsAttributeGroupHandler = defineHandler({
  param: {
    '~standard': type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      attributeGroup: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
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
  response: { '~standard': DisassociateAttributeGroupResponseSchema['~standard'] },
})

export const getApplicationsApplicationResourcesResourceTypeResourceHandler = defineHandler({
  param: {
    '~standard': type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      resourceType: "'CFN_STACK' | 'RESOURCE_TAG_VALUE'",
      resource: type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
  response: { '~standard': GetAssociatedResourceResponseSchema['~standard'] },
})

export const putApplicationsApplicationResourcesResourceTypeResourceHandler = defineHandler({
  param: {
    '~standard': type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      resourceType: "'CFN_STACK' | 'RESOURCE_TAG_VALUE'",
      resource: type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
  response: { '~standard': AssociateResourceResponseSchema['~standard'] },
})

export const deleteApplicationsApplicationResourcesResourceTypeResourceHandler = defineHandler({
  param: {
    '~standard': type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      resourceType: "'CFN_STACK' | 'RESOURCE_TAG_VALUE'",
      resource: type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
  response: { '~standard': DisassociateResourceResponseSchema['~standard'] },
})

export const getApplicationsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2024 || ctx.mustBe('at most 2024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  response: { '~standard': ListApplicationsResponseSchema['~standard'] },
})

export const postApplicationsHandler = defineHandler({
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
        .and(/[-.\w]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The name of the application. The name must be unique in the region in which you are creating the application.',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the application.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Key-value pairs you can use to associate with the application.',
      ),
      clientToken: type('string')
        .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateApplicationResponseSchema['~standard'] },
})

export const getApplicationsApplicationHandler = defineHandler({
  param: {
    '~standard': type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
  response: { '~standard': GetApplicationResponseSchema['~standard'] },
})

export const deleteApplicationsApplicationHandler = defineHandler({
  param: {
    '~standard': type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
  response: { '~standard': DeleteApplicationResponseSchema['~standard'] },
})

export const patchApplicationsApplicationHandler = defineHandler({
  param: {
    '~standard': type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
  json: {
    '~standard': type({
      'name?': type('string')
        .and(/[-.\w]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Deprecated: The new name of the application. The name must be unique in the region in which you are updating the application. Please do not use this field as we have stopped supporting name updates.',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The new description of the application.'),
    })['~standard'],
  },
  response: { '~standard': UpdateApplicationResponseSchema['~standard'] },
})

export const getApplicationsApplicationAttributeGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2024 || ctx.mustBe('at most 2024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  response: { '~standard': ListAssociatedAttributeGroupsResponseSchema['~standard'] },
})

export const getApplicationsApplicationResourcesHandler = defineHandler({
  param: {
    '~standard': type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2024 || ctx.mustBe('at most 2024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  response: { '~standard': ListAssociatedResourcesResponseSchema['~standard'] },
})

export const getApplicationsApplicationAttributeGroupDetailsHandler = defineHandler({
  param: {
    '~standard': type({
      application: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2024 || ctx.mustBe('at most 2024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  response: { '~standard': ListAttributeGroupsForApplicationResponseSchema['~standard'] },
})

export const getAttributeGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2024 || ctx.mustBe('at most 2024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  response: { '~standard': ListAttributeGroupsResponseSchema['~standard'] },
})

export const postAttributeGroupsHandler = defineHandler({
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
        .and(/[-.\w]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the attribute group.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the attribute group that the user provides.'),
      attributes: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8000 || ctx.mustBe('at most 8000 characters'))
        .describe(
          'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Key-value pairs you can use to associate with the attribute group.',
      ),
      clientToken: type('string')
        .and(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateAttributeGroupResponseSchema['~standard'] },
})

export const getAttributeGroupsAttributeGroupHandler = defineHandler({
  param: {
    '~standard': type({
      attributeGroup: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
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
  response: { '~standard': GetAttributeGroupResponseSchema['~standard'] },
})

export const deleteAttributeGroupsAttributeGroupHandler = defineHandler({
  param: {
    '~standard': type({
      attributeGroup: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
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
  response: { '~standard': DeleteAttributeGroupResponseSchema['~standard'] },
})

export const patchAttributeGroupsAttributeGroupHandler = defineHandler({
  param: {
    '~standard': type({
      attributeGroup: type('string')
        .and(
          /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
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
  json: {
    '~standard': type({
      'name?': type('string')
        .and(/[-.\w]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Deprecated: The new name of the attribute group. The name must be unique in the region in which you are updating the attribute group. Please do not use this field as we have stopped supporting name updates.',
        ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the attribute group that the user provides.'),
      'attributes?': type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8000 || ctx.mustBe('at most 8000 characters'))
        .describe(
          'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateAttributeGroupResponseSchema['~standard'] },
})

export const getConfigurationHandler = defineHandler({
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
  response: { '~standard': GetConfigurationResponseSchema['~standard'] },
})

export const putConfigurationHandler = defineHandler({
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
      configuration: type({
        'tagQueryConfiguration?': type(TagQueryConfigurationSchema).and(
          type('unknown').describe(' Includes the definition of a <code>tagQuery</code>. '),
        ),
      }).describe(' Includes all of the AppRegistry settings. '),
    })['~standard'],
  },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(
          /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(
          /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe(
        'The new or modified tags for the resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(
          /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50')),
      ),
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
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postSyncResourceTypeResourceHandler = defineHandler({
  param: {
    '~standard': type({
      resourceType: "'CFN_STACK' | 'RESOURCE_TAG_VALUE'",
      resource: type('string')
        .and(/\S+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
  response: { '~standard': SyncResourceResponseSchema['~standard'] },
})
