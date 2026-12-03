import { Type, type Static } from 'typebox'

export const ApplicationArnSchema = Type.String({
  pattern:
    'arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:/applications/[a-z0-9]+',
})

export type ApplicationArn = Static<typeof ApplicationArnSchema>

export const AttributeGroupArnSchema = Type.String({
  pattern:
    'arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:/attribute-groups/[-.\\w]+',
})

export type AttributeGroupArn = Static<typeof AttributeGroupArnSchema>

export const AssociateAttributeGroupResponseSchema = Type.Object({
  applicationArn: Type.Optional(
    Type.Intersect([
      ApplicationArnSchema,
      Type.Any({
        description:
          'The Amazon resource name (ARN) of the application that was augmented with attributes.',
      }),
    ]),
  ),
  attributeGroupArn: Type.Optional(
    Type.Intersect([
      AttributeGroupArnSchema,
      Type.Any({
        description:
          "The Amazon resource name (ARN) of the attribute group that contains the application's new attributes.",
      }),
    ]),
  ),
})

export type AssociateAttributeGroupResponse = Static<typeof AssociateAttributeGroupResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = Type.Any()

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = Type.Any()

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any()

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const ConflictExceptionSchema = Type.Any()

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ArnSchema = Type.String({
  pattern:
    'arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-])+:([a-z]{2}(-gov)?-[a-z]+-\\d{1})?:(\\d{12})?:(.*)',
  minLength: 1,
  maxLength: 1600,
})

export type Arn = Static<typeof ArnSchema>

export const AssociateResourceResponseSchema = Type.Object({
  applicationArn: Type.Optional(
    Type.Intersect([
      ApplicationArnSchema,
      Type.Any({
        description:
          'The Amazon resource name (ARN) of the application that was augmented with attributes.',
      }),
    ]),
  ),
  resourceArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon resource name (ARN) that specifies the resource.' }),
    ]),
  ),
})

export type AssociateResourceResponse = Static<typeof AssociateResourceResponseSchema>

export const ThrottlingExceptionSchema = Type.Any()

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ApplicationIdSchema = Type.String({
  pattern: '[a-z0-9]+',
  minLength: 26,
  maxLength: 26,
})

export type ApplicationId = Static<typeof ApplicationIdSchema>

export const NameSchema = Type.String({ pattern: '[-.\\w]+', minLength: 1, maxLength: 256 })

export type Name = Static<typeof NameSchema>

export const DescriptionSchema = Type.String({ maxLength: 1024 })

export type Description = Static<typeof DescriptionSchema>

export const TimestampSchema = Type.String({ format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const TagValueSchema = Type.String({
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*',
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagsSchema = Type.Record(Type.String(), TagValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export type Tags = Static<typeof TagsSchema>

export const ApplicationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        ApplicationIdSchema,
        Type.Any({ description: 'The identifier of the application.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        ApplicationArnSchema,
        Type.Any({
          description:
            'The Amazon resource name (ARN) that specifies the application across services.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'The name of the application. The name must be unique in the region in which you are creating the application.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the application.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The ISO-8601 formatted timestamp of the moment when the application was created.',
        }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The ISO-8601 formatted timestamp of the moment when the application was last updated.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'Key-value pairs you can use to associate with the application.' }),
      ]),
    ),
  },
  {
    description:
      'Represents a Amazon Web Services Service Catalog AppRegistry application that is the top-level node in a hierarchy of related cloud resource abstractions.',
  },
)

export type Application = Static<typeof ApplicationSchema>

export const CreateApplicationResponseSchema = Type.Object({
  application: Type.Optional(
    Type.Intersect([
      ApplicationSchema,
      Type.Any({ description: 'Information about the application.' }),
    ]),
  ),
})

export type CreateApplicationResponse = Static<typeof CreateApplicationResponseSchema>

export const AttributeGroupIdSchema = Type.String({
  pattern: '[-.\\w]+',
  minLength: 1,
  maxLength: 256,
})

export type AttributeGroupId = Static<typeof AttributeGroupIdSchema>

export const AttributeGroupSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        AttributeGroupIdSchema,
        Type.Any({
          description: 'The globally unique attribute group identifier of the attribute group.',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        AttributeGroupArnSchema,
        Type.Any({
          description:
            'The Amazon resource name (ARN) that specifies the attribute group across services.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the attribute group.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the attribute group that the user provides.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The ISO-8601 formatted timestamp of the moment the attribute group was created.',
        }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The ISO-8601 formatted timestamp of the moment the attribute group was last updated. This time is the same as the creationTime for a newly created attribute group.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description: 'Key-value pairs you can use to associate with the attribute group.',
        }),
      ]),
    ),
  },
  {
    description:
      'Represents a Amazon Web Services Service Catalog AppRegistry attribute group that is rich metadata which describes an application and its components.',
  },
)

