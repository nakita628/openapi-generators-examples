import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApplicationArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[a-z0-9]+/,
  ),
)

export type ApplicationArn = v.InferOutput<typeof ApplicationArnSchema>

export const AttributeGroupArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+/,
  ),
)

export type AttributeGroupArn = v.InferOutput<typeof AttributeGroupArnSchema>

export const AssociateAttributeGroupResponseSchema = v.partial(
  v.object({
    applicationArn: v.intersect([
      ApplicationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon resource name (ARN) of the application that was augmented with attributes.',
        ),
      ),
    ]),
    attributeGroupArn: v.intersect([
      AttributeGroupArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon resource name (ARN) of the attribute group that contains the application's new attributes.",
        ),
      ),
    ]),
  }),
)

export type AssociateAttributeGroupResponse = v.InferOutput<
  typeof AssociateAttributeGroupResponseSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const AssociateResourceResponseSchema = v.partial(
  v.object({
    applicationArn: v.intersect([
      ApplicationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon resource name (ARN) of the application that was augmented with attributes.',
        ),
      ),
    ]),
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon resource name (ARN) that specifies the resource.')),
    ]),
  }),
)

export type AssociateResourceResponse = v.InferOutput<typeof AssociateResourceResponseSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ApplicationIdSchema = v.pipe(v.string(), v.regex(/[a-z0-9]+/), v.codePoints(26))

export type ApplicationId = v.InferOutput<typeof ApplicationIdSchema>

export const NameSchema = v.pipe(
  v.string(),
  v.regex(/[-.\w]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type Name = v.InferOutput<typeof NameSchema>

export const DescriptionSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagsSchema = v.record(v.string(), TagValueSchema)

export type Tags = v.InferOutput<typeof TagsSchema>

export const ApplicationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        ApplicationIdSchema,
        v.pipe(v.any(), v.description('The identifier of the application.')),
      ]),
      arn: v.intersect([
        ApplicationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon resource name (ARN) that specifies the application across services.',
          ),
        ),
      ]),
      name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the application. The name must be unique in the region in which you are creating the application.',
          ),
        ),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the application.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ISO-8601 formatted timestamp of the moment when the application was created.',
          ),
        ),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The ISO-8601 formatted timestamp of the moment when the application was last updated.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('Key-value pairs you can use to associate with the application.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a Amazon Web Services Service Catalog AppRegistry application that is the top-level node in a hierarchy of related cloud resource abstractions.',
  ),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const CreateApplicationResponseSchema = v.partial(
  v.object({
    application: v.intersect([
      ApplicationSchema,
      v.pipe(v.any(), v.description('Information about the application.')),
    ]),
  }),
)

export type CreateApplicationResponse = v.InferOutput<typeof CreateApplicationResponseSchema>

export const AttributeGroupIdSchema = v.pipe(
  v.string(),
  v.regex(/[-.\w]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type AttributeGroupId = v.InferOutput<typeof AttributeGroupIdSchema>

export const AttributeGroupSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        AttributeGroupIdSchema,
        v.pipe(
          v.any(),
          v.description('The globally unique attribute group identifier of the attribute group.'),
        ),
      ]),
      arn: v.intersect([
        AttributeGroupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon resource name (ARN) that specifies the attribute group across services.',
          ),
        ),
      ]),
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the attribute group.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description('The description of the attribute group that the user provides.'),
        ),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ISO-8601 formatted timestamp of the moment the attribute group was created.',
          ),
        ),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ISO-8601 formatted timestamp of the moment the attribute group was last updated. This time is the same as the creationTime for a newly created attribute group.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('Key-value pairs you can use to associate with the attribute group.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a Amazon Web Services Service Catalog AppRegistry attribute group that is rich metadata which describes an application and its components.',
  ),
)

export type AttributeGroup = v.InferOutput<typeof AttributeGroupSchema>

export const CreateAttributeGroupResponseSchema = v.partial(
  v.object({
    attributeGroup: v.intersect([
      AttributeGroupSchema,
      v.pipe(v.any(), v.description('Information about the attribute group.')),
    ]),
  }),
)

export type CreateAttributeGroupResponse = v.InferOutput<typeof CreateAttributeGroupResponseSchema>

