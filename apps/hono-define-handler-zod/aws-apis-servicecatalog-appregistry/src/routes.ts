import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApplicationArnSchema = z
  .string()
  .regex(/arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[a-z0-9]+/)

export type ApplicationArn = z.infer<typeof ApplicationArnSchema>

export const AttributeGroupArnSchema = z
  .string()
  .regex(
    /arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+/,
  )

export type AttributeGroupArn = z.infer<typeof AttributeGroupArnSchema>

export const AssociateAttributeGroupResponseSchema = z.object({
  applicationArn: z
    .intersection(
      ApplicationArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon resource name (ARN) of the application that was augmented with attributes.',
        }),
    )
    .exactOptional(),
  attributeGroupArn: z
    .intersection(
      AttributeGroupArnSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon resource name (ARN) of the attribute group that contains the application's new attributes.",
        }),
    )
    .exactOptional(),
})

export type AssociateAttributeGroupResponse = z.infer<typeof AssociateAttributeGroupResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ArnSchema = z
  .string()
  .regex(/arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/)
  .min(1)
  .max(1600)

export type Arn = z.infer<typeof ArnSchema>

export const AssociateResourceResponseSchema = z.object({
  applicationArn: z
    .intersection(
      ApplicationArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon resource name (ARN) of the application that was augmented with attributes.',
        }),
    )
    .exactOptional(),
  resourceArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon resource name (ARN) that specifies the resource.' }),
    )
    .exactOptional(),
})

export type AssociateResourceResponse = z.infer<typeof AssociateResourceResponseSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ApplicationIdSchema = z
  .string()
  .regex(/[a-z0-9]+/)
  .length(26)

export type ApplicationId = z.infer<typeof ApplicationIdSchema>

export const NameSchema = z
  .string()
  .regex(/[-.\w]+/)
  .min(1)
  .max(256)

export type Name = z.infer<typeof NameSchema>

export const DescriptionSchema = z.string().max(1024)

export type Description = z.infer<typeof DescriptionSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const TagValueSchema = z
  .string()
  .regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagsSchema = z.record(z.string(), TagValueSchema)

export type Tags = z.infer<typeof TagsSchema>