export type AttributeGroup = Static<typeof AttributeGroupSchema>

export const CreateAttributeGroupResponseSchema = Type.Object({
  attributeGroup: Type.Optional(
    Type.Intersect([
      AttributeGroupSchema,
      Type.Any({ description: 'Information about the attribute group.' }),
    ]),
  ),
})

export type CreateAttributeGroupResponse = Static<typeof CreateAttributeGroupResponseSchema>

export const ApplicationSummarySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        ApplicationIdSchema,
        Type.Any({ description: 'The identifier of the application.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        ApplicationArnSchema,
        Type.Any({
          description:
            'The Amazon resource name (ARN) that specifies the application across services.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'The name of the application. The name must be unique in the region in which you are creating the application.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the application.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The ISO-8601 formatted timestamp of the moment when the application was created.',
        }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The ISO-8601 formatted timestamp of the moment when the application was last updated.',
        }),
      ]),
    ),
  },
  { description: 'Summary of a Amazon Web Services Service Catalog AppRegistry application.' },
)

export type ApplicationSummary = Static<typeof ApplicationSummarySchema>

export const DeleteApplicationResponseSchema = Type.Object({
  application: Type.Optional(
    Type.Intersect([
      ApplicationSummarySchema,
      Type.Any({ description: 'Information about the deleted application.' }),
    ]),
  ),
})

export type DeleteApplicationResponse = Static<typeof DeleteApplicationResponseSchema>

export const CreatedBySchema = Type.String({
  pattern: '^(?!-)([a-z0-9-]+\\.)+(aws\\.internal|amazonaws\\.com(\\.cn)?)$',
  minLength: 1,
  maxLength: 128,
})

export type CreatedBy = Static<typeof CreatedBySchema>

export const AttributeGroupSummarySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        AttributeGroupIdSchema,
        Type.Any({
          description: 'The globally unique attribute group identifier of the attribute group.',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        AttributeGroupArnSchema,
        Type.Any({
          description:
            'The Amazon resource name (ARN) that specifies the attribute group across services.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the attribute group.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the attribute group that the user provides.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The ISO-8601 formatted timestamp of the moment the attribute group was created.',
        }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The ISO-8601 formatted timestamp of the moment the attribute group was last updated. This time is the same as the creationTime for a newly created attribute group.',
        }),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({ description: 'The service principal that created the attribute group.' }),
      ]),
    ),
  },
  { description: 'Summary of a Amazon Web Services Service Catalog AppRegistry attribute group.' },
)

export type AttributeGroupSummary = Static<typeof AttributeGroupSummarySchema>

export const DeleteAttributeGroupResponseSchema = Type.Object({
  attributeGroup: Type.Optional(
    Type.Intersect([
      AttributeGroupSummarySchema,
      Type.Any({ description: 'Information about the deleted attribute group.' }),
    ]),
  ),
})

export type DeleteAttributeGroupResponse = Static<typeof DeleteAttributeGroupResponseSchema>