export const ApplicationSummarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        ApplicationIdSchema,
        v.pipe(v.any(), v.description('The identifier of the application.')),
      ]),
      arn: v.intersect([
        ApplicationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon resource name (ARN) that specifies the application across services.',
          ),
        ),
      ]),
      name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the application. The name must be unique in the region in which you are creating the application.',
          ),
        ),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the application.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ISO-8601 formatted timestamp of the moment when the application was created.',
          ),
        ),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The ISO-8601 formatted timestamp of the moment when the application was last updated.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Summary of a Amazon Web Services Service Catalog AppRegistry application.'),
)

export type ApplicationSummary = v.InferOutput<typeof ApplicationSummarySchema>

export const DeleteApplicationResponseSchema = v.partial(
  v.object({
    application: v.intersect([
      ApplicationSummarySchema,
      v.pipe(v.any(), v.description('Information about the deleted application.')),
    ]),
  }),
)

export type DeleteApplicationResponse = v.InferOutput<typeof DeleteApplicationResponseSchema>

export const CreatedBySchema = v.pipe(
  v.string(),
  v.regex(/^(?!-)([a-z0-9-]+\.)+(aws\.internal|amazonaws\.com(\.cn)?)$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type CreatedBy = v.InferOutput<typeof CreatedBySchema>

export const AttributeGroupSummarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        AttributeGroupIdSchema,
        v.pipe(
          v.any(),
          v.description('The globally unique attribute group identifier of the attribute group.'),
        ),
      ]),
      arn: v.intersect([
        AttributeGroupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon resource name (ARN) that specifies the attribute group across services.',
          ),
        ),
      ]),
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the attribute group.')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description('The description of the attribute group that the user provides.'),
        ),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ISO-8601 formatted timestamp of the moment the attribute group was created.',
          ),
        ),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ISO-8601 formatted timestamp of the moment the attribute group was last updated. This time is the same as the creationTime for a newly created attribute group.',
          ),
        ),
      ]),
      createdBy: v.intersect([
        CreatedBySchema,
        v.pipe(v.any(), v.description('The service principal that created the attribute group.')),
      ]),
    }),
  ),
  v.description('Summary of a Amazon Web Services Service Catalog AppRegistry attribute group.'),
)

export type AttributeGroupSummary = v.InferOutput<typeof AttributeGroupSummarySchema>

export const DeleteAttributeGroupResponseSchema = v.partial(
  v.object({
    attributeGroup: v.intersect([
      AttributeGroupSummarySchema,
      v.pipe(v.any(), v.description('Information about the deleted attribute group.')),
    ]),
  }),
)

export type DeleteAttributeGroupResponse = v.InferOutput<typeof DeleteAttributeGroupResponseSchema>

export const DisassociateAttributeGroupResponseSchema = v.partial(
  v.object({
    applicationArn: v.intersect([
      ApplicationArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon resource name (ARN) that specifies the application.'),
      ),
    ]),
    attributeGroupArn: v.intersect([
      AttributeGroupArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon resource name (ARN) that specifies the attribute group.'),
      ),
    ]),
  }),
)

export type DisassociateAttributeGroupResponse = v.InferOutput<
  typeof DisassociateAttributeGroupResponseSchema
>

export const DisassociateResourceResponseSchema = v.partial(
  v.object({
    applicationArn: v.intersect([
      ApplicationArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon resource name (ARN) that specifies the application.'),
      ),
    ]),
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon resource name (ARN) that specifies the resource.')),
    ]),
  }),
)

export type DisassociateResourceResponse = v.InferOutput<typeof DisassociateResourceResponseSchema>

export const AssociationCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type AssociationCount = v.InferOutput<typeof AssociationCountSchema>

export const ResourceGroupStateSchema = v.picklist([
  'CREATING',
  'CREATE_COMPLETE',
  'CREATE_FAILED',
  'UPDATING',
  'UPDATE_COMPLETE',
  'UPDATE_FAILED',
])

export type ResourceGroupState = v.InferOutput<typeof ResourceGroupStateSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const ResourceGroupSchema = v.pipe(
  v.partial(
    v.object({
      state: v.intersect([
        ResourceGroupStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the propagation process for the resource group. The states includes:</p> <p> <code>CREATING </code>if the resource group is in the process of being created.</p> <p> <code>CREATE_COMPLETE</code> if the resource group was created successfully.</p> <p> <code>CREATE_FAILED</code> if the resource group failed to be created.</p> <p> <code>UPDATING</code> if the resource group is in the process of being updated.</p> <p> <code>UPDATE_COMPLETE</code> if the resource group updated successfully.</p> <p> <code>UPDATE_FAILED</code> if the resource group could not update successfully.</p>',
          ),
        ),
      ]),
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon resource name (ARN) of the resource group.')),
      ]),
      errorMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The error message that generates when the propagation process for the resource group fails.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The information about the resource group integration.'),
)

