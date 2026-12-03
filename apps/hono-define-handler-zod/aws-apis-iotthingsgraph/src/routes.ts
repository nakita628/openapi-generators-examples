import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssociateEntityToThingResponseSchema = z.object({})

export type AssociateEntityToThingResponse = z.infer<typeof AssociateEntityToThingResponseSchema>

export const ThingNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)

export type ThingName = z.infer<typeof ThingNameSchema>

export const UrnSchema = z
  .string()
  .regex(
    /^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}\/[0-9]+\/)*[\p{Alnum}_]+(\/[\p{Alnum}_]+)*):([\p{Alpha}]*):([\p{Alnum}_]+(\/[\p{Alnum}_]+)*)$/u,
  )
  .max(160)

export type Urn = z.infer<typeof UrnSchema>

export const VersionSchema = z.int()

export type Version = z.infer<typeof VersionSchema>

export const AssociateEntityToThingRequestSchema = z.object({
  thingName: z.intersection(
    ThingNameSchema,
    z.any().meta({ description: 'The name of the thing to which the entity is to be associated.' }),
  ),
  entityId: z.intersection(
    UrnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the device to be associated with the thing.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:device:DEVICENAME</code> </p>',
      }),
  ),
  namespaceVersion: z
    .intersection(
      VersionSchema,
      z
        .any()
        .meta({
          description:
            "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
        }),
    )
    .exactOptional(),
})

export type AssociateEntityToThingRequest = z.infer<typeof AssociateEntityToThingRequestSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InternalFailureExceptionSchema = z.any()

export type InternalFailureException = z.infer<typeof InternalFailureExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ArnSchema = z.string()

export type Arn = z.infer<typeof ArnSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const FlowTemplateSummarySchema = z
  .object({
    id: z
      .intersection(UrnSchema, z.any().meta({ description: 'The ID of the workflow.' }))
      .exactOptional(),
    arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the workflow.' }))
      .exactOptional(),
    revisionNumber: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The revision number of the workflow.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date when the workflow was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that contains summary information about a workflow.' })

export type FlowTemplateSummary = z.infer<typeof FlowTemplateSummarySchema>

export const CreateFlowTemplateResponseSchema = z.object({
  summary: z
    .intersection(
      FlowTemplateSummarySchema,
      z.any().meta({ description: 'The summary object that describes the created workflow.' }),
    )
    .exactOptional(),
})

export type CreateFlowTemplateResponse = z.infer<typeof CreateFlowTemplateResponseSchema>

export const DefinitionLanguageSchema = z.literal('GRAPHQL')

export type DefinitionLanguage = z.infer<typeof DefinitionLanguageSchema>

export const DefinitionTextSchema = z.string().max(1048576)

export type DefinitionText = z.infer<typeof DefinitionTextSchema>

export const DefinitionDocumentSchema = z
  .object({
    language: z.intersection(
      DefinitionLanguageSchema,
      z
        .any()
        .meta({
          description:
            'The language used to define the entity. <code>GRAPHQL</code> is the only valid value.',
        }),
    ),
    text: z.intersection(
      DefinitionTextSchema,
      z.any().meta({ description: 'The GraphQL text that defines the entity.' }),
    ),
  })
  .meta({ description: 'A document that defines an entity. ' })

export type DefinitionDocument = z.infer<typeof DefinitionDocumentSchema>

export const CreateFlowTemplateRequestSchema = z.object({
  definition: z.intersection(
    DefinitionDocumentSchema,
    z.any().meta({ description: 'The workflow <code>DefinitionDocument</code>.' }),
  ),
  compatibleNamespaceVersion: z
    .intersection(
      VersionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The namespace version in which the workflow is to be created.</p> <p>If no value is specified, the latest version is used by default.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateFlowTemplateRequest = z.infer<typeof CreateFlowTemplateRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const SystemInstanceDeploymentStatusSchema = z.enum([
  'NOT_DEPLOYED',
  'BOOTSTRAP',
  'DEPLOY_IN_PROGRESS',
  'DEPLOYED_IN_TARGET',
  'UNDEPLOY_IN_PROGRESS',
  'FAILED',
  'PENDING_DELETE',
  'DELETED_IN_TARGET',
])

export type SystemInstanceDeploymentStatus = z.infer<typeof SystemInstanceDeploymentStatusSchema>

export const DeploymentTargetSchema = z.enum(['GREENGRASS', 'CLOUD'])

export type DeploymentTarget = z.infer<typeof DeploymentTargetSchema>

export const GroupNameSchema = z.string()

export type GroupName = z.infer<typeof GroupNameSchema>

export const GreengrassGroupIdSchema = z.string()

export type GreengrassGroupId = z.infer<typeof GreengrassGroupIdSchema>

export const GreengrassGroupVersionIdSchema = z.string()

export type GreengrassGroupVersionId = z.infer<typeof GreengrassGroupVersionIdSchema>

export const SystemInstanceSummarySchema = z
  .object({
    id: z
      .intersection(UrnSchema, z.any().meta({ description: 'The ID of the system instance.' }))
      .exactOptional(),
    arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the system instance.' }))
      .exactOptional(),
    status: z
      .intersection(
        SystemInstanceDeploymentStatusSchema,
        z.any().meta({ description: 'The status of the system instance.' }),
      )
      .exactOptional(),
    target: z
      .intersection(
        DeploymentTargetSchema,
        z.any().meta({ description: 'The target of the system instance.' }),
      )
      .exactOptional(),
    greengrassGroupName: z
      .intersection(
        GroupNameSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Greengrass group where the system instance is deployed.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date when the system instance was created.' }),
      )
      .exactOptional(),
    updatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: ' The date and time when the system instance was last updated.' }),
      )
      .exactOptional(),
    greengrassGroupId: z
      .intersection(
        GreengrassGroupIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Greengrass group where the system instance is deployed.',
          }),
      )
      .exactOptional(),
    greengrassGroupVersionId: z
      .intersection(
        GreengrassGroupVersionIdSchema,
        z
          .any()
          .meta({
            description:
              'The version of the Greengrass group where the system instance is deployed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that contains summary information about a system instance.' })

export type SystemInstanceSummary = z.infer<typeof SystemInstanceSummarySchema>

export const CreateSystemInstanceResponseSchema = z.object({
  summary: z
    .intersection(
      SystemInstanceSummarySchema,
      z.any().meta({ description: 'The summary object that describes the new system instance.' }),
    )
    .exactOptional(),
})

export type CreateSystemInstanceResponse = z.infer<typeof CreateSystemInstanceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(1).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'The required name of the tag. The string value can be from 1 to 128 Unicode characters in length.',
        }),
    ),
    value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            'The optional value of the tag. The string value can be from 1 to 256 Unicode characters in length.',
        }),
    ),
  })
  .meta({
    description:
      'Metadata assigned to an AWS IoT Things Graph resource consisting of a key-value pair.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(50)

export type TagList = z.infer<typeof TagListSchema>

export const S3BucketNameSchema = z.string()

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const EnabledSchema = z.boolean()

export type Enabled = z.infer<typeof EnabledSchema>

export const RoleArnSchema = z.string().min(20).max(2048)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const MetricsConfigurationSchema = z
  .object({
    cloudMetricEnabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({ description: 'A Boolean that specifies whether cloud metrics are collected.' }),
      )
      .exactOptional(),
    metricRuleRoleArn: z
      .intersection(
        RoleArnSchema,
        z.any().meta({ description: 'The ARN of the role that is used to collect cloud metrics.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that specifies whether cloud metrics are collected in a deployment and, if so, what role is used to collect metrics.',
  })

export type MetricsConfiguration = z.infer<typeof MetricsConfigurationSchema>

export const CreateSystemInstanceRequestSchema = z.object({
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Metadata, consisting of key-value pairs, that can be used to categorize your system instances.',
        }),
    )
    .exactOptional(),
  definition: DefinitionDocumentSchema,
  target: z.intersection(
    DeploymentTargetSchema,
    z
      .any()
      .meta({
        description:
          'The target type of the deployment. Valid values are <code>GREENGRASS</code> and <code>CLOUD</code>.',
      }),
  ),
  greengrassGroupName: z
    .intersection(
      GroupNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Greengrass group where the system instance will be deployed. This value is required if the value of the <code>target</code> parameter is <code>GREENGRASS</code>.',
        }),
    )
    .exactOptional(),
  s3BucketName: z
    .intersection(
      S3BucketNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the Amazon Simple Storage Service bucket that will be used to store and deploy the system instance's resource file. This value is required if the value of the <code>target</code> parameter is <code>GREENGRASS</code>.",
        }),
    )
    .exactOptional(),
  metricsConfiguration: MetricsConfigurationSchema.exactOptional(),
  flowActionsRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the IAM role that AWS IoT Things Graph will assume when it executes the flow. This role must have read and write access to AWS Lambda and AWS IoT and any other AWS services that the flow uses when it executes. This value is required if the value of the <code>target</code> parameter is <code>CLOUD</code>.',
        }),
    )
    .exactOptional(),
})