export const DisassociateAttributeGroupResponseSchema = Type.Object({
  applicationArn: Type.Optional(
    Type.Intersect([
      ApplicationArnSchema,
      Type.Any({ description: 'The Amazon resource name (ARN) that specifies the application.' }),
    ]),
  ),
  attributeGroupArn: Type.Optional(
    Type.Intersect([
      AttributeGroupArnSchema,
      Type.Any({
        description: 'The Amazon resource name (ARN) that specifies the attribute group.',
      }),
    ]),
  ),
})

export type DisassociateAttributeGroupResponse = Static<
  typeof DisassociateAttributeGroupResponseSchema
>

export const DisassociateResourceResponseSchema = Type.Object({
  applicationArn: Type.Optional(
    Type.Intersect([
      ApplicationArnSchema,
      Type.Any({ description: 'The Amazon resource name (ARN) that specifies the application.' }),
    ]),
  ),
  resourceArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon resource name (ARN) that specifies the resource.' }),
    ]),
  ),
})

export type DisassociateResourceResponse = Static<typeof DisassociateResourceResponseSchema>

export const AssociationCountSchema = Type.Integer({ minimum: 0 })

export type AssociationCount = Static<typeof AssociationCountSchema>

export const ResourceGroupStateSchema = Type.Union([
  Type.Literal('CREATING'),
  Type.Literal('CREATE_COMPLETE'),
  Type.Literal('CREATE_FAILED'),
  Type.Literal('UPDATING'),
  Type.Literal('UPDATE_COMPLETE'),
  Type.Literal('UPDATE_FAILED'),
])

export type ResourceGroupState = Static<typeof ResourceGroupStateSchema>

export const StringSchema = Type.String()

export type String = Static<typeof StringSchema>

export const ResourceGroupSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Intersect([
        ResourceGroupStateSchema,
        Type.Any({
          description:
            '<p>The state of the propagation process for the resource group. The states includes:</p> <p> <code>CREATING </code>if the resource group is in the process of being created.</p> <p> <code>CREATE_COMPLETE</code> if the resource group was created successfully.</p> <p> <code>CREATE_FAILED</code> if the resource group failed to be created.</p> <p> <code>UPDATING</code> if the resource group is in the process of being updated.</p> <p> <code>UPDATE_COMPLETE</code> if the resource group updated successfully.</p> <p> <code>UPDATE_FAILED</code> if the resource group could not update successfully.</p>',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon resource name (ARN) of the resource group.' }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The error message that generates when the propagation process for the resource group fails.',
        }),
      ]),
    ),
  },
  { description: 'The information about the resource group integration.' },
)

export type ResourceGroup = Static<typeof ResourceGroupSchema>

export const IntegrationsSchema = Type.Object(
  {
    resourceGroup: Type.Optional(
      Type.Intersect([
        ResourceGroupSchema,
        Type.Any({ description: ' The information about the resource group integration.' }),
      ]),
    ),
  },
  { description: ' The information about the service integration.' },
)

export type Integrations = Static<typeof IntegrationsSchema>

export const GetApplicationResponseSchema = Type.Object({
  id: Type.Optional(
    Type.Intersect([
      ApplicationIdSchema,
      Type.Any({ description: 'The identifier of the application.' }),
    ]),
  ),
  arn: Type.Optional(
    Type.Intersect([
      ApplicationArnSchema,
      Type.Any({
        description:
          'The Amazon resource name (ARN) that specifies the application across services.',
      }),
    ]),
  ),
  name: Type.Optional(
    Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the application. The name must be unique in the region in which you are creating the application.',
      }),
    ]),
  ),
  description: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'The description of the application.' }),
    ]),
  ),
  creationTime: Type.Optional(
    Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The ISO-8601 formatted timestamp of the moment when the application was created.',
      }),
    ]),
  ),
  lastUpdateTime: Type.Optional(
    Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The ISO-8601 formatted timestamp of the moment when the application was last updated.',
      }),
    ]),
  ),
  associatedResourceCount: Type.Optional(
    Type.Intersect([
      AssociationCountSchema,
      Type.Any({
        description:
          'The number of top-level resources that were registered as part of this application.',
      }),
    ]),
  ),
  tags: Type.Optional(
    Type.Intersect([
      TagsSchema,
      Type.Any({ description: 'Key-value pairs associated with the application.' }),
    ]),
  ),
  integrations: Type.Optional(
    Type.Intersect([
      IntegrationsSchema,
      Type.Any({
        description:
          ' The information about the integration of the application with other services, such as Resource Groups. ',
      }),
    ]),
  ),
})