export const ApplicationSchema = z
  .object({
    id: z
      .intersection(
        ApplicationIdSchema,
        z.any().meta({ description: 'The identifier of the application.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        ApplicationArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon resource name (ARN) that specifies the application across services.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the application. The name must be unique in the region in which you are creating the application.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the application.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The ISO-8601 formatted timestamp of the moment when the application was created.',
          }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' The ISO-8601 formatted timestamp of the moment when the application was last updated.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({ description: 'Key-value pairs you can use to associate with the application.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a Amazon Web Services Service Catalog AppRegistry application that is the top-level node in a hierarchy of related cloud resource abstractions.',
  })

export type Application = z.infer<typeof ApplicationSchema>

export const CreateApplicationResponseSchema = z.object({
  application: z
    .intersection(
      ApplicationSchema,
      z.any().meta({ description: 'Information about the application.' }),
    )
    .exactOptional(),
})

export type CreateApplicationResponse = z.infer<typeof CreateApplicationResponseSchema>

export const AttributeGroupIdSchema = z
  .string()
  .regex(/[-.\w]+/)
  .min(1)
  .max(256)

export type AttributeGroupId = z.infer<typeof AttributeGroupIdSchema>

export const AttributeGroupSchema = z
  .object({
    id: z
      .intersection(
        AttributeGroupIdSchema,
        z
          .any()
          .meta({
            description: 'The globally unique attribute group identifier of the attribute group.',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        AttributeGroupArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon resource name (ARN) that specifies the attribute group across services.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the attribute group.' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({ description: 'The description of the attribute group that the user provides.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The ISO-8601 formatted timestamp of the moment the attribute group was created.',
          }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The ISO-8601 formatted timestamp of the moment the attribute group was last updated. This time is the same as the creationTime for a newly created attribute group.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description: 'Key-value pairs you can use to associate with the attribute group.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a Amazon Web Services Service Catalog AppRegistry attribute group that is rich metadata which describes an application and its components.',
  })

export type AttributeGroup = z.infer<typeof AttributeGroupSchema>

export const CreateAttributeGroupResponseSchema = z.object({
  attributeGroup: z
    .intersection(
      AttributeGroupSchema,
      z.any().meta({ description: 'Information about the attribute group.' }),
    )
    .exactOptional(),
})

export type CreateAttributeGroupResponse = z.infer<typeof CreateAttributeGroupResponseSchema>

export const ApplicationSummarySchema = z
  .object({
    id: z
      .intersection(
        ApplicationIdSchema,
        z.any().meta({ description: 'The identifier of the application.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        ApplicationArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon resource name (ARN) that specifies the application across services.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the application. The name must be unique in the region in which you are creating the application.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the application.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The ISO-8601 formatted timestamp of the moment when the application was created.',
          }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' The ISO-8601 formatted timestamp of the moment when the application was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Summary of a Amazon Web Services Service Catalog AppRegistry application.',
  })

export type ApplicationSummary = z.infer<typeof ApplicationSummarySchema>

export const DeleteApplicationResponseSchema = z.object({
  application: z
    .intersection(
      ApplicationSummarySchema,
      z.any().meta({ description: 'Information about the deleted application.' }),
    )
    .exactOptional(),
})

export type DeleteApplicationResponse = z.infer<typeof DeleteApplicationResponseSchema>

export const CreatedBySchema = z
  .string()
  .regex(/^(?!-)([a-z0-9-]+\.)+(aws\.internal|amazonaws\.com(\.cn)?)$/)
  .min(1)
  .max(128)

export type CreatedBy = z.infer<typeof CreatedBySchema>

export const AttributeGroupSummarySchema = z
  .object({
    id: z
      .intersection(
        AttributeGroupIdSchema,
        z
          .any()
          .meta({
            description: 'The globally unique attribute group identifier of the attribute group.',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        AttributeGroupArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon resource name (ARN) that specifies the attribute group across services.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the attribute group.' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({ description: 'The description of the attribute group that the user provides.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The ISO-8601 formatted timestamp of the moment the attribute group was created.',
          }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The ISO-8601 formatted timestamp of the moment the attribute group was last updated. This time is the same as the creationTime for a newly created attribute group.',
          }),
      )
      .exactOptional(),
    createdBy: z
      .intersection(
        CreatedBySchema,
        z.any().meta({ description: 'The service principal that created the attribute group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Summary of a Amazon Web Services Service Catalog AppRegistry attribute group.',
  })

export type AttributeGroupSummary = z.infer<typeof AttributeGroupSummarySchema>

export const DeleteAttributeGroupResponseSchema = z.object({
  attributeGroup: z
    .intersection(
      AttributeGroupSummarySchema,
      z.any().meta({ description: 'Information about the deleted attribute group.' }),
    )
    .exactOptional(),
})

export type DeleteAttributeGroupResponse = z.infer<typeof DeleteAttributeGroupResponseSchema>

export const DisassociateAttributeGroupResponseSchema = z.object({
  applicationArn: z
    .intersection(
      ApplicationArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon resource name (ARN) that specifies the application.' }),
    )
    .exactOptional(),
  attributeGroupArn: z
    .intersection(
      AttributeGroupArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon resource name (ARN) that specifies the attribute group.',
        }),
    )
    .exactOptional(),
})

export type DisassociateAttributeGroupResponse = z.infer<
  typeof DisassociateAttributeGroupResponseSchema
>

export const DisassociateResourceResponseSchema = z.object({
  applicationArn: z
    .intersection(
      ApplicationArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon resource name (ARN) that specifies the application.' }),
    )
    .exactOptional(),
  resourceArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon resource name (ARN) that specifies the resource.' }),
    )
    .exactOptional(),
})

export type DisassociateResourceResponse = z.infer<typeof DisassociateResourceResponseSchema>

export const AssociationCountSchema = z.int().min(0)

export type AssociationCount = z.infer<typeof AssociationCountSchema>

export const ResourceGroupStateSchema = z.enum([
  'CREATING',
  'CREATE_COMPLETE',
  'CREATE_FAILED',
  'UPDATING',
  'UPDATE_COMPLETE',
  'UPDATE_FAILED',
])

export type ResourceGroupState = z.infer<typeof ResourceGroupStateSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const ResourceGroupSchema = z
  .object({
    state: z
      .intersection(
        ResourceGroupStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the propagation process for the resource group. The states includes:</p> <p> <code>CREATING </code>if the resource group is in the process of being created.</p> <p> <code>CREATE_COMPLETE</code> if the resource group was created successfully.</p> <p> <code>CREATE_FAILED</code> if the resource group failed to be created.</p> <p> <code>UPDATING</code> if the resource group is in the process of being updated.</p> <p> <code>UPDATE_COMPLETE</code> if the resource group updated successfully.</p> <p> <code>UPDATE_FAILED</code> if the resource group could not update successfully.</p>',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon resource name (ARN) of the resource group.' }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The error message that generates when the propagation process for the resource group fails.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The information about the resource group integration.' })

export type ResourceGroup = z.infer<typeof ResourceGroupSchema>

export const IntegrationsSchema = z
  .object({
    resourceGroup: z
      .intersection(
        ResourceGroupSchema,
        z.any().meta({ description: ' The information about the resource group integration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The information about the service integration.' })

export type Integrations = z.infer<typeof IntegrationsSchema>

export const GetApplicationResponseSchema = z.object({
  id: z
    .intersection(
      ApplicationIdSchema,
      z.any().meta({ description: 'The identifier of the application.' }),
    )
    .exactOptional(),
  arn: z
    .intersection(
      ApplicationArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon resource name (ARN) that specifies the application across services.',
        }),
    )
    .exactOptional(),
  name: z
    .intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the application. The name must be unique in the region in which you are creating the application.',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the application.' }),
    )
    .exactOptional(),
  creationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The ISO-8601 formatted timestamp of the moment when the application was created.',
        }),
    )
    .exactOptional(),
  lastUpdateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The ISO-8601 formatted timestamp of the moment when the application was last updated.',
        }),
    )
    .exactOptional(),
  associatedResourceCount: z
    .intersection(
      AssociationCountSchema,
      z
        .any()
        .meta({
          description:
            'The number of top-level resources that were registered as part of this application.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'Key-value pairs associated with the application.' }),
    )
    .exactOptional(),
  integrations: z
    .intersection(
      IntegrationsSchema,
      z
        .any()
        .meta({
          description:
            ' The information about the integration of the application with other services, such as Resource Groups. ',
        }),
    )
    .exactOptional(),
})

export type GetApplicationResponse = z.infer<typeof GetApplicationResponseSchema>

export const ResourceSpecifierSchema = z.string().regex(/\S+/).min(1).max(256)

export type ResourceSpecifier = z.infer<typeof ResourceSpecifierSchema>

export const StackArnSchema = z
  .string()
  .regex(
    /arn:aws[-a-z]*:cloudformation:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:stack\/[a-zA-Z][-A-Za-z0-9]{0,127}\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}/,
  )