export type ResourceGroup = v.InferOutput<typeof ResourceGroupSchema>

export const IntegrationsSchema = v.pipe(
  v.partial(
    v.object({
      resourceGroup: v.intersect([
        ResourceGroupSchema,
        v.pipe(v.any(), v.description(' The information about the resource group integration.')),
      ]),
    }),
  ),
  v.description(' The information about the service integration.'),
)

export type Integrations = v.InferOutput<typeof IntegrationsSchema>

export const GetApplicationResponseSchema = v.partial(
  v.object({
    id: v.intersect([
      ApplicationIdSchema,
      v.pipe(v.any(), v.description('The identifier of the application.')),
    ]),
    arn: v.intersect([
      ApplicationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon resource name (ARN) that specifies the application across services.',
        ),
      ),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the application. The name must be unique in the region in which you are creating the application.',
        ),
      ),
    ]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the application.')),
    ]),
    creationTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ISO-8601 formatted timestamp of the moment when the application was created.',
        ),
      ),
    ]),
    lastUpdateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ISO-8601 formatted timestamp of the moment when the application was last updated.',
        ),
      ),
    ]),
    associatedResourceCount: v.intersect([
      AssociationCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of top-level resources that were registered as part of this application.',
        ),
      ),
    ]),
    tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Key-value pairs associated with the application.')),
    ]),
    integrations: v.intersect([
      IntegrationsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The information about the integration of the application with other services, such as Resource Groups. ',
        ),
      ),
    ]),
  }),
)

export type GetApplicationResponse = v.InferOutput<typeof GetApplicationResponseSchema>

export const ResourceSpecifierSchema = v.pipe(
  v.string(),
  v.regex(/\S+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ResourceSpecifier = v.InferOutput<typeof ResourceSpecifierSchema>

export const StackArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws[-a-z]*:cloudformation:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:stack\/[a-zA-Z][-A-Za-z0-9]{0,127}\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}/,
  ),
)

export type StackArn = v.InferOutput<typeof StackArnSchema>

export const ResourceIntegrationsSchema = v.pipe(
  v.partial(
    v.object({
      resourceGroup: v.intersect([
        ResourceGroupSchema,
        v.pipe(v.any(), v.description('The information about the integration of Resource Groups.')),
      ]),
    }),
  ),
  v.description('The service integration information about the resource.'),
)

export type ResourceIntegrations = v.InferOutput<typeof ResourceIntegrationsSchema>

export const ResourceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceSpecifierSchema,
        v.pipe(v.any(), v.description('The name of the resource.')),
      ]),
      arn: v.intersect([
        StackArnSchema,
        v.pipe(v.any(), v.description('The Amazon resource name (ARN) of the resource.')),
      ]),
      associationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time the resource was associated with the application.'),
        ),
      ]),
      integrations: v.intersect([
        ResourceIntegrationsSchema,
        v.pipe(v.any(), v.description('The service integration information about the resource. ')),
      ]),
    }),
  ),
  v.description(' The information about the resource.'),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const GetAssociatedResourceResponseSchema = v.partial(
  v.object({
    resource: v.intersect([
      ResourceSchema,
      v.pipe(v.any(), v.description('The resource associated with the application.')),
    ]),
  }),
)

export type GetAssociatedResourceResponse = v.InferOutput<
  typeof GetAssociatedResourceResponseSchema
>

export const AttributesSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(8000),
)

export type Attributes = v.InferOutput<typeof AttributesSchema>