export type CreateSystemInstanceRequest = z.infer<typeof CreateSystemInstanceRequestSchema>

export const SystemTemplateSummarySchema = z
  .object({
    id: z
      .intersection(UrnSchema, z.any().meta({ description: 'The ID of the system.' }))
      .exactOptional(),
    arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the system.' }))
      .exactOptional(),
    revisionNumber: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The revision number of the system.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date when the system was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that contains information about a system.' })

export type SystemTemplateSummary = z.infer<typeof SystemTemplateSummarySchema>

export const CreateSystemTemplateResponseSchema = z.object({
  summary: z
    .intersection(
      SystemTemplateSummarySchema,
      z.any().meta({ description: 'The summary object that describes the created system.' }),
    )
    .exactOptional(),
})

export type CreateSystemTemplateResponse = z.infer<typeof CreateSystemTemplateResponseSchema>

export const CreateSystemTemplateRequestSchema = z.object({
  definition: z.intersection(
    DefinitionDocumentSchema,
    z.any().meta({ description: 'The <code>DefinitionDocument</code> used to create the system.' }),
  ),
  compatibleNamespaceVersion: z
    .intersection(
      VersionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The namespace version in which the system is to be created.</p> <p>If no value is specified, the latest version is used by default.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateSystemTemplateRequest = z.infer<typeof CreateSystemTemplateRequestSchema>

export const DeleteFlowTemplateResponseSchema = z.object({})

export type DeleteFlowTemplateResponse = z.infer<typeof DeleteFlowTemplateResponseSchema>

export const DeleteFlowTemplateRequestSchema = z.object({
  id: z.intersection(
    UrnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the workflow to be deleted.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
      }),
  ),
})

export type DeleteFlowTemplateRequest = z.infer<typeof DeleteFlowTemplateRequestSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const NamespaceNameSchema = z.string().max(128)

export type NamespaceName = z.infer<typeof NamespaceNameSchema>

export const DeleteNamespaceResponseSchema = z.object({
  namespaceArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the namespace to be deleted.' }),
    )
    .exactOptional(),
  namespaceName: z
    .intersection(
      NamespaceNameSchema,
      z.any().meta({ description: 'The name of the namespace to be deleted.' }),
    )
    .exactOptional(),
})

export type DeleteNamespaceResponse = z.infer<typeof DeleteNamespaceResponseSchema>

export const DeleteNamespaceRequestSchema = z.object({})

export type DeleteNamespaceRequest = z.infer<typeof DeleteNamespaceRequestSchema>

export const DeleteSystemInstanceResponseSchema = z.object({})

export type DeleteSystemInstanceResponse = z.infer<typeof DeleteSystemInstanceResponseSchema>

export const DeleteSystemInstanceRequestSchema = z.object({
  id: z
    .intersection(
      UrnSchema,
      z.any().meta({ description: 'The ID of the system instance to be deleted.' }),
    )
    .exactOptional(),
})

export type DeleteSystemInstanceRequest = z.infer<typeof DeleteSystemInstanceRequestSchema>

export const DeleteSystemTemplateResponseSchema = z.object({})

export type DeleteSystemTemplateResponse = z.infer<typeof DeleteSystemTemplateResponseSchema>

export const DeleteSystemTemplateRequestSchema = z.object({
  id: z.intersection(
    UrnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the system to be deleted.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
      }),
  ),
})

export type DeleteSystemTemplateRequest = z.infer<typeof DeleteSystemTemplateRequestSchema>

export const GreengrassDeploymentIdSchema = z.string()

export type GreengrassDeploymentId = z.infer<typeof GreengrassDeploymentIdSchema>

export const DeploySystemInstanceResponseSchema = z.object({
  summary: z.intersection(
    SystemInstanceSummarySchema,
    z
      .any()
      .meta({
        description:
          'An object that contains summary information about a system instance that was deployed. ',
      }),
  ),
  greengrassDeploymentId: z
    .intersection(
      GreengrassDeploymentIdSchema,
      z
        .any()
        .meta({
          description: 'The ID of the Greengrass deployment used to deploy the system instance.',
        }),
    )
    .exactOptional(),
})

export type DeploySystemInstanceResponse = z.infer<typeof DeploySystemInstanceResponseSchema>

export const DeploySystemInstanceRequestSchema = z.object({
  id: z
    .intersection(
      UrnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the system instance. This value is returned by the <code>CreateSystemInstance</code> action.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:deployment:DEPLOYMENTNAME</code> </p>',
        }),
    )
    .exactOptional(),
})

export type DeploySystemInstanceRequest = z.infer<typeof DeploySystemInstanceRequestSchema>

export const DeprecateFlowTemplateResponseSchema = z.object({})

export type DeprecateFlowTemplateResponse = z.infer<typeof DeprecateFlowTemplateResponseSchema>

export const DeprecateFlowTemplateRequestSchema = z.object({
  id: z.intersection(
    UrnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the workflow to be deleted.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
      }),
  ),
})

export type DeprecateFlowTemplateRequest = z.infer<typeof DeprecateFlowTemplateRequestSchema>

export const DeprecateSystemTemplateResponseSchema = z.object({})

export type DeprecateSystemTemplateResponse = z.infer<typeof DeprecateSystemTemplateResponseSchema>

export const DeprecateSystemTemplateRequestSchema = z.object({
  id: z.intersection(
    UrnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the system to delete.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
      }),
  ),
})

export type DeprecateSystemTemplateRequest = z.infer<typeof DeprecateSystemTemplateRequestSchema>