export type GetApplicationResponse = Static<typeof GetApplicationResponseSchema>

export const ResourceSpecifierSchema = Type.String({
  pattern: '\\S+',
  minLength: 1,
  maxLength: 256,
})

export type ResourceSpecifier = Static<typeof ResourceSpecifierSchema>

export const StackArnSchema = Type.String({
  pattern:
    'arn:aws[-a-z]*:cloudformation:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:stack/[a-zA-Z][-A-Za-z0-9]{0,127}/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}',
})

export type StackArn = Static<typeof StackArnSchema>

export const ResourceIntegrationsSchema = Type.Object(
  {
    resourceGroup: Type.Optional(
      Type.Intersect([
        ResourceGroupSchema,
        Type.Any({ description: 'The information about the integration of Resource Groups.' }),
      ]),
    ),
  },
  { description: 'The service integration information about the resource.' },
)

export type ResourceIntegrations = Static<typeof ResourceIntegrationsSchema>

export const ResourceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceSpecifierSchema,
        Type.Any({ description: 'The name of the resource.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        StackArnSchema,
        Type.Any({ description: 'The Amazon resource name (ARN) of the resource.' }),
      ]),
    ),
    associationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the resource was associated with the application.' }),
      ]),
    ),
    integrations: Type.Optional(
      Type.Intersect([
        ResourceIntegrationsSchema,
        Type.Any({ description: 'The service integration information about the resource. ' }),
      ]),
    ),
  },
  { description: ' The information about the resource.' },
)

export type Resource = Static<typeof ResourceSchema>

export const GetAssociatedResourceResponseSchema = Type.Object({
  resource: Type.Optional(
    Type.Intersect([
      ResourceSchema,
      Type.Any({ description: 'The resource associated with the application.' }),
    ]),
  ),
})

export type GetAssociatedResourceResponse = Static<typeof GetAssociatedResourceResponseSchema>

export const AttributesSchema = Type.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 8000,
})

export type Attributes = Static<typeof AttributesSchema>

export const GetAttributeGroupResponseSchema = Type.Object({
  id: Type.Optional(
    Type.Intersect([
      AttributeGroupIdSchema,
      Type.Any({ description: 'The identifier of the attribute group.' }),
    ]),
  ),
  arn: Type.Optional(
    Type.Intersect([
      AttributeGroupArnSchema,
      Type.Any({
        description:
          'The Amazon resource name (ARN) that specifies the attribute group across services.',
      }),
    ]),
  ),
  name: Type.Optional(
    Type.Intersect([NameSchema, Type.Any({ description: 'The name of the attribute group.' })]),
  ),
  description: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'The description of the attribute group that the user provides.' }),
    ]),
  ),
  attributes: Type.Optional(
    Type.Intersect([
      AttributesSchema,
      Type.Any({
        description:
          'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
      }),
    ]),
  ),
  creationTime: Type.Optional(
    Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The ISO-8601 formatted timestamp of the moment the attribute group was created.',
      }),
    ]),
  ),
  lastUpdateTime: Type.Optional(
    Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The ISO-8601 formatted timestamp of the moment the attribute group was last updated. This time is the same as the creationTime for a newly created attribute group.',
      }),
    ]),
  ),
  tags: Type.Optional(
    Type.Intersect([
      TagsSchema,
      Type.Any({ description: 'Key-value pairs associated with the attribute group.' }),
    ]),
  ),
  createdBy: Type.Optional(
    Type.Intersect([
      CreatedBySchema,
      Type.Any({ description: 'The service principal that created the attribute group.' }),
    ]),
  ),
})