export const GetAttributeGroupResponseSchema = v.partial(
  v.object({
    id: v.intersect([
      AttributeGroupIdSchema,
      v.pipe(v.any(), v.description('The identifier of the attribute group.')),
    ]),
    arn: v.intersect([
      AttributeGroupArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon resource name (ARN) that specifies the attribute group across services.',
        ),
      ),
    ]),
    name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the attribute group.')),
    ]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(
        v.any(),
        v.description('The description of the attribute group that the user provides.'),
      ),
    ]),
    attributes: v.intersect([
      AttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
        ),
      ),
    ]),
    creationTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ISO-8601 formatted timestamp of the moment the attribute group was created.',
        ),
      ),
    ]),
    lastUpdateTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ISO-8601 formatted timestamp of the moment the attribute group was last updated. This time is the same as the creationTime for a newly created attribute group.',
        ),
      ),
    ]),
    tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Key-value pairs associated with the attribute group.')),
    ]),
    createdBy: v.intersect([
      CreatedBySchema,
      v.pipe(v.any(), v.description('The service principal that created the attribute group.')),
    ]),
  }),
)

export type GetAttributeGroupResponse = v.InferOutput<typeof GetAttributeGroupResponseSchema>

export const TagKeyConfigSchema = v.pipe(
  v.string(),
  v.regex(/^(?!\s+$)[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u),
  v.minCodePoints(0),
  v.maxCodePoints(128),
)

export type TagKeyConfig = v.InferOutput<typeof TagKeyConfigSchema>

export const TagQueryConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      tagKey: v.intersect([
        TagKeyConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Condition in the IAM policy that associates resources to an application. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' The definition of <code>tagQuery</code>. Specifies which resources are associated with an application. ',
  ),
)

export type TagQueryConfiguration = v.InferOutput<typeof TagQueryConfigurationSchema>

export const AppRegistryConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      tagQueryConfiguration: v.intersect([
        TagQueryConfigurationSchema,
        v.pipe(v.any(), v.description(' Includes the definition of a <code>tagQuery</code>. ')),
      ]),
    }),
  ),
  v.description(' Includes all of the AppRegistry settings. '),
)

export type AppRegistryConfiguration = v.InferOutput<typeof AppRegistryConfigurationSchema>

export const GetConfigurationResponseSchema = v.partial(
  v.object({
    configuration: v.intersect([
      AppRegistryConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(' Retrieves <code>TagKey</code> configuration from an account. '),
      ),
    ]),
  }),
)

export type GetConfigurationResponse = v.InferOutput<typeof GetConfigurationResponseSchema>

export const ApplicationSummariesSchema = v.array(ApplicationSummarySchema)

export type ApplicationSummaries = v.InferOutput<typeof ApplicationSummariesSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9+\/=]+/),
  v.minCodePoints(1),
  v.maxCodePoints(2024),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListApplicationsResponseSchema = v.partial(
  v.object({
    applications: v.intersect([
      ApplicationSummariesSchema,
      v.pipe(v.any(), v.description('This list of applications.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next page of results after a previous API call. ',
        ),
      ),
    ]),
  }),
)

export type ListApplicationsResponse = v.InferOutput<typeof ListApplicationsResponseSchema>

export const AttributeGroupIdsSchema = v.array(AttributeGroupIdSchema)

export type AttributeGroupIds = v.InferOutput<typeof AttributeGroupIdsSchema>

export const ListAssociatedAttributeGroupsResponseSchema = v.partial(
  v.object({
    attributeGroups: v.intersect([
      AttributeGroupIdsSchema,
      v.pipe(v.any(), v.description('A list of attribute group IDs.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next page of results after a previous API call. ',
        ),
      ),
    ]),
  }),
)

export type ListAssociatedAttributeGroupsResponse = v.InferOutput<
  typeof ListAssociatedAttributeGroupsResponseSchema
>

export const ResourceTypeSchema = v.picklist(['CFN_STACK', 'RESOURCE_TAG_VALUE'])

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ResourceDetailsSchema = v.pipe(
  v.partial(
    v.object({
      tagValue: v.intersect([
        TagValueSchema,
        v.pipe(v.any(), v.description('The value of the tag.')),
      ]),
    }),
  ),
  v.description(' The details related to the resource. '),
)

export type ResourceDetails = v.InferOutput<typeof ResourceDetailsSchema>

export const ResourceInfoSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceSpecifierSchema,
        v.pipe(v.any(), v.description('The name of the resource.')),
      ]),
      arn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon resource name (ARN) that specifies the resource across services.',
          ),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Provides information about the Service Catalog App Registry resource type. ',
          ),
        ),
      ]),
      resourceDetails: v.intersect([
        ResourceDetailsSchema,
        v.pipe(v.any(), v.description(' The details related to the resource. ')),
      ]),
    }),
  ),
  v.description('The information about the resource.'),
)