export const DescribeNamespaceResponseSchema = z.object({
  namespaceArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the namespace.' }))
    .exactOptional(),
  namespaceName: z
    .intersection(NamespaceNameSchema, z.any().meta({ description: 'The name of the namespace.' }))
    .exactOptional(),
  trackingNamespaceName: z
    .intersection(
      NamespaceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the public namespace that the latest namespace version is tracking.',
        }),
    )
    .exactOptional(),
  trackingNamespaceVersion: z
    .intersection(
      VersionSchema,
      z
        .any()
        .meta({
          description: 'The version of the public namespace that the latest version is tracking.',
        }),
    )
    .exactOptional(),
  namespaceVersion: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: "The version of the user's namespace to describe." }),
    )
    .exactOptional(),
})

export type DescribeNamespaceResponse = z.infer<typeof DescribeNamespaceResponseSchema>

export const DescribeNamespaceRequestSchema = z.object({
  namespaceName: z
    .intersection(
      NamespaceNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the user's namespace. Set this to <code>aws</code> to get the public namespace.",
        }),
    )
    .exactOptional(),
})

export type DescribeNamespaceRequest = z.infer<typeof DescribeNamespaceRequestSchema>

export const DissociateEntityFromThingResponseSchema = z.object({})

export type DissociateEntityFromThingResponse = z.infer<
  typeof DissociateEntityFromThingResponseSchema
>

export const EntityTypeSchema = z.enum([
  'DEVICE',
  'SERVICE',
  'DEVICE_MODEL',
  'CAPABILITY',
  'STATE',
  'ACTION',
  'EVENT',
  'PROPERTY',
  'MAPPING',
  'ENUM',
])

export type EntityType = z.infer<typeof EntityTypeSchema>

export const DissociateEntityFromThingRequestSchema = z.object({
  thingName: z.intersection(
    ThingNameSchema,
    z.any().meta({ description: 'The name of the thing to disassociate.' }),
  ),
  entityType: z.intersection(
    EntityTypeSchema,
    z.any().meta({ description: 'The entity type from which to disassociate the thing.' }),
  ),
})

export type DissociateEntityFromThingRequest = z.infer<
  typeof DissociateEntityFromThingRequestSchema
>

export const EntityDescriptionSchema = z
  .object({
    id: z.intersection(UrnSchema, z.any().meta({ description: 'The entity ID.' })).exactOptional(),
    arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The entity ARN.' }))
      .exactOptional(),
    type: z
      .intersection(EntityTypeSchema, z.any().meta({ description: 'The entity type.' }))
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the entity was created.' }),
      )
      .exactOptional(),
    definition: z
      .intersection(
        DefinitionDocumentSchema,
        z.any().meta({ description: 'The definition document of the entity.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the properties of an entity.' })

export type EntityDescription = z.infer<typeof EntityDescriptionSchema>

export const EntityDescriptionsSchema = z.array(EntityDescriptionSchema)

export type EntityDescriptions = z.infer<typeof EntityDescriptionsSchema>

export const GetEntitiesResponseSchema = z.object({
  descriptions: z
    .intersection(
      EntityDescriptionsSchema,
      z.any().meta({ description: 'An array of descriptions for the specified entities.' }),
    )
    .exactOptional(),
})

export type GetEntitiesResponse = z.infer<typeof GetEntitiesResponseSchema>

export const UrnsSchema = z.array(UrnSchema).min(0).max(25)

export type Urns = z.infer<typeof UrnsSchema>

export const GetEntitiesRequestSchema = z.object({
  ids: z.intersection(
    UrnsSchema,
    z
      .any()
      .meta({
        description:
          '<p>An array of entity IDs.</p> <p>The IDs should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:device:DEVICENAME</code> </p>',
      }),
  ),
  namespaceVersion: z
    .intersection(
      VersionSchema,
      z
        .any()
        .meta({
          description:
            "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
        }),
    )
    .exactOptional(),
})

export type GetEntitiesRequest = z.infer<typeof GetEntitiesRequestSchema>

export const FlowTemplateDescriptionSchema = z
  .object({
    summary: z
      .intersection(
        FlowTemplateSummarySchema,
        z
          .any()
          .meta({ description: 'An object that contains summary information about a workflow.' }),
      )
      .exactOptional(),
    definition: z
      .intersection(
        DefinitionDocumentSchema,
        z.any().meta({ description: "A workflow's definition document." }),
      )
      .exactOptional(),
    validatedNamespaceVersion: z
      .intersection(
        VersionSchema,
        z
          .any()
          .meta({
            description:
              "The version of the user's namespace against which the workflow was validated. Use this value in your system instance.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "An object that contains a workflow's definition and summary information." })

export type FlowTemplateDescription = z.infer<typeof FlowTemplateDescriptionSchema>

export const GetFlowTemplateResponseSchema = z.object({
  description: z
    .intersection(
      FlowTemplateDescriptionSchema,
      z.any().meta({ description: 'The object that describes the specified workflow.' }),
    )
    .exactOptional(),
})

export type GetFlowTemplateResponse = z.infer<typeof GetFlowTemplateResponseSchema>

export const GetFlowTemplateRequestSchema = z.object({
  id: z.intersection(
    UrnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the workflow.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
      }),
  ),
  revisionNumber: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The number of the workflow revision to retrieve.' }),
    )
    .exactOptional(),
})

export type GetFlowTemplateRequest = z.infer<typeof GetFlowTemplateRequestSchema>

export const FlowTemplateSummariesSchema = z.array(FlowTemplateSummarySchema)

export type FlowTemplateSummaries = z.infer<typeof FlowTemplateSummariesSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const GetFlowTemplateRevisionsResponseSchema = z.object({
  summaries: z
    .intersection(
      FlowTemplateSummariesSchema,
      z
        .any()
        .meta({
          description: 'An array of objects that provide summary data about each revision.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The string to specify as <code>nextToken</code> when you request the next page of results.',
        }),
    )
    .exactOptional(),
})

export type GetFlowTemplateRevisionsResponse = z.infer<
  typeof GetFlowTemplateRevisionsResponseSchema
>

export const MaxResultsSchema = z.int().min(1).max(250)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const GetFlowTemplateRevisionsRequestSchema = z.object({
  id: z.intersection(
    UrnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the workflow.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
      }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The string that specifies the next page of results. Use this when you're paginating results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in the response.' }),
    )
    .exactOptional(),
})

export type GetFlowTemplateRevisionsRequest = z.infer<typeof GetFlowTemplateRevisionsRequestSchema>

export const NamespaceDeletionStatusSchema = z.enum(['IN_PROGRESS', 'SUCCEEDED', 'FAILED'])

export type NamespaceDeletionStatus = z.infer<typeof NamespaceDeletionStatusSchema>

export const NamespaceDeletionStatusErrorCodesSchema = z.literal('VALIDATION_FAILED')

export type NamespaceDeletionStatusErrorCodes = z.infer<
  typeof NamespaceDeletionStatusErrorCodesSchema
>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const GetNamespaceDeletionStatusResponseSchema = z.object({
  namespaceArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the namespace that is being deleted.' }),
    )
    .exactOptional(),
  namespaceName: z
    .intersection(
      NamespaceNameSchema,
      z.any().meta({ description: 'The name of the namespace that is being deleted.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      NamespaceDeletionStatusSchema,
      z.any().meta({ description: 'The status of the deletion request.' }),
    )
    .exactOptional(),
  errorCode: z
    .intersection(
      NamespaceDeletionStatusErrorCodesSchema,
      z.any().meta({ description: 'An error code returned by the namespace deletion task.' }),
    )
    .exactOptional(),
  errorMessage: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'An error code returned by the namespace deletion task.' }),
    )
    .exactOptional(),
})