export type GetAttributeGroupResponse = Static<typeof GetAttributeGroupResponseSchema>

export const TagKeyConfigSchema = Type.String({
  pattern: '^(?!\\s+$)[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*',
  minLength: 0,
  maxLength: 128,
})

export type TagKeyConfig = Static<typeof TagKeyConfigSchema>

export const TagQueryConfigurationSchema = Type.Object(
  {
    tagKey: Type.Optional(
      Type.Intersect([
        TagKeyConfigSchema,
        Type.Any({
          description: ' Condition in the IAM policy that associates resources to an application. ',
        }),
      ]),
    ),
  },
  {
    description:
      ' The definition of <code>tagQuery</code>. Specifies which resources are associated with an application. ',
  },
)

export type TagQueryConfiguration = Static<typeof TagQueryConfigurationSchema>

export const AppRegistryConfigurationSchema = Type.Object(
  {
    tagQueryConfiguration: Type.Optional(
      Type.Intersect([
        TagQueryConfigurationSchema,
        Type.Any({ description: ' Includes the definition of a <code>tagQuery</code>. ' }),
      ]),
    ),
  },
  { description: ' Includes all of the AppRegistry settings. ' },
)

export type AppRegistryConfiguration = Static<typeof AppRegistryConfigurationSchema>

export const GetConfigurationResponseSchema = Type.Object({
  configuration: Type.Optional(
    Type.Intersect([
      AppRegistryConfigurationSchema,
      Type.Any({ description: ' Retrieves <code>TagKey</code> configuration from an account. ' }),
    ]),
  ),
})

export type GetConfigurationResponse = Static<typeof GetConfigurationResponseSchema>

export const ApplicationSummariesSchema = Type.Array(ApplicationSummarySchema)

export type ApplicationSummaries = Static<typeof ApplicationSummariesSchema>

export const NextTokenSchema = Type.String({
  pattern: '[A-Za-z0-9+/=]+',
  minLength: 1,
  maxLength: 2024,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListApplicationsResponseSchema = Type.Object({
  applications: Type.Optional(
    Type.Intersect([
      ApplicationSummariesSchema,
      Type.Any({ description: 'This list of applications.' }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token to use to get the next page of results after a previous API call. ',
      }),
    ]),
  ),
})

export type ListApplicationsResponse = Static<typeof ListApplicationsResponseSchema>

export const AttributeGroupIdsSchema = Type.Array(AttributeGroupIdSchema)

export type AttributeGroupIds = Static<typeof AttributeGroupIdsSchema>

export const ListAssociatedAttributeGroupsResponseSchema = Type.Object({
  attributeGroups: Type.Optional(
    Type.Intersect([
      AttributeGroupIdsSchema,
      Type.Any({ description: 'A list of attribute group IDs.' }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token to use to get the next page of results after a previous API call. ',
      }),
    ]),
  ),
})

export type ListAssociatedAttributeGroupsResponse = Static<
  typeof ListAssociatedAttributeGroupsResponseSchema
>

export const ResourceTypeSchema = Type.Union([
  Type.Literal('CFN_STACK'),
  Type.Literal('RESOURCE_TAG_VALUE'),
])

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ResourceDetailsSchema = Type.Object(
  {
    tagValue: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: 'The value of the tag.' })]),
    ),
  },
  { description: ' The details related to the resource. ' },
)

export type ResourceDetails = Static<typeof ResourceDetailsSchema>