export type ResourceInfo = v.InferOutput<typeof ResourceInfoSchema>

export const ResourcesSchema = v.array(ResourceInfoSchema)

export type Resources = v.InferOutput<typeof ResourcesSchema>

export const ListAssociatedResourcesResponseSchema = v.partial(
  v.object({
    resources: v.intersect([
      ResourcesSchema,
      v.pipe(v.any(), v.description('Information about the resources.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next page of results after a previous API call. ',
        ),
      ),
    ]),
  }),
)

export type ListAssociatedResourcesResponse = v.InferOutput<
  typeof ListAssociatedResourcesResponseSchema
>

export const AttributeGroupSummariesSchema = v.array(AttributeGroupSummarySchema)

export type AttributeGroupSummaries = v.InferOutput<typeof AttributeGroupSummariesSchema>

export const ListAttributeGroupsResponseSchema = v.partial(
  v.object({
    attributeGroups: v.intersect([
      AttributeGroupSummariesSchema,
      v.pipe(v.any(), v.description('This list of attribute groups.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next page of results after a previous API call. ',
        ),
      ),
    ]),
  }),
)

export type ListAttributeGroupsResponse = v.InferOutput<typeof ListAttributeGroupsResponseSchema>

export const AttributeGroupDetailsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        AttributeGroupIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the attribute group.')),
      ]),
      arn: v.intersect([
        AttributeGroupArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon resource name (ARN) that specifies the attribute group.'),
        ),
      ]),
      name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<important> <p> This field is no longer supported. We recommend you don't use the field when using <code>ListAttributeGroupsForApplication</code>. </p> </important> <p> The name of the attribute group. </p>This field is deprecated. We recommend not using the field when using ListAttributeGroupsForApplication.",
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      createdBy: v.intersect([
        CreatedBySchema,
        v.pipe(v.any(), v.description('The service principal that created the attribute group.')),
      ]),
    }),
  ),
  v.description(' The details related to a specific AttributeGroup. '),
)

export type AttributeGroupDetails = v.InferOutput<typeof AttributeGroupDetailsSchema>

export const AttributeGroupDetailsListSchema = v.array(AttributeGroupDetailsSchema)

export type AttributeGroupDetailsList = v.InferOutput<typeof AttributeGroupDetailsListSchema>

export const ListAttributeGroupsForApplicationResponseSchema = v.partial(
  v.object({
    attributeGroupsDetails: v.intersect([
      AttributeGroupDetailsListSchema,
      v.pipe(v.any(), v.description(' The details related to a specific attribute group. ')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to get the next page of results after a previous API call.',
        ),
      ),
    ]),
  }),
)

export type ListAttributeGroupsForApplicationResponse = v.InferOutput<
  typeof ListAttributeGroupsForApplicationResponseSchema
>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([TagsSchema, v.pipe(v.any(), v.description('The tags on the resource.'))]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const SyncActionSchema = v.picklist(['START_SYNC', 'NO_ACTION'])

export type SyncAction = v.InferOutput<typeof SyncActionSchema>

export const SyncResourceResponseSchema = v.partial(
  v.object({
    applicationArn: v.intersect([
      ApplicationArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon resource name (ARN) that specifies the application.'),
      ),
    ]),
    resourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon resource name (ARN) that specifies the resource.')),
    ]),
    actionTaken: v.intersect([
      SyncActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The results of the output if an application is associated with an ARN value, which could be <code>syncStarted</code> or None.',
        ),
      ),
    ]),
  }),
)

export type SyncResourceResponse = v.InferOutput<typeof SyncResourceResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z+-=._:\/]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateApplicationResponseSchema = v.partial(
  v.object({
    application: v.intersect([
      ApplicationSchema,
      v.pipe(v.any(), v.description('The updated information of the application.')),
    ]),
  }),
)

export type UpdateApplicationResponse = v.InferOutput<typeof UpdateApplicationResponseSchema>

export const UpdateAttributeGroupResponseSchema = v.partial(
  v.object({
    attributeGroup: v.intersect([
      AttributeGroupSchema,
      v.pipe(v.any(), v.description('The updated information of the attribute group.')),
    ]),
  }),
)