export type GetNamespaceDeletionStatusResponse = z.infer<
  typeof GetNamespaceDeletionStatusResponseSchema
>

export const GetNamespaceDeletionStatusRequestSchema = z.object({})

export type GetNamespaceDeletionStatusRequest = z.infer<
  typeof GetNamespaceDeletionStatusRequestSchema
>

export const DependencyRevisionSchema = z
  .object({
    id: z
      .intersection(UrnSchema, z.any().meta({ description: 'The ID of the workflow or system.' }))
      .exactOptional(),
    revisionNumber: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The revision number of the workflow or system.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains the ID and revision number of a workflow or system that is part of a deployment.',
  })

export type DependencyRevision = z.infer<typeof DependencyRevisionSchema>

export const DependencyRevisionsSchema = z.array(DependencyRevisionSchema)

export type DependencyRevisions = z.infer<typeof DependencyRevisionsSchema>

export const SystemInstanceDescriptionSchema = z
  .object({
    summary: z
      .intersection(
        SystemInstanceSummarySchema,
        z
          .any()
          .meta({
            description: 'An object that contains summary information about a system instance.',
          }),
      )
      .exactOptional(),
    definition: DefinitionDocumentSchema.exactOptional(),
    s3BucketName: z
      .intersection(
        S3BucketNameSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Simple Storage Service bucket where information about a system instance is stored.',
          }),
      )
      .exactOptional(),
    metricsConfiguration: MetricsConfigurationSchema.exactOptional(),
    validatedNamespaceVersion: z
      .intersection(
        VersionSchema,
        z
          .any()
          .meta({
            description:
              "The version of the user's namespace against which the system instance was validated.",
          }),
      )
      .exactOptional(),
    validatedDependencyRevisions: z
      .intersection(
        DependencyRevisionsSchema,
        z
          .any()
          .meta({
            description:
              'A list of objects that contain all of the IDs and revision numbers of workflows and systems that are used in a system instance.',
          }),
      )
      .exactOptional(),
    flowActionsRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The AWS Identity and Access Management (IAM) role that AWS IoT Things Graph assumes during flow execution in a cloud deployment. This role must have read and write permissionss to AWS Lambda and AWS IoT and to any other AWS services that the flow uses.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An object that contains a system instance definition and summary information.',
  })

export type SystemInstanceDescription = z.infer<typeof SystemInstanceDescriptionSchema>

export const GetSystemInstanceResponseSchema = z.object({
  description: z
    .intersection(
      SystemInstanceDescriptionSchema,
      z.any().meta({ description: 'An object that describes the system instance.' }),
    )
    .exactOptional(),
})

export type GetSystemInstanceResponse = z.infer<typeof GetSystemInstanceResponseSchema>

export const GetSystemInstanceRequestSchema = z.object({
  id: z.intersection(
    UrnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the system deployment instance. This value is returned by <code>CreateSystemInstance</code>.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:deployment:DEPLOYMENTNAME</code> </p>',
      }),
  ),
})

export type GetSystemInstanceRequest = z.infer<typeof GetSystemInstanceRequestSchema>

export const SystemTemplateDescriptionSchema = z
  .object({
    summary: z
      .intersection(
        SystemTemplateSummarySchema,
        z
          .any()
          .meta({ description: 'An object that contains summary information about a system.' }),
      )
      .exactOptional(),
    definition: z
      .intersection(
        DefinitionDocumentSchema,
        z.any().meta({ description: 'The definition document of a system.' }),
      )
      .exactOptional(),
    validatedNamespaceVersion: z
      .intersection(
        VersionSchema,
        z
          .any()
          .meta({
            description:
              'The namespace version against which the system was validated. Use this value in your system instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: "An object that contains a system's definition document and summary information.",
  })

export type SystemTemplateDescription = z.infer<typeof SystemTemplateDescriptionSchema>

export const GetSystemTemplateResponseSchema = z.object({
  description: z
    .intersection(
      SystemTemplateDescriptionSchema,
      z.any().meta({ description: 'An object that contains summary data about the system.' }),
    )
    .exactOptional(),
})

export type GetSystemTemplateResponse = z.infer<typeof GetSystemTemplateResponseSchema>

export const GetSystemTemplateRequestSchema = z.object({
  id: z.intersection(
    UrnSchema,
    z
      .any()
      .meta({
        description:
          "<p>The ID of the system to get. This ID must be in the user's namespace.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>",
      }),
  ),
  revisionNumber: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The number that specifies the revision of the system to get.' }),
    )
    .exactOptional(),
})

export type GetSystemTemplateRequest = z.infer<typeof GetSystemTemplateRequestSchema>

export const SystemTemplateSummariesSchema = z.array(SystemTemplateSummarySchema)

export type SystemTemplateSummaries = z.infer<typeof SystemTemplateSummariesSchema>

export const GetSystemTemplateRevisionsResponseSchema = z.object({
  summaries: z
    .intersection(
      SystemTemplateSummariesSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that contain summary data about the system template revisions.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The string to specify as <code>nextToken</code> when you request the next page of results. ',
        }),
    )
    .exactOptional(),
})

export type GetSystemTemplateRevisionsResponse = z.infer<
  typeof GetSystemTemplateRevisionsResponseSchema
>

export const GetSystemTemplateRevisionsRequestSchema = z.object({
  id: z.intersection(
    UrnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the system template.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
      }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The string that specifies the next page of results. Use this when you're paginating results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in the response.' }),
    )
    .exactOptional(),
})

export type GetSystemTemplateRevisionsRequest = z.infer<
  typeof GetSystemTemplateRevisionsRequestSchema
>

export const UploadIdSchema = z.string().min(1).max(40)

export type UploadId = z.infer<typeof UploadIdSchema>

export const UploadStatusSchema = z.enum(['IN_PROGRESS', 'SUCCEEDED', 'FAILED'])

export type UploadStatus = z.infer<typeof UploadStatusSchema>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const GetUploadStatusResponseSchema = z.object({
  uploadId: z.intersection(UploadIdSchema, z.any().meta({ description: 'The ID of the upload.' })),
  uploadStatus: z.intersection(
    UploadStatusSchema,
    z
      .any()
      .meta({
        description:
          'The status of the upload. The initial status is <code>IN_PROGRESS</code>. The response show all validation failures if the upload fails.',
      }),
  ),
  namespaceArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the upload.' }))
    .exactOptional(),
  namespaceName: z
    .intersection(
      NamespaceNameSchema,
      z.any().meta({ description: "The name of the upload's namespace." }),
    )
    .exactOptional(),
  namespaceVersion: z
    .intersection(
      VersionSchema,
      z
        .any()
        .meta({
          description:
            "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
        }),
    )
    .exactOptional(),
  failureReason: z
    .intersection(
      StringListSchema,
      z.any().meta({ description: 'The reason for an upload failure.' }),
    )
    .exactOptional(),
  createdDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date at which the upload was created.' }),
  ),
})

export type GetUploadStatusResponse = z.infer<typeof GetUploadStatusResponseSchema>

export const GetUploadStatusRequestSchema = z.object({
  uploadId: z.intersection(
    UploadIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the upload. This value is returned by the <code>UploadEntityDefinitions</code> action.',
      }),
  ),
})

export type GetUploadStatusRequest = z.infer<typeof GetUploadStatusRequestSchema>

export const FlowExecutionMessageIdSchema = z.string()