export type StackArn = z.infer<typeof StackArnSchema>

export const ResourceIntegrationsSchema = z
  .object({
    resourceGroup: z
      .intersection(
        ResourceGroupSchema,
        z.any().meta({ description: 'The information about the integration of Resource Groups.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The service integration information about the resource.' })

export type ResourceIntegrations = z.infer<typeof ResourceIntegrationsSchema>

export const ResourceSchema = z
  .object({
    name: z
      .intersection(
        ResourceSpecifierSchema,
        z.any().meta({ description: 'The name of the resource.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        StackArnSchema,
        z.any().meta({ description: 'The Amazon resource name (ARN) of the resource.' }),
      )
      .exactOptional(),
    associationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the resource was associated with the application.' }),
      )
      .exactOptional(),
    integrations: z
      .intersection(
        ResourceIntegrationsSchema,
        z.any().meta({ description: 'The service integration information about the resource. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The information about the resource.' })

export type Resource = z.infer<typeof ResourceSchema>

export const GetAssociatedResourceResponseSchema = z.object({
  resource: z
    .intersection(
      ResourceSchema,
      z.any().meta({ description: 'The resource associated with the application.' }),
    )
    .exactOptional(),
})

export type GetAssociatedResourceResponse = z.infer<typeof GetAssociatedResourceResponseSchema>

export const AttributesSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .min(1)
  .max(8000)

export type Attributes = z.infer<typeof AttributesSchema>

export const GetAttributeGroupResponseSchema = z.object({
  id: z
    .intersection(
      AttributeGroupIdSchema,
      z.any().meta({ description: 'The identifier of the attribute group.' }),
    )
    .exactOptional(),
  arn: z
    .intersection(
      AttributeGroupArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon resource name (ARN) that specifies the attribute group across services.',
        }),
    )
    .exactOptional(),
  name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the attribute group.' }))
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({ description: 'The description of the attribute group that the user provides.' }),
    )
    .exactOptional(),
  attributes: z
    .intersection(
      AttributesSchema,
      z
        .any()
        .meta({
          description:
            'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
        }),
    )
    .exactOptional(),
  creationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The ISO-8601 formatted timestamp of the moment the attribute group was created.',
        }),
    )
    .exactOptional(),
  lastUpdateTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The ISO-8601 formatted timestamp of the moment the attribute group was last updated. This time is the same as the creationTime for a newly created attribute group.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'Key-value pairs associated with the attribute group.' }),
    )
    .exactOptional(),
  createdBy: z
    .intersection(
      CreatedBySchema,
      z.any().meta({ description: 'The service principal that created the attribute group.' }),
    )
    .exactOptional(),
})