export type UpdateAttributeGroupResponse = v.InferOutput<typeof UpdateAttributeGroupResponseSchema>

export const ApplicationSpecifierSchema = v.pipe(
  v.string(),
  v.regex(
    /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ApplicationSpecifier = v.InferOutput<typeof ApplicationSpecifierSchema>

export const AttributeGroupSpecifierSchema = v.pipe(
  v.string(),
  v.regex(
    /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type AttributeGroupSpecifier = v.InferOutput<typeof AttributeGroupSpecifierSchema>

export const AssociateAttributeGroupRequestSchema = v.partial(v.object({}))

export type AssociateAttributeGroupRequest = v.InferOutput<
  typeof AssociateAttributeGroupRequestSchema
>

export const AssociateResourceRequestSchema = v.partial(v.object({}))

export type AssociateResourceRequest = v.InferOutput<typeof AssociateResourceRequestSchema>

export const ClientTokenSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const CreateApplicationRequestSchema = v.object({
  name: v.intersect([
    NameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the application. The name must be unique in the region in which you are creating the application.',
      ),
    ),
  ]),
  description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the application.')),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description('Key-value pairs you can use to associate with the application.'),
      ),
    ]),
  ),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
      ),
    ),
  ]),
})

export type CreateApplicationRequest = v.InferOutput<typeof CreateApplicationRequestSchema>

export const CreateAttributeGroupRequestSchema = v.object({
  name: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The name of the attribute group.')),
  ]),
  description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(
        v.any(),
        v.description('The description of the attribute group that the user provides.'),
      ),
    ]),
  ),
  attributes: v.intersect([
    AttributesSchema,
    v.pipe(
      v.any(),
      v.description(
        'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description('Key-value pairs you can use to associate with the attribute group.'),
      ),
    ]),
  ),
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
      ),
    ),
  ]),
})

export type CreateAttributeGroupRequest = v.InferOutput<typeof CreateAttributeGroupRequestSchema>

export const DeleteApplicationRequestSchema = v.partial(v.object({}))

export type DeleteApplicationRequest = v.InferOutput<typeof DeleteApplicationRequestSchema>

export const DeleteAttributeGroupRequestSchema = v.partial(v.object({}))

export type DeleteAttributeGroupRequest = v.InferOutput<typeof DeleteAttributeGroupRequestSchema>

export const DisassociateAttributeGroupRequestSchema = v.partial(v.object({}))

export type DisassociateAttributeGroupRequest = v.InferOutput<
  typeof DisassociateAttributeGroupRequestSchema
>

export const DisassociateResourceRequestSchema = v.partial(v.object({}))

export type DisassociateResourceRequest = v.InferOutput<typeof DisassociateResourceRequestSchema>

export const GetApplicationRequestSchema = v.partial(v.object({}))

export type GetApplicationRequest = v.InferOutput<typeof GetApplicationRequestSchema>

export const GetAssociatedResourceRequestSchema = v.partial(v.object({}))

export type GetAssociatedResourceRequest = v.InferOutput<typeof GetAssociatedResourceRequestSchema>

export const GetAttributeGroupRequestSchema = v.partial(v.object({}))

export type GetAttributeGroupRequest = v.InferOutput<typeof GetAttributeGroupRequestSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListApplicationsRequestSchema = v.partial(v.object({}))

export type ListApplicationsRequest = v.InferOutput<typeof ListApplicationsRequestSchema>

export const ListAssociatedAttributeGroupsRequestSchema = v.partial(v.object({}))

export type ListAssociatedAttributeGroupsRequest = v.InferOutput<
  typeof ListAssociatedAttributeGroupsRequestSchema
>

export const ListAssociatedResourcesRequestSchema = v.partial(v.object({}))

export type ListAssociatedResourcesRequest = v.InferOutput<
  typeof ListAssociatedResourcesRequestSchema
>

export const ListAttributeGroupsForApplicationRequestSchema = v.partial(v.object({}))

export type ListAttributeGroupsForApplicationRequest = v.InferOutput<
  typeof ListAttributeGroupsForApplicationRequestSchema
>

export const ListAttributeGroupsRequestSchema = v.partial(v.object({}))