export const ResourceInfoSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceSpecifierSchema,
        Type.Any({ description: 'The name of the resource.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon resource name (ARN) that specifies the resource across services.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            ' Provides information about the Service Catalog App Registry resource type. ',
        }),
      ]),
    ),
    resourceDetails: Type.Optional(
      Type.Intersect([
        ResourceDetailsSchema,
        Type.Any({ description: ' The details related to the resource. ' }),
      ]),
    ),
  },
  { description: 'The information about the resource.' },
)

export type ResourceInfo = Static<typeof ResourceInfoSchema>

export const ResourcesSchema = Type.Array(ResourceInfoSchema)

export type Resources = Static<typeof ResourcesSchema>

export const ListAssociatedResourcesResponseSchema = Type.Object({
  resources: Type.Optional(
    Type.Intersect([
      ResourcesSchema,
      Type.Any({ description: 'Information about the resources.' }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token to use to get the next page of results after a previous API call. ',
      }),
    ]),
  ),
})

export type ListAssociatedResourcesResponse = Static<typeof ListAssociatedResourcesResponseSchema>

export const AttributeGroupSummariesSchema = Type.Array(AttributeGroupSummarySchema)

export type AttributeGroupSummaries = Static<typeof AttributeGroupSummariesSchema>

export const ListAttributeGroupsResponseSchema = Type.Object({
  attributeGroups: Type.Optional(
    Type.Intersect([
      AttributeGroupSummariesSchema,
      Type.Any({ description: 'This list of attribute groups.' }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token to use to get the next page of results after a previous API call. ',
      }),
    ]),
  ),
})

export type ListAttributeGroupsResponse = Static<typeof ListAttributeGroupsResponseSchema>

export const AttributeGroupDetailsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        AttributeGroupIdSchema,
        Type.Any({ description: 'The unique identifier of the attribute group.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        AttributeGroupArnSchema,
        Type.Any({
          description: 'The Amazon resource name (ARN) that specifies the attribute group.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            "<important> <p> This field is no longer supported. We recommend you don't use the field when using <code>ListAttributeGroupsForApplication</code>. </p> </important> <p> The name of the attribute group. </p>This field is deprecated. We recommend not using the field when using ListAttributeGroupsForApplication.",
          deprecated: true,
        }),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({ description: 'The service principal that created the attribute group.' }),
      ]),
    ),
  },
  { description: ' The details related to a specific AttributeGroup. ' },
)

export type AttributeGroupDetails = Static<typeof AttributeGroupDetailsSchema>

export const AttributeGroupDetailsListSchema = Type.Array(AttributeGroupDetailsSchema)

export type AttributeGroupDetailsList = Static<typeof AttributeGroupDetailsListSchema>

export const ListAttributeGroupsForApplicationResponseSchema = Type.Object({
  attributeGroupsDetails: Type.Optional(
    Type.Intersect([
      AttributeGroupDetailsListSchema,
      Type.Any({ description: ' The details related to a specific attribute group. ' }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description: 'The token to use to get the next page of results after a previous API call.',
      }),
    ]),
  ),
})

export type ListAttributeGroupsForApplicationResponse = Static<
  typeof ListAttributeGroupsForApplicationResponseSchema
>

export const ListTagsForResourceResponseSchema = Type.Object({
  tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'The tags on the resource.' })]),
  ),
})

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const SyncActionSchema = Type.Union([Type.Literal('START_SYNC'), Type.Literal('NO_ACTION')])

export type SyncAction = Static<typeof SyncActionSchema>

export const SyncResourceResponseSchema = Type.Object({
  applicationArn: Type.Optional(
    Type.Intersect([
      ApplicationArnSchema,
      Type.Any({ description: 'The Amazon resource name (ARN) that specifies the application.' }),
    ]),
  ),
  resourceArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon resource name (ARN) that specifies the resource.' }),
    ]),
  ),
  actionTaken: Type.Optional(
    Type.Intersect([
      SyncActionSchema,
      Type.Any({
        description:
          'The results of the output if an application is associated with an ARN value, which could be <code>syncStarted</code> or None.',
      }),
    ]),
  ),
})