export type GetAttributeGroupResponse = z.infer<typeof GetAttributeGroupResponseSchema>

export const TagKeyConfigSchema = z
  .string()
  .regex(/^(?!\s+$)[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u)
  .min(0)
  .max(128)

export type TagKeyConfig = z.infer<typeof TagKeyConfigSchema>

export const TagQueryConfigurationSchema = z
  .object({
    tagKey: z
      .intersection(
        TagKeyConfigSchema,
        z
          .any()
          .meta({
            description:
              ' Condition in the IAM policy that associates resources to an application. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The definition of <code>tagQuery</code>. Specifies which resources are associated with an application. ',
  })

export type TagQueryConfiguration = z.infer<typeof TagQueryConfigurationSchema>

export const AppRegistryConfigurationSchema = z
  .object({
    tagQueryConfiguration: z
      .intersection(
        TagQueryConfigurationSchema,
        z.any().meta({ description: ' Includes the definition of a <code>tagQuery</code>. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Includes all of the AppRegistry settings. ' })

export type AppRegistryConfiguration = z.infer<typeof AppRegistryConfigurationSchema>

export const GetConfigurationResponseSchema = z.object({
  configuration: z
    .intersection(
      AppRegistryConfigurationSchema,
      z
        .any()
        .meta({ description: ' Retrieves <code>TagKey</code> configuration from an account. ' }),
    )
    .exactOptional(),
})

export type GetConfigurationResponse = z.infer<typeof GetConfigurationResponseSchema>

export const ApplicationSummariesSchema = z.array(ApplicationSummarySchema)

export type ApplicationSummaries = z.infer<typeof ApplicationSummariesSchema>

export const NextTokenSchema = z
  .string()
  .regex(/[A-Za-z0-9+\/=]+/)
  .min(1)
  .max(2024)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListApplicationsResponseSchema = z.object({
  applications: z
    .intersection(
      ApplicationSummariesSchema,
      z.any().meta({ description: 'This list of applications.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next page of results after a previous API call. ',
        }),
    )
    .exactOptional(),
})

export type ListApplicationsResponse = z.infer<typeof ListApplicationsResponseSchema>

export const AttributeGroupIdsSchema = z.array(AttributeGroupIdSchema)

export type AttributeGroupIds = z.infer<typeof AttributeGroupIdsSchema>

export const ListAssociatedAttributeGroupsResponseSchema = z.object({
  attributeGroups: z
    .intersection(
      AttributeGroupIdsSchema,
      z.any().meta({ description: 'A list of attribute group IDs.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next page of results after a previous API call. ',
        }),
    )
    .exactOptional(),
})

export type ListAssociatedAttributeGroupsResponse = z.infer<
  typeof ListAssociatedAttributeGroupsResponseSchema
>

export const ResourceTypeSchema = z.enum(['CFN_STACK', 'RESOURCE_TAG_VALUE'])

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const ResourceDetailsSchema = z
  .object({
    tagValue: z
      .intersection(TagValueSchema, z.any().meta({ description: 'The value of the tag.' }))
      .exactOptional(),
  })
  .meta({ description: ' The details related to the resource. ' })

export type ResourceDetails = z.infer<typeof ResourceDetailsSchema>

export const ResourceInfoSchema = z
  .object({
    name: z
      .intersection(
        ResourceSpecifierSchema,
        z.any().meta({ description: 'The name of the resource.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon resource name (ARN) that specifies the resource across services.',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              ' Provides information about the Service Catalog App Registry resource type. ',
          }),
      )
      .exactOptional(),
    resourceDetails: z
      .intersection(
        ResourceDetailsSchema,
        z.any().meta({ description: ' The details related to the resource. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The information about the resource.' })

export type ResourceInfo = z.infer<typeof ResourceInfoSchema>

export const ResourcesSchema = z.array(ResourceInfoSchema)

export type Resources = z.infer<typeof ResourcesSchema>

export const ListAssociatedResourcesResponseSchema = z.object({
  resources: z
    .intersection(
      ResourcesSchema,
      z.any().meta({ description: 'Information about the resources.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next page of results after a previous API call. ',
        }),
    )
    .exactOptional(),
})

export type ListAssociatedResourcesResponse = z.infer<typeof ListAssociatedResourcesResponseSchema>

export const AttributeGroupSummariesSchema = z.array(AttributeGroupSummarySchema)

export type AttributeGroupSummaries = z.infer<typeof AttributeGroupSummariesSchema>

export const ListAttributeGroupsResponseSchema = z.object({
  attributeGroups: z
    .intersection(
      AttributeGroupSummariesSchema,
      z.any().meta({ description: 'This list of attribute groups.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next page of results after a previous API call. ',
        }),
    )
    .exactOptional(),
})

export type ListAttributeGroupsResponse = z.infer<typeof ListAttributeGroupsResponseSchema>

export const AttributeGroupDetailsSchema = z
  .object({
    id: z
      .intersection(
        AttributeGroupIdSchema,
        z.any().meta({ description: 'The unique identifier of the attribute group.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        AttributeGroupArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon resource name (ARN) that specifies the attribute group.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              "<important> <p> This field is no longer supported. We recommend you don't use the field when using <code>ListAttributeGroupsForApplication</code>. </p> </important> <p> The name of the attribute group. </p>This field is deprecated. We recommend not using the field when using ListAttributeGroupsForApplication.",
            deprecated: true,
          }),
      )
      .exactOptional(),
    createdBy: z
      .intersection(
        CreatedBySchema,
        z.any().meta({ description: 'The service principal that created the attribute group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The details related to a specific AttributeGroup. ' })

export type AttributeGroupDetails = z.infer<typeof AttributeGroupDetailsSchema>

export const AttributeGroupDetailsListSchema = z.array(AttributeGroupDetailsSchema)

export type AttributeGroupDetailsList = z.infer<typeof AttributeGroupDetailsListSchema>

export const ListAttributeGroupsForApplicationResponseSchema = z.object({
  attributeGroupsDetails: z
    .intersection(
      AttributeGroupDetailsListSchema,
      z.any().meta({ description: ' The details related to a specific attribute group. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next page of results after a previous API call.',
        }),
    )
    .exactOptional(),
})

export type ListAttributeGroupsForApplicationResponse = z.infer<
  typeof ListAttributeGroupsForApplicationResponseSchema
>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'The tags on the resource.' }))
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const SyncActionSchema = z.enum(['START_SYNC', 'NO_ACTION'])

export type SyncAction = z.infer<typeof SyncActionSchema>

export const SyncResourceResponseSchema = z.object({
  applicationArn: z
    .intersection(
      ApplicationArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon resource name (ARN) that specifies the application.' }),
    )
    .exactOptional(),
  resourceArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon resource name (ARN) that specifies the resource.' }),
    )
    .exactOptional(),
  actionTaken: z
    .intersection(
      SyncActionSchema,
      z
        .any()
        .meta({
          description:
            'The results of the output if an application is associated with an ARN value, which could be <code>syncStarted</code> or None.',
        }),
    )
    .exactOptional(),
})

export type SyncResourceResponse = z.infer<typeof SyncResourceResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/[a-zA-Z+-=._:\/]+/)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateApplicationResponseSchema = z.object({
  application: z
    .intersection(
      ApplicationSchema,
      z.any().meta({ description: 'The updated information of the application.' }),
    )
    .exactOptional(),
})

export type UpdateApplicationResponse = z.infer<typeof UpdateApplicationResponseSchema>

export const UpdateAttributeGroupResponseSchema = z.object({
  attributeGroup: z
    .intersection(
      AttributeGroupSchema,
      z.any().meta({ description: 'The updated information of the attribute group.' }),
    )
    .exactOptional(),
})

export type UpdateAttributeGroupResponse = z.infer<typeof UpdateAttributeGroupResponseSchema>

export const ApplicationSpecifierSchema = z
  .string()
  .regex(
    /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
  )
  .min(1)
  .max(256)

export type ApplicationSpecifier = z.infer<typeof ApplicationSpecifierSchema>

export const AttributeGroupSpecifierSchema = z
  .string()
  .regex(
    /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
  )
  .min(1)
  .max(512)

export type AttributeGroupSpecifier = z.infer<typeof AttributeGroupSpecifierSchema>

export const AssociateAttributeGroupRequestSchema = z.object({})

export type AssociateAttributeGroupRequest = z.infer<typeof AssociateAttributeGroupRequestSchema>

export const AssociateResourceRequestSchema = z.object({})

export type AssociateResourceRequest = z.infer<typeof AssociateResourceRequestSchema>

export const ClientTokenSchema = z
  .string()
  .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
  .min(1)
  .max(128)

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const CreateApplicationRequestSchema = z.object({
  name: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the application. The name must be unique in the region in which you are creating the application.',
      }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the application.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({ description: 'Key-value pairs you can use to associate with the application.' }),
    )
    .exactOptional(),
  clientToken: z.intersection(
    ClientTokenSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
      }),
  ),
})

export type CreateApplicationRequest = z.infer<typeof CreateApplicationRequestSchema>

export const CreateAttributeGroupRequestSchema = z.object({
  name: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of the attribute group.' }),
  ),
  description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({ description: 'The description of the attribute group that the user provides.' }),
    )
    .exactOptional(),
  attributes: z.intersection(
    AttributesSchema,
    z
      .any()
      .meta({
        description:
          'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
      }),
  ),
  tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description: 'Key-value pairs you can use to associate with the attribute group.',
        }),
    )
    .exactOptional(),
  clientToken: z.intersection(
    ClientTokenSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
      }),
  ),
})