export type ListAttributeGroupsRequest = v.InferOutput<typeof ListAttributeGroupsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PutConfigurationRequestSchema = v.object({
  configuration: v.intersect([
    AppRegistryConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(' Associates a <code>TagKey</code> configuration to an account. '),
    ),
  ]),
})

export type PutConfigurationRequest = v.InferOutput<typeof PutConfigurationRequestSchema>

export const SyncResourceRequestSchema = v.partial(v.object({}))

export type SyncResourceRequest = v.InferOutput<typeof SyncResourceRequestSchema>

export const TagKeysSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50))

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagsSchema,
    v.pipe(v.any(), v.description('The new or modified tags for the resource.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = v.partial(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Deprecated: The new name of the application. The name must be unique in the region in which you are updating the application. Please do not use this field as we have stopped supporting name updates.Name update for application is deprecated.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The new description of the application.')),
    ]),
  }),
)

export type UpdateApplicationRequest = v.InferOutput<typeof UpdateApplicationRequestSchema>

export const UpdateAttributeGroupRequestSchema = v.partial(
  v.object({
    name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Deprecated: The new name of the attribute group. The name must be unique in the region in which you are updating the attribute group. Please do not use this field as we have stopped supporting name updates.Name update for attribute group is deprecated.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(
        v.any(),
        v.description('The description of the attribute group that the user provides.'),
      ),
    ]),
    attributes: v.intersect([
      AttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
        ),
      ),
    ]),
  }),
)

export type UpdateAttributeGroupRequest = v.InferOutput<typeof UpdateAttributeGroupRequestSchema>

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

export const putApplicationsApplicationAttributeGroupsAttributeGroupHandler = defineHandler({
  param: v.object({
    application: v.pipe(
      v.string(),
      v.regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(256),
    ),
    attributeGroup: v.pipe(
      v.string(),
      v.regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(512),
    ),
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
  response: AssociateAttributeGroupResponseSchema,
})

export const deleteApplicationsApplicationAttributeGroupsAttributeGroupHandler = defineHandler({
  param: v.object({
    application: v.pipe(
      v.string(),
      v.regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(256),
    ),
    attributeGroup: v.pipe(
      v.string(),
      v.regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(512),
    ),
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
  response: DisassociateAttributeGroupResponseSchema,
})

export const getApplicationsApplicationResourcesResourceTypeResourceHandler = defineHandler({
  param: v.object({
    application: v.pipe(
      v.string(),
      v.regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(256),
    ),
    resourceType: v.picklist(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
    resource: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(256)),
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
  response: GetAssociatedResourceResponseSchema,
})

export const putApplicationsApplicationResourcesResourceTypeResourceHandler = defineHandler({
  param: v.object({
    application: v.pipe(
      v.string(),
      v.regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(256),
    ),
    resourceType: v.picklist(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
    resource: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(256)),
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
  response: AssociateResourceResponseSchema,
})

export const deleteApplicationsApplicationResourcesResourceTypeResourceHandler = defineHandler({
  param: v.object({
    application: v.pipe(
      v.string(),
      v.regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(256),
    ),
    resourceType: v.picklist(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
    resource: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(256)),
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
  response: DisassociateResourceResponseSchema,
})

export const getApplicationsHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9+\/=]+/),
        v.minCodePoints(1),
        v.maxCodePoints(2024),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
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
  response: ListApplicationsResponseSchema,
})

export const postApplicationsHandler = defineHandler({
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
      v.pipe(v.string(), v.regex(/[-.\w]+/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description(
        'The name of the application. The name must be unique in the region in which you are creating the application.',
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('The description of the application.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('Key-value pairs you can use to associate with the application.'),
      ),
    ),
    clientToken: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      v.description(
        'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
      ),
    ),
  }),
  response: CreateApplicationResponseSchema,
})

export const getApplicationsApplicationHandler = defineHandler({
  param: v.object({
    application: v.pipe(
      v.string(),
      v.regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(256),
    ),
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
  response: GetApplicationResponseSchema,
})

export const deleteApplicationsApplicationHandler = defineHandler({
  param: v.object({
    application: v.pipe(
      v.string(),
      v.regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(256),
    ),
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
  response: DeleteApplicationResponseSchema,
})

export const patchApplicationsApplicationHandler = defineHandler({
  param: v.object({
    application: v.pipe(
      v.string(),
      v.regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(256),
    ),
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
  json: v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/[-.\w]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          'Deprecated: The new name of the application. The name must be unique in the region in which you are updating the application. Please do not use this field as we have stopped supporting name updates.',
        ),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('The new description of the application.'),
      ),
    }),
  ),
  response: UpdateApplicationResponseSchema,
})

export const getApplicationsApplicationAttributeGroupsHandler = defineHandler({
  param: v.object({
    application: v.pipe(
      v.string(),
      v.regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(256),
    ),
  }),
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9+\/=]+/),
        v.minCodePoints(1),
        v.maxCodePoints(2024),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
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
  response: ListAssociatedAttributeGroupsResponseSchema,
})

export const getApplicationsApplicationResourcesHandler = defineHandler({
  param: v.object({
    application: v.pipe(
      v.string(),
      v.regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(256),
    ),
  }),
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9+\/=]+/),
        v.minCodePoints(1),
        v.maxCodePoints(2024),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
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
  response: ListAssociatedResourcesResponseSchema,
})

export const getApplicationsApplicationAttributeGroupDetailsHandler = defineHandler({
  param: v.object({
    application: v.pipe(
      v.string(),
      v.regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(256),
    ),
  }),
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9+\/=]+/),
        v.minCodePoints(1),
        v.maxCodePoints(2024),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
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
  response: ListAttributeGroupsForApplicationResponseSchema,
})