export type FlowExecutionMessageId = z.infer<typeof FlowExecutionMessageIdSchema>

export const FlowExecutionEventTypeSchema = z.enum([
  'EXECUTION_STARTED',
  'EXECUTION_FAILED',
  'EXECUTION_ABORTED',
  'EXECUTION_SUCCEEDED',
  'STEP_STARTED',
  'STEP_FAILED',
  'STEP_SUCCEEDED',
  'ACTIVITY_SCHEDULED',
  'ACTIVITY_STARTED',
  'ACTIVITY_FAILED',
  'ACTIVITY_SUCCEEDED',
  'START_FLOW_EXECUTION_TASK',
  'SCHEDULE_NEXT_READY_STEPS_TASK',
  'THING_ACTION_TASK',
  'THING_ACTION_TASK_FAILED',
  'THING_ACTION_TASK_SUCCEEDED',
  'ACKNOWLEDGE_TASK_MESSAGE',
])

export type FlowExecutionEventType = z.infer<typeof FlowExecutionEventTypeSchema>

export const FlowExecutionMessagePayloadSchema = z.string()

export type FlowExecutionMessagePayload = z.infer<typeof FlowExecutionMessagePayloadSchema>

export const FlowExecutionMessageSchema = z
  .object({
    messageId: z
      .intersection(
        FlowExecutionMessageIdSchema,
        z.any().meta({ description: 'The unique identifier of the message.' }),
      )
      .exactOptional(),
    eventType: z
      .intersection(
        FlowExecutionEventTypeSchema,
        z.any().meta({ description: 'The type of flow event .' }),
      )
      .exactOptional(),
    timestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time when the message was last updated.' }),
      )
      .exactOptional(),
    payload: z
      .intersection(
        FlowExecutionMessagePayloadSchema,
        z.any().meta({ description: 'A string containing information about the flow event.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that contains information about a flow event.' })

export type FlowExecutionMessage = z.infer<typeof FlowExecutionMessageSchema>

export const FlowExecutionMessagesSchema = z.array(FlowExecutionMessageSchema)

export type FlowExecutionMessages = z.infer<typeof FlowExecutionMessagesSchema>

export const ListFlowExecutionMessagesResponseSchema = z.object({
  messages: z
    .intersection(
      FlowExecutionMessagesSchema,
      z
        .any()
        .meta({
          description:
            'A list of objects that contain information about events in the specified flow execution.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The string to specify as <code>nextToken</code> when you request the next page of results. ',
        }),
    )
    .exactOptional(),
})

export type ListFlowExecutionMessagesResponse = z.infer<
  typeof ListFlowExecutionMessagesResponseSchema
>

export const FlowExecutionIdSchema = z.string()

export type FlowExecutionId = z.infer<typeof FlowExecutionIdSchema>

export const ListFlowExecutionMessagesRequestSchema = z.object({
  flowExecutionId: z.intersection(
    FlowExecutionIdSchema,
    z.any().meta({ description: 'The ID of the flow execution.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The string that specifies the next page of results. Use this when you're paginating results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in the response.' }),
    )
    .exactOptional(),
})

export type ListFlowExecutionMessagesRequest = z.infer<
  typeof ListFlowExecutionMessagesRequestSchema
>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description: 'List of tags returned by the <code>ListTagsForResource</code> operation.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token that specifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ResourceArnSchema = z.string().min(1).max(2048)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = z.object({
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of tags to return.' }),
    )
    .exactOptional(),
  resourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource whose tags are to be returned.',
      }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token that specifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const SearchEntitiesResponseSchema = z.object({
  descriptions: z
    .intersection(
      EntityDescriptionsSchema,
      z
        .any()
        .meta({
          description: 'An array of descriptions for each entity returned in the search result.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The string to specify as <code>nextToken</code> when you request the next page of results.',
        }),
    )
    .exactOptional(),
})

export type SearchEntitiesResponse = z.infer<typeof SearchEntitiesResponseSchema>

export const EntityTypesSchema = z.array(EntityTypeSchema)

export type EntityTypes = z.infer<typeof EntityTypesSchema>

export const EntityFilterNameSchema = z.enum([
  'NAME',
  'NAMESPACE',
  'SEMANTIC_TYPE_PATH',
  'REFERENCED_ENTITY_ID',
])

export type EntityFilterName = z.infer<typeof EntityFilterNameSchema>

export const EntityFilterValueSchema = z.string()

export type EntityFilterValue = z.infer<typeof EntityFilterValueSchema>

export const EntityFilterValuesSchema = z.array(EntityFilterValueSchema)

export type EntityFilterValues = z.infer<typeof EntityFilterValuesSchema>

export const EntityFilterSchema = z
  .object({
    name: z
      .intersection(
        EntityFilterNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the entity search filter field. <code>REFERENCED_ENTITY_ID</code> filters on entities that are used by the entity in the result set. For example, you can filter on the ID of a property that is used in a state.',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(
        EntityFilterValuesSchema,
        z
          .any()
          .meta({
            description:
              'An array of string values for the search filter field. Multiple values function as AND criteria in the search.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that filters an entity search. Multiple filters function as OR criteria in the search. For example a search that includes a <code>NAMESPACE</code> and a <code>REFERENCED_ENTITY_ID</code> filter searches for entities in the specified namespace that use the entity specified by the value of <code>REFERENCED_ENTITY_ID</code>.',
  })

export type EntityFilter = z.infer<typeof EntityFilterSchema>

export const EntityFiltersSchema = z.array(EntityFilterSchema)

export type EntityFilters = z.infer<typeof EntityFiltersSchema>

export const SearchEntitiesRequestSchema = z.object({
  entityTypes: z.intersection(
    EntityTypesSchema,
    z.any().meta({ description: 'The entity types for which to search.' }),
  ),
  filters: z
    .intersection(
      EntityFiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional filter to apply to the search. Valid filters are <code>NAME</code> <code>NAMESPACE</code>, <code>SEMANTIC_TYPE_PATH</code> and <code>REFERENCED_ENTITY_ID</code>. <code>REFERENCED_ENTITY_ID</code> filters on entities that are used by the entity in the result set. For example, you can filter on the ID of a property that is used in a state.</p> <p>Multiple filters function as OR criteria in the query. Multiple values passed inside the filter function as AND criteria.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The string that specifies the next page of results. Use this when you're paginating results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in the response.' }),
    )
    .exactOptional(),
  namespaceVersion: z
    .intersection(
      VersionSchema,
      z
        .any()
        .meta({
          description:
            "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
        }),
    )
    .exactOptional(),
})

export type SearchEntitiesRequest = z.infer<typeof SearchEntitiesRequestSchema>

export const FlowExecutionStatusSchema = z.enum(['RUNNING', 'ABORTED', 'SUCCEEDED', 'FAILED'])

export type FlowExecutionStatus = z.infer<typeof FlowExecutionStatusSchema>

export const FlowExecutionSummarySchema = z
  .object({
    flowExecutionId: z
      .intersection(
        FlowExecutionIdSchema,
        z.any().meta({ description: 'The ID of the flow execution.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        FlowExecutionStatusSchema,
        z.any().meta({ description: 'The current status of the flow execution.' }),
      )
      .exactOptional(),
    systemInstanceId: z
      .intersection(
        UrnSchema,
        z.any().meta({ description: 'The ID of the system instance that contains the flow.' }),
      )
      .exactOptional(),
    flowTemplateId: z
      .intersection(UrnSchema, z.any().meta({ description: 'The ID of the flow.' }))
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The date and time when the flow execution summary was created.' }),
      )
      .exactOptional(),
    updatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date and time when the flow execution summary was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that contains summary information about a flow execution.' })

export type FlowExecutionSummary = z.infer<typeof FlowExecutionSummarySchema>

export const FlowExecutionSummariesSchema = z.array(FlowExecutionSummarySchema)

export type FlowExecutionSummaries = z.infer<typeof FlowExecutionSummariesSchema>

export const SearchFlowExecutionsResponseSchema = z.object({
  summaries: z
    .intersection(
      FlowExecutionSummariesSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that contain summary information about each workflow execution in the result set.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The string to specify as <code>nextToken</code> when you request the next page of results.',
        }),
    )
    .exactOptional(),
})

export type SearchFlowExecutionsResponse = z.infer<typeof SearchFlowExecutionsResponseSchema>

export const SearchFlowExecutionsRequestSchema = z.object({
  systemInstanceId: z.intersection(
    UrnSchema,
    z.any().meta({ description: 'The ID of the system instance that contains the flow.' }),
  ),
  flowExecutionId: z
    .intersection(
      FlowExecutionIdSchema,
      z.any().meta({ description: 'The ID of a flow execution.' }),
    )
    .exactOptional(),
  startTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time of the earliest flow execution to return.' }),
    )
    .exactOptional(),
  endTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time of the latest flow execution to return.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The string that specifies the next page of results. Use this when you're paginating results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in the response.' }),
    )
    .exactOptional(),
})