export type CreateAttributeGroupRequest = z.infer<typeof CreateAttributeGroupRequestSchema>

export const DeleteApplicationRequestSchema = z.object({})

export type DeleteApplicationRequest = z.infer<typeof DeleteApplicationRequestSchema>

export const DeleteAttributeGroupRequestSchema = z.object({})

export type DeleteAttributeGroupRequest = z.infer<typeof DeleteAttributeGroupRequestSchema>

export const DisassociateAttributeGroupRequestSchema = z.object({})

export type DisassociateAttributeGroupRequest = z.infer<
  typeof DisassociateAttributeGroupRequestSchema
>

export const DisassociateResourceRequestSchema = z.object({})

export type DisassociateResourceRequest = z.infer<typeof DisassociateResourceRequestSchema>

export const GetApplicationRequestSchema = z.object({})

export type GetApplicationRequest = z.infer<typeof GetApplicationRequestSchema>

export const GetAssociatedResourceRequestSchema = z.object({})

export type GetAssociatedResourceRequest = z.infer<typeof GetAssociatedResourceRequestSchema>

export const GetAttributeGroupRequestSchema = z.object({})

export type GetAttributeGroupRequest = z.infer<typeof GetAttributeGroupRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListApplicationsRequestSchema = z.object({})

export type ListApplicationsRequest = z.infer<typeof ListApplicationsRequestSchema>