export const getAttributeGroupsHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9+\/=]+/),
        v.minCodePoints(1),
        v.maxCodePoints(2024),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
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
  response: ListAttributeGroupsResponseSchema,
})

export const postAttributeGroupsHandler = defineHandler({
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
      v.pipe(v.string(), v.regex(/[-.\w]+/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('The name of the attribute group.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('The description of the attribute group that the user provides.'),
      ),
    ),
    attributes: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
        v.minCodePoints(1),
        v.maxCodePoints(8000),
      ),
      v.description(
        'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('Key-value pairs you can use to associate with the attribute group.'),
      ),
    ),
    clientToken: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      v.description(
        'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
      ),
    ),
  }),
  response: CreateAttributeGroupResponseSchema,
})

export const getAttributeGroupsAttributeGroupHandler = defineHandler({
  param: v.object({
    attributeGroup: v.pipe(
      v.string(),
      v.regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(512),
    ),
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
  response: GetAttributeGroupResponseSchema,
})

export const deleteAttributeGroupsAttributeGroupHandler = defineHandler({
  param: v.object({
    attributeGroup: v.pipe(
      v.string(),
      v.regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(512),
    ),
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
  response: DeleteAttributeGroupResponseSchema,
})

export const patchAttributeGroupsAttributeGroupHandler = defineHandler({
  param: v.object({
    attributeGroup: v.pipe(
      v.string(),
      v.regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(512),
    ),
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
  json: v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/[-.\w]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          'Deprecated: The new name of the attribute group. The name must be unique in the region in which you are updating the attribute group. Please do not use this field as we have stopped supporting name updates.',
        ),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('The description of the attribute group that the user provides.'),
      ),
      attributes: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
          v.minCodePoints(1),
          v.maxCodePoints(8000),
        ),
        v.description(
          'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
        ),
      ),
    }),
  ),
  response: UpdateAttributeGroupResponseSchema,
})

export const getConfigurationHandler = defineHandler({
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
  response: GetConfigurationResponseSchema,
})

export const putConfigurationHandler = defineHandler({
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
    configuration: v.pipe(
      v.partial(
        v.object({
          tagQueryConfiguration: v.intersect([
            TagQueryConfigurationSchema,
            v.pipe(v.any(), v.description(' Includes the definition of a <code>tagQuery</code>. ')),
          ]),
        }),
      ),
      v.description(' Includes all of the AppRegistry settings. '),
    ),
  }),
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(
        /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(1600),
    ),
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
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(
        /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(1600),
    ),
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
  json: v.object({
    tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description('The new or modified tags for the resource.'),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(
        /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(1600),
    ),
  }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(0),
      v.maxLength(50),
    ),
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
  response: UntagResourceResponseSchema,
})

export const postSyncResourceTypeResourceHandler = defineHandler({
  param: v.object({
    resourceType: v.picklist(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
    resource: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(256)),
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
  response: SyncResourceResponseSchema,
})