export type SyncResourceResponse = Static<typeof SyncResourceResponseSchema>

export const TagResourceResponseSchema = Type.Object({})

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({})

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  pattern: '[a-zA-Z+-=._:/]+',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateApplicationResponseSchema = Type.Object({
  application: Type.Optional(
    Type.Intersect([
      ApplicationSchema,
      Type.Any({ description: 'The updated information of the application.' }),
    ]),
  ),
})

export type UpdateApplicationResponse = Static<typeof UpdateApplicationResponseSchema>

export const UpdateAttributeGroupResponseSchema = Type.Object({
  attributeGroup: Type.Optional(
    Type.Intersect([
      AttributeGroupSchema,
      Type.Any({ description: 'The updated information of the attribute group.' }),
    ]),
  ),
})

export type UpdateAttributeGroupResponse = Static<typeof UpdateAttributeGroupResponseSchema>

export const ApplicationSpecifierSchema = Type.String({
  pattern:
    '([-.\\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:/applications/[-.\\w]+)',
  minLength: 1,
  maxLength: 256,
})

export type ApplicationSpecifier = Static<typeof ApplicationSpecifierSchema>

export const AttributeGroupSpecifierSchema = Type.String({
  pattern:
    '([-.\\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:/attribute-groups/[-.\\w]+)',
  minLength: 1,
  maxLength: 512,
})

export type AttributeGroupSpecifier = Static<typeof AttributeGroupSpecifierSchema>

export const AssociateAttributeGroupRequestSchema = Type.Object({})

export type AssociateAttributeGroupRequest = Static<typeof AssociateAttributeGroupRequestSchema>

export const AssociateResourceRequestSchema = Type.Object({})

export type AssociateResourceRequest = Static<typeof AssociateResourceRequestSchema>

export const ClientTokenSchema = Type.String({
  pattern: '[a-zA-Z0-9][a-zA-Z0-9_-]*',
  minLength: 1,
  maxLength: 128,
})

export type ClientToken = Static<typeof ClientTokenSchema>

export const CreateApplicationRequestSchema = Type.Object({
  name: Type.Intersect([
    NameSchema,
    Type.Any({
      description:
        'The name of the application. The name must be unique in the region in which you are creating the application.',
    }),
  ]),
  description: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'The description of the application.' }),
    ]),
  ),
  tags: Type.Optional(
    Type.Intersect([
      TagsSchema,
      Type.Any({ description: 'Key-value pairs you can use to associate with the application.' }),
    ]),
  ),
  clientToken: Type.Intersect([
    ClientTokenSchema,
    Type.Any({
      description:
        'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
    }),
  ]),
})

export type CreateApplicationRequest = Static<typeof CreateApplicationRequestSchema>

export const CreateAttributeGroupRequestSchema = Type.Object({
  name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the attribute group.' })]),
  description: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'The description of the attribute group that the user provides.' }),
    ]),
  ),
  attributes: Type.Intersect([
    AttributesSchema,
    Type.Any({
      description:
        'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
    }),
  ]),
  tags: Type.Optional(
    Type.Intersect([
      TagsSchema,
      Type.Any({
        description: 'Key-value pairs you can use to associate with the attribute group.',
      }),
    ]),
  ),
  clientToken: Type.Intersect([
    ClientTokenSchema,
    Type.Any({
      description:
        'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
    }),
  ]),
})

export type CreateAttributeGroupRequest = Static<typeof CreateAttributeGroupRequestSchema>

export const DeleteApplicationRequestSchema = Type.Object({})

export type DeleteApplicationRequest = Static<typeof DeleteApplicationRequestSchema>