export type SearchFlowExecutionsRequest = z.infer<typeof SearchFlowExecutionsRequestSchema>

export const SearchFlowTemplatesResponseSchema = z.object({
  summaries: z
    .intersection(
      FlowTemplateSummariesSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that contain summary information about each workflow in the result set.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The string to specify as <code>nextToken</code> when you request the next page of results.',
        }),
    )
    .exactOptional(),
})

export type SearchFlowTemplatesResponse = z.infer<typeof SearchFlowTemplatesResponseSchema>

export const FlowTemplateFilterNameSchema = z.literal('DEVICE_MODEL_ID')

export type FlowTemplateFilterName = z.infer<typeof FlowTemplateFilterNameSchema>

export const FlowTemplateFilterValueSchema = z
  .string()
  .regex(
    /^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}\/[0-9]+\/)*[\p{Alnum}_]+(\/[\p{Alnum}_]+)*):([\p{Alpha}]*):([\p{Alnum}_]+(\/[\p{Alnum}_]+)*)$/u,
  )

export type FlowTemplateFilterValue = z.infer<typeof FlowTemplateFilterValueSchema>

export const FlowTemplateFilterValuesSchema = z.array(FlowTemplateFilterValueSchema)

export type FlowTemplateFilterValues = z.infer<typeof FlowTemplateFilterValuesSchema>

export const FlowTemplateFilterSchema = z
  .object({
    name: z.intersection(
      FlowTemplateFilterNameSchema,
      z.any().meta({ description: 'The name of the search filter field.' }),
    ),
    value: z.intersection(
      FlowTemplateFilterValuesSchema,
      z
        .any()
        .meta({
          description:
            'An array of string values for the search filter field. Multiple values function as AND criteria in the search.',
        }),
    ),
  })
  .meta({ description: 'An object that filters a workflow search.' })

export type FlowTemplateFilter = z.infer<typeof FlowTemplateFilterSchema>

export const FlowTemplateFiltersSchema = z.array(FlowTemplateFilterSchema)

export type FlowTemplateFilters = z.infer<typeof FlowTemplateFiltersSchema>

export const SearchFlowTemplatesRequestSchema = z.object({
  filters: z
    .intersection(
      FlowTemplateFiltersSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that limit the result set. The only valid filter is <code>DEVICE_MODEL_ID</code>.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The string that specifies the next page of results. Use this when you're paginating results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in the response.' }),
    )
    .exactOptional(),
})

export type SearchFlowTemplatesRequest = z.infer<typeof SearchFlowTemplatesRequestSchema>

export const SystemInstanceSummariesSchema = z.array(SystemInstanceSummarySchema)

export type SystemInstanceSummaries = z.infer<typeof SystemInstanceSummariesSchema>

export const SearchSystemInstancesResponseSchema = z.object({
  summaries: z
    .intersection(
      SystemInstanceSummariesSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that contain summary data abour the system instances in the result set.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The string to specify as <code>nextToken</code> when you request the next page of results. ',
        }),
    )
    .exactOptional(),
})

export type SearchSystemInstancesResponse = z.infer<typeof SearchSystemInstancesResponseSchema>

export const SystemInstanceFilterNameSchema = z.enum([
  'SYSTEM_TEMPLATE_ID',
  'STATUS',
  'GREENGRASS_GROUP_NAME',
])

export type SystemInstanceFilterName = z.infer<typeof SystemInstanceFilterNameSchema>

export const SystemInstanceFilterValueSchema = z.string()

export type SystemInstanceFilterValue = z.infer<typeof SystemInstanceFilterValueSchema>

export const SystemInstanceFilterValuesSchema = z.array(SystemInstanceFilterValueSchema)

export type SystemInstanceFilterValues = z.infer<typeof SystemInstanceFilterValuesSchema>

export const SystemInstanceFilterSchema = z
  .object({
    name: z
      .intersection(
        SystemInstanceFilterNameSchema,
        z.any().meta({ description: 'The name of the search filter field.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        SystemInstanceFilterValuesSchema,
        z
          .any()
          .meta({
            description:
              'An array of string values for the search filter field. Multiple values function as AND criteria in the search. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that filters a system instance search. Multiple filters function as OR criteria in the search. For example a search that includes a GREENGRASS_GROUP_NAME and a STATUS filter searches for system instances in the specified Greengrass group that have the specified status.',
  })

export type SystemInstanceFilter = z.infer<typeof SystemInstanceFilterSchema>

export const SystemInstanceFiltersSchema = z.array(SystemInstanceFilterSchema)

export type SystemInstanceFilters = z.infer<typeof SystemInstanceFiltersSchema>

export const SearchSystemInstancesRequestSchema = z.object({
  filters: z
    .intersection(
      SystemInstanceFiltersSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional filter to apply to the search. Valid filters are <code>SYSTEM_TEMPLATE_ID</code>, <code>STATUS</code>, and <code>GREENGRASS_GROUP_NAME</code>.</p> <p>Multiple filters function as OR criteria in the query. Multiple values passed inside the filter function as AND criteria.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The string that specifies the next page of results. Use this when you're paginating results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in the response.' }),
    )
    .exactOptional(),
})

export type SearchSystemInstancesRequest = z.infer<typeof SearchSystemInstancesRequestSchema>

export const SearchSystemTemplatesResponseSchema = z.object({
  summaries: z
    .intersection(
      SystemTemplateSummariesSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that contain summary information about each system deployment in the result set.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The string to specify as <code>nextToken</code> when you request the next page of results.',
        }),
    )
    .exactOptional(),
})

export type SearchSystemTemplatesResponse = z.infer<typeof SearchSystemTemplatesResponseSchema>

export const SystemTemplateFilterNameSchema = z.literal('FLOW_TEMPLATE_ID')

export type SystemTemplateFilterName = z.infer<typeof SystemTemplateFilterNameSchema>

export const SystemTemplateFilterValueSchema = z
  .string()
  .regex(
    /^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}\/[0-9]+\/)*[\p{Alnum}_]+(\/[\p{Alnum}_]+)*):([\p{Alpha}]*):([\p{Alnum}_]+(\/[\p{Alnum}_]+)*)$/u,
  )