export const ListAssociatedAttributeGroupsRequestSchema = z.object({})

export type ListAssociatedAttributeGroupsRequest = z.infer<
  typeof ListAssociatedAttributeGroupsRequestSchema
>

export const ListAssociatedResourcesRequestSchema = z.object({})

export type ListAssociatedResourcesRequest = z.infer<typeof ListAssociatedResourcesRequestSchema>

export const ListAttributeGroupsForApplicationRequestSchema = z.object({})

export type ListAttributeGroupsForApplicationRequest = z.infer<
  typeof ListAttributeGroupsForApplicationRequestSchema
>

export const ListAttributeGroupsRequestSchema = z.object({})

export type ListAttributeGroupsRequest = z.infer<typeof ListAttributeGroupsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutConfigurationRequestSchema = z.object({
  configuration: z.intersection(
    AppRegistryConfigurationSchema,
    z
      .any()
      .meta({ description: ' Associates a <code>TagKey</code> configuration to an account. ' }),
  ),
})

export type PutConfigurationRequest = z.infer<typeof PutConfigurationRequestSchema>

export const SyncResourceRequestSchema = z.object({})

export type SyncResourceRequest = z.infer<typeof SyncResourceRequestSchema>

export const TagKeysSchema = z.array(TagKeySchema).min(0).max(50)

export type TagKeys = z.infer<typeof TagKeysSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagsSchema,
    z.any().meta({ description: 'The new or modified tags for the resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = z.object({
  name: z
    .intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'Deprecated: The new name of the application. The name must be unique in the region in which you are updating the application. Please do not use this field as we have stopped supporting name updates.Name update for application is deprecated.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The new description of the application.' }),
    )
    .exactOptional(),
})