export const DeleteAttributeGroupRequestSchema = Type.Object({})

export type DeleteAttributeGroupRequest = Static<typeof DeleteAttributeGroupRequestSchema>

export const DisassociateAttributeGroupRequestSchema = Type.Object({})

export type DisassociateAttributeGroupRequest = Static<
  typeof DisassociateAttributeGroupRequestSchema
>

export const DisassociateResourceRequestSchema = Type.Object({})

export type DisassociateResourceRequest = Static<typeof DisassociateResourceRequestSchema>

export const GetApplicationRequestSchema = Type.Object({})

export type GetApplicationRequest = Static<typeof GetApplicationRequestSchema>

export const GetAssociatedResourceRequestSchema = Type.Object({})

export type GetAssociatedResourceRequest = Static<typeof GetAssociatedResourceRequestSchema>

export const GetAttributeGroupRequestSchema = Type.Object({})

export type GetAttributeGroupRequest = Static<typeof GetAttributeGroupRequestSchema>

export const MaxResultsSchema = Type.Integer({ minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListApplicationsRequestSchema = Type.Object({})

export type ListApplicationsRequest = Static<typeof ListApplicationsRequestSchema>

export const ListAssociatedAttributeGroupsRequestSchema = Type.Object({})

export type ListAssociatedAttributeGroupsRequest = Static<
  typeof ListAssociatedAttributeGroupsRequestSchema
>

export const ListAssociatedResourcesRequestSchema = Type.Object({})

export type ListAssociatedResourcesRequest = Static<typeof ListAssociatedResourcesRequestSchema>

export const ListAttributeGroupsForApplicationRequestSchema = Type.Object({})

export type ListAttributeGroupsForApplicationRequest = Static<
  typeof ListAttributeGroupsForApplicationRequestSchema
>

export const ListAttributeGroupsRequestSchema = Type.Object({})

export type ListAttributeGroupsRequest = Static<typeof ListAttributeGroupsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object({})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PutConfigurationRequestSchema = Type.Object({
  configuration: Type.Intersect([
    AppRegistryConfigurationSchema,
    Type.Any({ description: ' Associates a <code>TagKey</code> configuration to an account. ' }),
  ]),
})

export type PutConfigurationRequest = Static<typeof PutConfigurationRequestSchema>

export const SyncResourceRequestSchema = Type.Object({})

export type SyncResourceRequest = Static<typeof SyncResourceRequestSchema>

export const TagKeysSchema = Type.Array(TagKeySchema, { minItems: 0, maxItems: 50 })

export type TagKeys = Static<typeof TagKeysSchema>

export const TagResourceRequestSchema = Type.Object({
  tags: Type.Intersect([
    TagsSchema,
    Type.Any({ description: 'The new or modified tags for the resource.' }),
  ]),
})

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = Type.Object({
  name: Type.Optional(
    Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'Deprecated: The new name of the application. The name must be unique in the region in which you are updating the application. Please do not use this field as we have stopped supporting name updates.Name update for application is deprecated.',
        deprecated: true,
      }),
    ]),
  ),
  description: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'The new description of the application.' }),
    ]),
  ),
})

export type UpdateApplicationRequest = Static<typeof UpdateApplicationRequestSchema>

export const UpdateAttributeGroupRequestSchema = Type.Object({
  name: Type.Optional(
    Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'Deprecated: The new name of the attribute group. The name must be unique in the region in which you are updating the attribute group. Please do not use this field as we have stopped supporting name updates.Name update for attribute group is deprecated.',
        deprecated: true,
      }),
    ]),
  ),
  description: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'The description of the attribute group that the user provides.' }),
    ]),
  ),
  attributes: Type.Optional(
    Type.Intersect([
      AttributesSchema,
      Type.Any({
        description:
          'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
      }),
    ]),
  ),
})

export type UpdateAttributeGroupRequest = Static<typeof UpdateAttributeGroupRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