export type SystemTemplateFilterValue = z.infer<typeof SystemTemplateFilterValueSchema>

export const SystemTemplateFilterValuesSchema = z.array(SystemTemplateFilterValueSchema)

export type SystemTemplateFilterValues = z.infer<typeof SystemTemplateFilterValuesSchema>

export const SystemTemplateFilterSchema = z
  .object({
    name: z.intersection(
      SystemTemplateFilterNameSchema,
      z.any().meta({ description: 'The name of the system search filter field.' }),
    ),
    value: z.intersection(
      SystemTemplateFilterValuesSchema,
      z
        .any()
        .meta({
          description:
            'An array of string values for the search filter field. Multiple values function as AND criteria in the search.',
        }),
    ),
  })
  .meta({ description: 'An object that filters a system search.' })

export type SystemTemplateFilter = z.infer<typeof SystemTemplateFilterSchema>

export const SystemTemplateFiltersSchema = z.array(SystemTemplateFilterSchema)

export type SystemTemplateFilters = z.infer<typeof SystemTemplateFiltersSchema>

export const SearchSystemTemplatesRequestSchema = z.object({
  filters: z
    .intersection(
      SystemTemplateFiltersSchema,
      z
        .any()
        .meta({
          description:
            'An array of filters that limit the result set. The only valid filter is <code>FLOW_TEMPLATE_ID</code>.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The string that specifies the next page of results. Use this when you're paginating results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in the response.' }),
    )
    .exactOptional(),
})

export type SearchSystemTemplatesRequest = z.infer<typeof SearchSystemTemplatesRequestSchema>

export const ThingArnSchema = z.string()

export type ThingArn = z.infer<typeof ThingArnSchema>

export const ThingSchema = z
  .object({
    thingArn: z
      .intersection(ThingArnSchema, z.any().meta({ description: 'The ARN of the thing.' }))
      .exactOptional(),
    thingName: z
      .intersection(ThingNameSchema, z.any().meta({ description: 'The name of the thing.' }))
      .exactOptional(),
  })
  .meta({ description: 'An AWS IoT thing.' })

export type Thing = z.infer<typeof ThingSchema>

export const ThingsSchema = z.array(ThingSchema)

export type Things = z.infer<typeof ThingsSchema>

export const SearchThingsResponseSchema = z.object({
  things: z
    .intersection(
      ThingsSchema,
      z.any().meta({ description: 'An array of things in the result set.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The string to specify as <code>nextToken</code> when you request the next page of results.',
        }),
    )
    .exactOptional(),
})

export type SearchThingsResponse = z.infer<typeof SearchThingsResponseSchema>

export const SearchThingsRequestSchema = z.object({
  entityId: z.intersection(
    UrnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the entity to which the things are associated.</p> <p>The IDs should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:device:DEVICENAME</code> </p>',
      }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The string that specifies the next page of results. Use this when you're paginating results.",
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in the response.' }),
    )
    .exactOptional(),
  namespaceVersion: z
    .intersection(
      VersionSchema,
      z
        .any()
        .meta({
          description:
            "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
        }),
    )
    .exactOptional(),
})

export type SearchThingsRequest = z.infer<typeof SearchThingsRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the resource whose tags are returned.',
      }),
  ),
  tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'A list of tags to add to the resource.&gt;' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UndeploySystemInstanceResponseSchema = z.object({
  summary: z
    .intersection(
      SystemInstanceSummarySchema,
      z
        .any()
        .meta({
          description:
            'An object that contains summary information about the system instance that was removed from its target.',
        }),
    )
    .exactOptional(),
})

export type UndeploySystemInstanceResponse = z.infer<typeof UndeploySystemInstanceResponseSchema>

export const UndeploySystemInstanceRequestSchema = z.object({
  id: z
    .intersection(
      UrnSchema,
      z.any().meta({ description: 'The ID of the system instance to remove from its target.' }),
    )
    .exactOptional(),
})

export type UndeploySystemInstanceRequest = z.infer<typeof UndeploySystemInstanceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the resource whose tags are to be removed.',
      }),
  ),
  tagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({
        description:
          '<p>A list of tag key names to remove from the resource. You don\'t specify the value. Both the key and its associated value are removed. </p> <p>This parameter to the API requires a JSON text string argument. For information on how to format a JSON parameter for the various command line tool environments, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters.html#cli-using-param-json">Using JSON for Parameters</a> in the <i>AWS CLI User Guide</i>. </p>',
      }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateFlowTemplateResponseSchema = z.object({
  summary: z
    .intersection(
      FlowTemplateSummarySchema,
      z
        .any()
        .meta({
          description: 'An object containing summary information about the updated workflow.',
        }),
    )
    .exactOptional(),
})

export type UpdateFlowTemplateResponse = z.infer<typeof UpdateFlowTemplateResponseSchema>

export const UpdateFlowTemplateRequestSchema = z.object({
  id: z.intersection(
    UrnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the workflow to be updated.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
      }),
  ),
  definition: z.intersection(
    DefinitionDocumentSchema,
    z
      .any()
      .meta({
        description:
          'The <code>DefinitionDocument</code> that contains the updated workflow definition.',
      }),
  ),
  compatibleNamespaceVersion: z
    .intersection(
      VersionSchema,
      z
        .any()
        .meta({
          description:
            "<p>The version of the user's namespace.</p> <p>If no value is specified, the latest version is used by default. Use the <code>GetFlowTemplateRevisions</code> if you want to find earlier revisions of the flow to update.</p>",
        }),
    )
    .exactOptional(),
})

export type UpdateFlowTemplateRequest = z.infer<typeof UpdateFlowTemplateRequestSchema>

export const UpdateSystemTemplateResponseSchema = z.object({
  summary: z
    .intersection(
      SystemTemplateSummarySchema,
      z
        .any()
        .meta({
          description: 'An object containing summary information about the updated system.',
        }),
    )
    .exactOptional(),
})

export type UpdateSystemTemplateResponse = z.infer<typeof UpdateSystemTemplateResponseSchema>

export const UpdateSystemTemplateRequestSchema = z.object({
  id: z.intersection(
    UrnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the system to be updated.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
      }),
  ),
  definition: z.intersection(
    DefinitionDocumentSchema,
    z
      .any()
      .meta({
        description:
          'The <code>DefinitionDocument</code> that contains the updated system definition.',
      }),
  ),
  compatibleNamespaceVersion: z
    .intersection(
      VersionSchema,
      z
        .any()
        .meta({
          description:
            "<p>The version of the user's namespace. Defaults to the latest version of the user's namespace.</p> <p>If no value is specified, the latest version is used by default.</p>",
        }),
    )
    .exactOptional(),
})

export type UpdateSystemTemplateRequest = z.infer<typeof UpdateSystemTemplateRequestSchema>

export const UploadEntityDefinitionsResponseSchema = z.object({
  uploadId: z.intersection(
    UploadIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID that specifies the upload action. You can use this to track the status of the upload.',
      }),
  ),
})

export type UploadEntityDefinitionsResponse = z.infer<typeof UploadEntityDefinitionsResponseSchema>