export type UpdateApplicationRequest = z.infer<typeof UpdateApplicationRequestSchema>

export const UpdateAttributeGroupRequestSchema = z.object({
  name: z
    .intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'Deprecated: The new name of the attribute group. The name must be unique in the region in which you are updating the attribute group. Please do not use this field as we have stopped supporting name updates.Name update for attribute group is deprecated.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({ description: 'The description of the attribute group that the user provides.' }),
    )
    .exactOptional(),
  attributes: z
    .intersection(
      AttributesSchema,
      z
        .any()
        .meta({
          description:
            'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
        }),
    )
    .exactOptional(),
})

export type UpdateAttributeGroupRequest = z.infer<typeof UpdateAttributeGroupRequestSchema>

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

export const putApplicationsApplicationAttributeGroupsAttributeGroupHandler = defineHandler({
  param: z.object({
    application: z
      .string()
      .regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      )
      .min(1)
      .max(256),
    attributeGroup: z
      .string()
      .regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
      )
      .min(1)
      .max(512),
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
  response: AssociateAttributeGroupResponseSchema,
})

export const deleteApplicationsApplicationAttributeGroupsAttributeGroupHandler = defineHandler({
  param: z.object({
    application: z
      .string()
      .regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      )
      .min(1)
      .max(256),
    attributeGroup: z
      .string()
      .regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
      )
      .min(1)
      .max(512),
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
  response: DisassociateAttributeGroupResponseSchema,
})

export const getApplicationsApplicationResourcesResourceTypeResourceHandler = defineHandler({
  param: z.object({
    application: z
      .string()
      .regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      )
      .min(1)
      .max(256),
    resourceType: z.enum(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
    resource: z.string().regex(/\S+/).min(1).max(256),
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
  response: GetAssociatedResourceResponseSchema,
})

export const putApplicationsApplicationResourcesResourceTypeResourceHandler = defineHandler({
  param: z.object({
    application: z
      .string()
      .regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      )
      .min(1)
      .max(256),
    resourceType: z.enum(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
    resource: z.string().regex(/\S+/).min(1).max(256),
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
  response: AssociateResourceResponseSchema,
})

export const deleteApplicationsApplicationResourcesResourceTypeResourceHandler = defineHandler({
  param: z.object({
    application: z
      .string()
      .regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      )
      .min(1)
      .max(256),
    resourceType: z.enum(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
    resource: z.string().regex(/\S+/).min(1).max(256),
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
  response: DisassociateResourceResponseSchema,
})

export const getApplicationsHandler = defineHandler({
  query: z.object({
    nextToken: z
      .string()
      .regex(/[A-Za-z0-9+\/=]+/)
      .min(1)
      .max(2024)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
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
  response: ListApplicationsResponseSchema,
})

export const postApplicationsHandler = defineHandler({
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
      .regex(/[-.\w]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          'The name of the application. The name must be unique in the region in which you are creating the application.',
      }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'The description of the application.' })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'Key-value pairs you can use to associate with the application.' })
      .exactOptional(),
    clientToken: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
      .min(1)
      .max(128)
      .meta({
        description:
          'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
      }),
  }),
  response: CreateApplicationResponseSchema,
})

export const getApplicationsApplicationHandler = defineHandler({
  param: z.object({
    application: z
      .string()
      .regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      )
      .min(1)
      .max(256),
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
  response: GetApplicationResponseSchema,
})

export const deleteApplicationsApplicationHandler = defineHandler({
  param: z.object({
    application: z
      .string()
      .regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      )
      .min(1)
      .max(256),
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
  response: DeleteApplicationResponseSchema,
})

export const patchApplicationsApplicationHandler = defineHandler({
  param: z.object({
    application: z
      .string()
      .regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      )
      .min(1)
      .max(256),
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
    name: z
      .string()
      .regex(/[-.\w]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          'Deprecated: The new name of the application. The name must be unique in the region in which you are updating the application. Please do not use this field as we have stopped supporting name updates.',
      })
      .exactOptional(),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'The new description of the application.' })
      .exactOptional(),
  }),
  response: UpdateApplicationResponseSchema,
})

export const getApplicationsApplicationAttributeGroupsHandler = defineHandler({
  param: z.object({
    application: z
      .string()
      .regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      )
      .min(1)
      .max(256),
  }),
  query: z.object({
    nextToken: z
      .string()
      .regex(/[A-Za-z0-9+\/=]+/)
      .min(1)
      .max(2024)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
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
  response: ListAssociatedAttributeGroupsResponseSchema,
})

export const getApplicationsApplicationResourcesHandler = defineHandler({
  param: z.object({
    application: z
      .string()
      .regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      )
      .min(1)
      .max(256),
  }),
  query: z.object({
    nextToken: z
      .string()
      .regex(/[A-Za-z0-9+\/=]+/)
      .min(1)
      .max(2024)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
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
  response: ListAssociatedResourcesResponseSchema,
})

export const getApplicationsApplicationAttributeGroupDetailsHandler = defineHandler({
  param: z.object({
    application: z
      .string()
      .regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
      )
      .min(1)
      .max(256),
  }),
  query: z.object({
    nextToken: z
      .string()
      .regex(/[A-Za-z0-9+\/=]+/)
      .min(1)
      .max(2024)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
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
  response: ListAttributeGroupsForApplicationResponseSchema,
})

export const getAttributeGroupsHandler = defineHandler({
  query: z.object({
    nextToken: z
      .string()
      .regex(/[A-Za-z0-9+\/=]+/)
      .min(1)
      .max(2024)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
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
  response: ListAttributeGroupsResponseSchema,
})

export const postAttributeGroupsHandler = defineHandler({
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
      .regex(/[-.\w]+/)
      .min(1)
      .max(256)
      .meta({ description: 'The name of the attribute group.' }),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'The description of the attribute group that the user provides.' })
      .exactOptional(),
    attributes: z
      .string()
      .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
      .min(1)
      .max(8000)
      .meta({
        description:
          'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
      }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'Key-value pairs you can use to associate with the attribute group.' })
      .exactOptional(),
    clientToken: z
      .string()
      .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
      .min(1)
      .max(128)
      .meta({
        description:
          'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
      }),
  }),
  response: CreateAttributeGroupResponseSchema,
})

export const getAttributeGroupsAttributeGroupHandler = defineHandler({
  param: z.object({
    attributeGroup: z
      .string()
      .regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
      )
      .min(1)
      .max(512),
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
  response: GetAttributeGroupResponseSchema,
})

export const deleteAttributeGroupsAttributeGroupHandler = defineHandler({
  param: z.object({
    attributeGroup: z
      .string()
      .regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
      )
      .min(1)
      .max(512),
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
  response: DeleteAttributeGroupResponseSchema,
})

export const patchAttributeGroupsAttributeGroupHandler = defineHandler({
  param: z.object({
    attributeGroup: z
      .string()
      .regex(
        /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
      )
      .min(1)
      .max(512),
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
    name: z
      .string()
      .regex(/[-.\w]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          'Deprecated: The new name of the attribute group. The name must be unique in the region in which you are updating the attribute group. Please do not use this field as we have stopped supporting name updates.',
      })
      .exactOptional(),
    description: z
      .string()
      .max(1024)
      .meta({ description: 'The description of the attribute group that the user provides.' })
      .exactOptional(),
    attributes: z
      .string()
      .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
      .min(1)
      .max(8000)
      .meta({
        description:
          'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
      })
      .exactOptional(),
  }),
  response: UpdateAttributeGroupResponseSchema,
})

export const getConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetConfigurationResponseSchema,
})

export const putConfigurationHandler = defineHandler({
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
    configuration: z
      .object({
        tagQueryConfiguration: z
          .intersection(
            TagQueryConfigurationSchema,
            z.any().meta({ description: ' Includes the definition of a <code>tagQuery</code>. ' }),
          )
          .exactOptional(),
      })
      .meta({ description: ' Includes all of the AppRegistry settings. ' }),
  }),
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(
        /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
      )
      .min(1)
      .max(1600),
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
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(
        /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
      )
      .min(1)
      .max(1600),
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
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The new or modified tags for the resource.' }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(
        /arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
      )
      .min(1)
      .max(1600),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(0).max(50),
    ),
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
  response: UntagResourceResponseSchema,
})

export const postSyncResourceTypeResourceHandler = defineHandler({
  param: z.object({
    resourceType: z.enum(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
    resource: z.string().regex(/\S+/).min(1).max(256),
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
  response: SyncResourceResponseSchema,
})