export const SyncWithPublicNamespaceSchema = z.boolean()

export type SyncWithPublicNamespace = z.infer<typeof SyncWithPublicNamespaceSchema>

export const DeprecateExistingEntitiesSchema = z.boolean()

export type DeprecateExistingEntities = z.infer<typeof DeprecateExistingEntitiesSchema>

export const UploadEntityDefinitionsRequestSchema = z.object({
  document: z
    .intersection(
      DefinitionDocumentSchema,
      z
        .any()
        .meta({
          description: 'The <code>DefinitionDocument</code> that defines the updated entities.',
        }),
    )
    .exactOptional(),
  syncWithPublicNamespace: z
    .intersection(
      SyncWithPublicNamespaceSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean that specifies whether to synchronize with the latest version of the public namespace. If set to <code>true</code>, the upload will create a new namespace version.',
        }),
    )
    .exactOptional(),
  deprecateExistingEntities: z
    .intersection(
      DeprecateExistingEntitiesSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean that specifies whether to deprecate all entities in the latest version before uploading the new <code>DefinitionDocument</code>. If set to <code>true</code>, the upload will create a new namespace version.',
        }),
    )
    .exactOptional(),
})

export type UploadEntityDefinitionsRequest = z.infer<typeof UploadEntityDefinitionsRequestSchema>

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

export const postXAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.AssociateEntityToThing'),
    }),
    json: AssociateEntityToThingRequestSchema,
    response: AssociateEntityToThingResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IotThingsGraphFrontEndService.CreateFlowTemplate'),
  }),
  json: CreateFlowTemplateRequestSchema,
  response: CreateFlowTemplateResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstanceHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.CreateSystemInstance'),
    }),
    json: CreateSystemInstanceRequestSchema,
    response: CreateSystemInstanceResponseSchema,
  },
)

export const postXAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplateHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.CreateSystemTemplate'),
    }),
    json: CreateSystemTemplateRequestSchema,
    response: CreateSystemTemplateResponseSchema,
  },
)

export const postXAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IotThingsGraphFrontEndService.DeleteFlowTemplate'),
  }),
  json: DeleteFlowTemplateRequestSchema,
  response: DeleteFlowTemplateResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IotThingsGraphFrontEndService.DeleteNamespace'),
  }),
  json: DeleteNamespaceRequestSchema,
  response: DeleteNamespaceResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstanceHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.DeleteSystemInstance'),
    }),
    json: DeleteSystemInstanceRequestSchema,
    response: DeleteSystemInstanceResponseSchema,
  },
)

export const postXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplateHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.DeleteSystemTemplate'),
    }),
    json: DeleteSystemTemplateRequestSchema,
    response: DeleteSystemTemplateResponseSchema,
  },
)

export const postXAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstanceHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.DeploySystemInstance'),
    }),
    json: DeploySystemInstanceRequestSchema,
    response: DeploySystemInstanceResponseSchema,
  },
)

export const postXAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplateHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.DeprecateFlowTemplate'),
    }),
    json: DeprecateFlowTemplateRequestSchema,
    response: DeprecateFlowTemplateResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplateHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.DeprecateSystemTemplate'),
    }),
    json: DeprecateSystemTemplateRequestSchema,
    response: DeprecateSystemTemplateResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceDescribeNamespaceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IotThingsGraphFrontEndService.DescribeNamespace'),
  }),
  json: DescribeNamespaceRequestSchema,
  response: DescribeNamespaceResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThingHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.DissociateEntityFromThing'),
    }),
    json: DissociateEntityFromThingRequestSchema,
    response: DissociateEntityFromThingResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceGetEntitiesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IotThingsGraphFrontEndService.GetEntities'),
  }),
  json: GetEntitiesRequestSchema,
  response: GetEntitiesResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IotThingsGraphFrontEndService.GetFlowTemplate'),
  }),
  json: GetFlowTemplateRequestSchema,
  response: GetFlowTemplateResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisionsHandler =
  defineHandler({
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
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.GetFlowTemplateRevisions'),
    }),
    json: GetFlowTemplateRevisionsRequestSchema,
    response: GetFlowTemplateRevisionsResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.GetNamespaceDeletionStatus'),
    }),
    json: GetNamespaceDeletionStatusRequestSchema,
    response: GetNamespaceDeletionStatusResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IotThingsGraphFrontEndService.GetSystemInstance'),
  }),
  json: GetSystemInstanceRequestSchema,
  response: GetSystemInstanceResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IotThingsGraphFrontEndService.GetSystemTemplate'),
  }),
  json: GetSystemTemplateRequestSchema,
  response: GetSystemTemplateResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisionsHandler =
  defineHandler({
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
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.GetSystemTemplateRevisions'),
    }),
    json: GetSystemTemplateRevisionsRequestSchema,
    response: GetSystemTemplateRevisionsResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IotThingsGraphFrontEndService.GetUploadStatus'),
  }),
  json: GetUploadStatusRequestSchema,
  response: GetUploadStatusResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessagesHandler =
  defineHandler({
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
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.ListFlowExecutionMessages'),
    }),
    json: ListFlowExecutionMessagesRequestSchema,
    response: ListFlowExecutionMessagesResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceListTagsForResourceHandler = defineHandler({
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
    'x-amz-target': z.literal('IotThingsGraphFrontEndService.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceSearchEntitiesHandler = defineHandler({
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
    'x-amz-target': z.literal('IotThingsGraphFrontEndService.SearchEntities'),
  }),
  json: SearchEntitiesRequestSchema,
  response: SearchEntitiesResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutionsHandler = defineHandler(
  {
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
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.SearchFlowExecutions'),
    }),
    json: SearchFlowExecutionsRequestSchema,
    response: SearchFlowExecutionsResponseSchema,
  },
)

export const postXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplatesHandler = defineHandler({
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
    'x-amz-target': z.literal('IotThingsGraphFrontEndService.SearchFlowTemplates'),
  }),
  json: SearchFlowTemplatesRequestSchema,
  response: SearchFlowTemplatesResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesHandler =
  defineHandler({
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
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.SearchSystemInstances'),
    }),
    json: SearchSystemInstancesRequestSchema,
    response: SearchSystemInstancesResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesHandler =
  defineHandler({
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
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.SearchSystemTemplates'),
    }),
    json: SearchSystemTemplatesRequestSchema,
    response: SearchSystemTemplatesResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceSearchThingsHandler = defineHandler({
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
    'x-amz-target': z.literal('IotThingsGraphFrontEndService.SearchThings'),
  }),
  json: SearchThingsRequestSchema,
  response: SearchThingsResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IotThingsGraphFrontEndService.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.UndeploySystemInstance'),
    }),
    json: UndeploySystemInstanceRequestSchema,
    response: UndeploySystemInstanceResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IotThingsGraphFrontEndService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('IotThingsGraphFrontEndService.UpdateFlowTemplate'),
  }),
  json: UpdateFlowTemplateRequestSchema,
  response: UpdateFlowTemplateResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplateHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.UpdateSystemTemplate'),
    }),
    json: UpdateSystemTemplateRequestSchema,
    response: UpdateSystemTemplateResponseSchema,
  },
)

export const postXAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitionsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('IotThingsGraphFrontEndService.UploadEntityDefinitions'),
    }),
    json: UploadEntityDefinitionsRequestSchema,
    response: UploadEntityDefinitionsResponseSchema,
  })
