import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AssociateEntityToThingResponseSchema = v.partial(v.object({}))

export type AssociateEntityToThingResponse = v.InferOutput<
  typeof AssociateEntityToThingResponseSchema
>

export const ThingNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ThingName = v.InferOutput<typeof ThingNameSchema>

export const UrnSchema = v.pipe(
  v.string(),
  v.regex(
    /^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}\/[0-9]+\/)*[\p{Alnum}_]+(\/[\p{Alnum}_]+)*):([\p{Alpha}]*):([\p{Alnum}_]+(\/[\p{Alnum}_]+)*)$/u,
  ),
  v.maxCodePoints(160),
)

export type Urn = v.InferOutput<typeof UrnSchema>

export const VersionSchema = v.pipe(v.number(), v.integer())

export type Version = v.InferOutput<typeof VersionSchema>

export const AssociateEntityToThingRequestSchema = v.object({
  thingName: v.intersect([
    ThingNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the thing to which the entity is to be associated.'),
    ),
  ]),
  entityId: v.intersect([
    UrnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the device to be associated with the thing.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:device:DEVICENAME</code> </p>',
      ),
    ),
  ]),
  namespaceVersion: v.optional(
    v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description(
          "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
        ),
      ),
    ]),
  ),
})

export type AssociateEntityToThingRequest = v.InferOutput<
  typeof AssociateEntityToThingRequestSchema
>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InternalFailureExceptionSchema = v.any()

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ArnSchema = v.string()

export type Arn = v.InferOutput<typeof ArnSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const FlowTemplateSummarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([UrnSchema, v.pipe(v.any(), v.description('The ID of the workflow.'))]),
      arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the workflow.'))]),
      revisionNumber: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The revision number of the workflow.')),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date when the workflow was created.')),
      ]),
    }),
  ),
  v.description('An object that contains summary information about a workflow.'),
)

export type FlowTemplateSummary = v.InferOutput<typeof FlowTemplateSummarySchema>

export const CreateFlowTemplateResponseSchema = v.partial(
  v.object({
    summary: v.intersect([
      FlowTemplateSummarySchema,
      v.pipe(v.any(), v.description('The summary object that describes the created workflow.')),
    ]),
  }),
)

export type CreateFlowTemplateResponse = v.InferOutput<typeof CreateFlowTemplateResponseSchema>

export const DefinitionLanguageSchema = v.literal('GRAPHQL')

export type DefinitionLanguage = v.InferOutput<typeof DefinitionLanguageSchema>

export const DefinitionTextSchema = v.pipe(v.string(), v.maxCodePoints(1048576))

export type DefinitionText = v.InferOutput<typeof DefinitionTextSchema>

export const DefinitionDocumentSchema = v.pipe(
  v.object({
    language: v.intersect([
      DefinitionLanguageSchema,
      v.pipe(
        v.any(),
        v.description(
          'The language used to define the entity. <code>GRAPHQL</code> is the only valid value.',
        ),
      ),
    ]),
    text: v.intersect([
      DefinitionTextSchema,
      v.pipe(v.any(), v.description('The GraphQL text that defines the entity.')),
    ]),
  }),
  v.description('A document that defines an entity. '),
)

export type DefinitionDocument = v.InferOutput<typeof DefinitionDocumentSchema>

export const CreateFlowTemplateRequestSchema = v.object({
  definition: v.intersect([
    DefinitionDocumentSchema,
    v.pipe(v.any(), v.description('The workflow <code>DefinitionDocument</code>.')),
  ]),
  compatibleNamespaceVersion: v.optional(
    v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The namespace version in which the workflow is to be created.</p> <p>If no value is specified, the latest version is used by default.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateFlowTemplateRequest = v.InferOutput<typeof CreateFlowTemplateRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = v.any()

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const SystemInstanceDeploymentStatusSchema = v.picklist([
  'NOT_DEPLOYED',
  'BOOTSTRAP',
  'DEPLOY_IN_PROGRESS',
  'DEPLOYED_IN_TARGET',
  'UNDEPLOY_IN_PROGRESS',
  'FAILED',
  'PENDING_DELETE',
  'DELETED_IN_TARGET',
])

export type SystemInstanceDeploymentStatus = v.InferOutput<
  typeof SystemInstanceDeploymentStatusSchema
>

export const DeploymentTargetSchema = v.picklist(['GREENGRASS', 'CLOUD'])

export type DeploymentTarget = v.InferOutput<typeof DeploymentTargetSchema>

export const GroupNameSchema = v.string()

export type GroupName = v.InferOutput<typeof GroupNameSchema>

export const GreengrassGroupIdSchema = v.string()

export type GreengrassGroupId = v.InferOutput<typeof GreengrassGroupIdSchema>

export const GreengrassGroupVersionIdSchema = v.string()

export type GreengrassGroupVersionId = v.InferOutput<typeof GreengrassGroupVersionIdSchema>

export const SystemInstanceSummarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        UrnSchema,
        v.pipe(v.any(), v.description('The ID of the system instance.')),
      ]),
      arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the system instance.')),
      ]),
      status: v.intersect([
        SystemInstanceDeploymentStatusSchema,
        v.pipe(v.any(), v.description('The status of the system instance.')),
      ]),
      target: v.intersect([
        DeploymentTargetSchema,
        v.pipe(v.any(), v.description('The target of the system instance.')),
      ]),
      greengrassGroupName: v.intersect([
        GroupNameSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Greengrass group where the system instance is deployed.'),
        ),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date when the system instance was created.')),
      ]),
      updatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(' The date and time when the system instance was last updated.'),
        ),
      ]),
      greengrassGroupId: v.intersect([
        GreengrassGroupIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Greengrass group where the system instance is deployed.'),
        ),
      ]),
      greengrassGroupVersionId: v.intersect([
        GreengrassGroupVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the Greengrass group where the system instance is deployed.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that contains summary information about a system instance.'),
)

export type SystemInstanceSummary = v.InferOutput<typeof SystemInstanceSummarySchema>

export const CreateSystemInstanceResponseSchema = v.partial(
  v.object({
    summary: v.intersect([
      SystemInstanceSummarySchema,
      v.pipe(v.any(), v.description('The summary object that describes the new system instance.')),
    ]),
  }),
)

export type CreateSystemInstanceResponse = v.InferOutput<typeof CreateSystemInstanceResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The required name of the tag. The string value can be from 1 to 128 Unicode characters in length.',
        ),
      ),
    ]),
    value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The optional value of the tag. The string value can be from 1 to 256 Unicode characters in length.',
        ),
      ),
    ]),
  }),
  v.description(
    'Metadata assigned to an AWS IoT Things Graph resource consisting of a key-value pair.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(50))

export type TagList = v.InferOutput<typeof TagListSchema>

export const S3BucketNameSchema = v.string()

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const EnabledSchema = v.boolean()

export type Enabled = v.InferOutput<typeof EnabledSchema>

export const RoleArnSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const MetricsConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      cloudMetricEnabled: v.intersect([
        EnabledSchema,
        v.pipe(
          v.any(),
          v.description('A Boolean that specifies whether cloud metrics are collected.'),
        ),
      ]),
      metricRuleRoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the role that is used to collect cloud metrics.'),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that specifies whether cloud metrics are collected in a deployment and, if so, what role is used to collect metrics.',
  ),
)

export type MetricsConfiguration = v.InferOutput<typeof MetricsConfigurationSchema>

export const CreateSystemInstanceRequestSchema = v.object({
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Metadata, consisting of key-value pairs, that can be used to categorize your system instances.',
        ),
      ),
    ]),
  ),
  definition: DefinitionDocumentSchema,
  target: v.intersect([
    DeploymentTargetSchema,
    v.pipe(
      v.any(),
      v.description(
        'The target type of the deployment. Valid values are <code>GREENGRASS</code> and <code>CLOUD</code>.',
      ),
    ),
  ]),
  greengrassGroupName: v.optional(
    v.intersect([
      GroupNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Greengrass group where the system instance will be deployed. This value is required if the value of the <code>target</code> parameter is <code>GREENGRASS</code>.',
        ),
      ),
    ]),
  ),
  s3BucketName: v.optional(
    v.intersect([
      S3BucketNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name of the Amazon Simple Storage Service bucket that will be used to store and deploy the system instance's resource file. This value is required if the value of the <code>target</code> parameter is <code>GREENGRASS</code>.",
        ),
      ),
    ]),
  ),
  metricsConfiguration: v.optional(MetricsConfigurationSchema),
  flowActionsRoleArn: v.optional(
    v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM role that AWS IoT Things Graph will assume when it executes the flow. This role must have read and write access to AWS Lambda and AWS IoT and any other AWS services that the flow uses when it executes. This value is required if the value of the <code>target</code> parameter is <code>CLOUD</code>.',
        ),
      ),
    ]),
  ),
})

export type CreateSystemInstanceRequest = v.InferOutput<typeof CreateSystemInstanceRequestSchema>

export const SystemTemplateSummarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([UrnSchema, v.pipe(v.any(), v.description('The ID of the system.'))]),
      arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the system.'))]),
      revisionNumber: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The revision number of the system.')),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date when the system was created.')),
      ]),
    }),
  ),
  v.description('An object that contains information about a system.'),
)

export type SystemTemplateSummary = v.InferOutput<typeof SystemTemplateSummarySchema>

export const CreateSystemTemplateResponseSchema = v.partial(
  v.object({
    summary: v.intersect([
      SystemTemplateSummarySchema,
      v.pipe(v.any(), v.description('The summary object that describes the created system.')),
    ]),
  }),
)

export type CreateSystemTemplateResponse = v.InferOutput<typeof CreateSystemTemplateResponseSchema>

export const CreateSystemTemplateRequestSchema = v.object({
  definition: v.intersect([
    DefinitionDocumentSchema,
    v.pipe(
      v.any(),
      v.description('The <code>DefinitionDocument</code> used to create the system.'),
    ),
  ]),
  compatibleNamespaceVersion: v.optional(
    v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The namespace version in which the system is to be created.</p> <p>If no value is specified, the latest version is used by default.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateSystemTemplateRequest = v.InferOutput<typeof CreateSystemTemplateRequestSchema>

export const DeleteFlowTemplateResponseSchema = v.partial(v.object({}))

export type DeleteFlowTemplateResponse = v.InferOutput<typeof DeleteFlowTemplateResponseSchema>

export const DeleteFlowTemplateRequestSchema = v.object({
  id: v.intersect([
    UrnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the workflow to be deleted.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
      ),
    ),
  ]),
})

export type DeleteFlowTemplateRequest = v.InferOutput<typeof DeleteFlowTemplateRequestSchema>

export const ResourceInUseExceptionSchema = v.any()

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const NamespaceNameSchema = v.pipe(v.string(), v.maxCodePoints(128))

export type NamespaceName = v.InferOutput<typeof NamespaceNameSchema>

export const DeleteNamespaceResponseSchema = v.partial(
  v.object({
    namespaceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the namespace to be deleted.')),
    ]),
    namespaceName: v.intersect([
      NamespaceNameSchema,
      v.pipe(v.any(), v.description('The name of the namespace to be deleted.')),
    ]),
  }),
)

export type DeleteNamespaceResponse = v.InferOutput<typeof DeleteNamespaceResponseSchema>

export const DeleteNamespaceRequestSchema = v.partial(v.object({}))

export type DeleteNamespaceRequest = v.InferOutput<typeof DeleteNamespaceRequestSchema>

export const DeleteSystemInstanceResponseSchema = v.partial(v.object({}))

export type DeleteSystemInstanceResponse = v.InferOutput<typeof DeleteSystemInstanceResponseSchema>

export const DeleteSystemInstanceRequestSchema = v.partial(
  v.object({
    id: v.intersect([
      UrnSchema,
      v.pipe(v.any(), v.description('The ID of the system instance to be deleted.')),
    ]),
  }),
)

export type DeleteSystemInstanceRequest = v.InferOutput<typeof DeleteSystemInstanceRequestSchema>

export const DeleteSystemTemplateResponseSchema = v.partial(v.object({}))

export type DeleteSystemTemplateResponse = v.InferOutput<typeof DeleteSystemTemplateResponseSchema>

export const DeleteSystemTemplateRequestSchema = v.object({
  id: v.intersect([
    UrnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the system to be deleted.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
      ),
    ),
  ]),
})

export type DeleteSystemTemplateRequest = v.InferOutput<typeof DeleteSystemTemplateRequestSchema>

export const GreengrassDeploymentIdSchema = v.string()

export type GreengrassDeploymentId = v.InferOutput<typeof GreengrassDeploymentIdSchema>

export const DeploySystemInstanceResponseSchema = v.object({
  summary: v.intersect([
    SystemInstanceSummarySchema,
    v.pipe(
      v.any(),
      v.description(
        'An object that contains summary information about a system instance that was deployed. ',
      ),
    ),
  ]),
  greengrassDeploymentId: v.optional(
    v.intersect([
      GreengrassDeploymentIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the Greengrass deployment used to deploy the system instance.'),
      ),
    ]),
  ),
})

export type DeploySystemInstanceResponse = v.InferOutput<typeof DeploySystemInstanceResponseSchema>

export const DeploySystemInstanceRequestSchema = v.partial(
  v.object({
    id: v.intersect([
      UrnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the system instance. This value is returned by the <code>CreateSystemInstance</code> action.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:deployment:DEPLOYMENTNAME</code> </p>',
        ),
      ),
    ]),
  }),
)

export type DeploySystemInstanceRequest = v.InferOutput<typeof DeploySystemInstanceRequestSchema>

export const DeprecateFlowTemplateResponseSchema = v.partial(v.object({}))

export type DeprecateFlowTemplateResponse = v.InferOutput<
  typeof DeprecateFlowTemplateResponseSchema
>

export const DeprecateFlowTemplateRequestSchema = v.object({
  id: v.intersect([
    UrnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the workflow to be deleted.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
      ),
    ),
  ]),
})

export type DeprecateFlowTemplateRequest = v.InferOutput<typeof DeprecateFlowTemplateRequestSchema>

export const DeprecateSystemTemplateResponseSchema = v.partial(v.object({}))

export type DeprecateSystemTemplateResponse = v.InferOutput<
  typeof DeprecateSystemTemplateResponseSchema
>

export const DeprecateSystemTemplateRequestSchema = v.object({
  id: v.intersect([
    UrnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the system to delete.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
      ),
    ),
  ]),
})

export type DeprecateSystemTemplateRequest = v.InferOutput<
  typeof DeprecateSystemTemplateRequestSchema
>

export const DescribeNamespaceResponseSchema = v.partial(
  v.object({
    namespaceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the namespace.')),
    ]),
    namespaceName: v.intersect([
      NamespaceNameSchema,
      v.pipe(v.any(), v.description('The name of the namespace.')),
    ]),
    trackingNamespaceName: v.intersect([
      NamespaceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the public namespace that the latest namespace version is tracking.',
        ),
      ),
    ]),
    trackingNamespaceVersion: v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description('The version of the public namespace that the latest version is tracking.'),
      ),
    ]),
    namespaceVersion: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description("The version of the user's namespace to describe.")),
    ]),
  }),
)

export type DescribeNamespaceResponse = v.InferOutput<typeof DescribeNamespaceResponseSchema>

export const DescribeNamespaceRequestSchema = v.partial(
  v.object({
    namespaceName: v.intersect([
      NamespaceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name of the user's namespace. Set this to <code>aws</code> to get the public namespace.",
        ),
      ),
    ]),
  }),
)

export type DescribeNamespaceRequest = v.InferOutput<typeof DescribeNamespaceRequestSchema>

export const DissociateEntityFromThingResponseSchema = v.partial(v.object({}))

export type DissociateEntityFromThingResponse = v.InferOutput<
  typeof DissociateEntityFromThingResponseSchema
>

export const EntityTypeSchema = v.picklist([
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

export type EntityType = v.InferOutput<typeof EntityTypeSchema>

export const DissociateEntityFromThingRequestSchema = v.object({
  thingName: v.intersect([
    ThingNameSchema,
    v.pipe(v.any(), v.description('The name of the thing to disassociate.')),
  ]),
  entityType: v.intersect([
    EntityTypeSchema,
    v.pipe(v.any(), v.description('The entity type from which to disassociate the thing.')),
  ]),
})

export type DissociateEntityFromThingRequest = v.InferOutput<
  typeof DissociateEntityFromThingRequestSchema
>

export const EntityDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([UrnSchema, v.pipe(v.any(), v.description('The entity ID.'))]),
      arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The entity ARN.'))]),
      type: v.intersect([EntityTypeSchema, v.pipe(v.any(), v.description('The entity type.'))]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the entity was created.')),
      ]),
      definition: v.intersect([
        DefinitionDocumentSchema,
        v.pipe(v.any(), v.description('The definition document of the entity.')),
      ]),
    }),
  ),
  v.description('Describes the properties of an entity.'),
)

export type EntityDescription = v.InferOutput<typeof EntityDescriptionSchema>

export const EntityDescriptionsSchema = v.array(EntityDescriptionSchema)

export type EntityDescriptions = v.InferOutput<typeof EntityDescriptionsSchema>

export const GetEntitiesResponseSchema = v.partial(
  v.object({
    descriptions: v.intersect([
      EntityDescriptionsSchema,
      v.pipe(v.any(), v.description('An array of descriptions for the specified entities.')),
    ]),
  }),
)

export type GetEntitiesResponse = v.InferOutput<typeof GetEntitiesResponseSchema>

export const UrnsSchema = v.pipe(v.array(UrnSchema), v.minLength(0), v.maxLength(25))

export type Urns = v.InferOutput<typeof UrnsSchema>

export const GetEntitiesRequestSchema = v.object({
  ids: v.intersect([
    UrnsSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>An array of entity IDs.</p> <p>The IDs should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:device:DEVICENAME</code> </p>',
      ),
    ),
  ]),
  namespaceVersion: v.optional(
    v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description(
          "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
        ),
      ),
    ]),
  ),
})

export type GetEntitiesRequest = v.InferOutput<typeof GetEntitiesRequestSchema>

export const FlowTemplateDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      summary: v.intersect([
        FlowTemplateSummarySchema,
        v.pipe(
          v.any(),
          v.description('An object that contains summary information about a workflow.'),
        ),
      ]),
      definition: v.intersect([
        DefinitionDocumentSchema,
        v.pipe(v.any(), v.description("A workflow's definition document.")),
      ]),
      validatedNamespaceVersion: v.intersect([
        VersionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The version of the user's namespace against which the workflow was validated. Use this value in your system instance.",
          ),
        ),
      ]),
    }),
  ),
  v.description("An object that contains a workflow's definition and summary information."),
)

export type FlowTemplateDescription = v.InferOutput<typeof FlowTemplateDescriptionSchema>

export const GetFlowTemplateResponseSchema = v.partial(
  v.object({
    description: v.intersect([
      FlowTemplateDescriptionSchema,
      v.pipe(v.any(), v.description('The object that describes the specified workflow.')),
    ]),
  }),
)

export type GetFlowTemplateResponse = v.InferOutput<typeof GetFlowTemplateResponseSchema>

export const GetFlowTemplateRequestSchema = v.object({
  id: v.intersect([
    UrnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the workflow.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
      ),
    ),
  ]),
  revisionNumber: v.optional(
    v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The number of the workflow revision to retrieve.')),
    ]),
  ),
})

export type GetFlowTemplateRequest = v.InferOutput<typeof GetFlowTemplateRequestSchema>

export const FlowTemplateSummariesSchema = v.array(FlowTemplateSummarySchema)

export type FlowTemplateSummaries = v.InferOutput<typeof FlowTemplateSummariesSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const GetFlowTemplateRevisionsResponseSchema = v.partial(
  v.object({
    summaries: v.intersect([
      FlowTemplateSummariesSchema,
      v.pipe(
        v.any(),
        v.description('An array of objects that provide summary data about each revision.'),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to specify as <code>nextToken</code> when you request the next page of results.',
        ),
      ),
    ]),
  }),
)

export type GetFlowTemplateRevisionsResponse = v.InferOutput<
  typeof GetFlowTemplateRevisionsResponseSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const GetFlowTemplateRevisionsRequestSchema = v.object({
  id: v.intersect([
    UrnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the workflow.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The string that specifies the next page of results. Use this when you're paginating results.",
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
    ]),
  ),
})

export type GetFlowTemplateRevisionsRequest = v.InferOutput<
  typeof GetFlowTemplateRevisionsRequestSchema
>

export const NamespaceDeletionStatusSchema = v.picklist(['IN_PROGRESS', 'SUCCEEDED', 'FAILED'])

export type NamespaceDeletionStatus = v.InferOutput<typeof NamespaceDeletionStatusSchema>

export const NamespaceDeletionStatusErrorCodesSchema = v.literal('VALIDATION_FAILED')

export type NamespaceDeletionStatusErrorCodes = v.InferOutput<
  typeof NamespaceDeletionStatusErrorCodesSchema
>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const GetNamespaceDeletionStatusResponseSchema = v.partial(
  v.object({
    namespaceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the namespace that is being deleted.')),
    ]),
    namespaceName: v.intersect([
      NamespaceNameSchema,
      v.pipe(v.any(), v.description('The name of the namespace that is being deleted.')),
    ]),
    status: v.intersect([
      NamespaceDeletionStatusSchema,
      v.pipe(v.any(), v.description('The status of the deletion request.')),
    ]),
    errorCode: v.intersect([
      NamespaceDeletionStatusErrorCodesSchema,
      v.pipe(v.any(), v.description('An error code returned by the namespace deletion task.')),
    ]),
    errorMessage: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('An error code returned by the namespace deletion task.')),
    ]),
  }),
)

export type GetNamespaceDeletionStatusResponse = v.InferOutput<
  typeof GetNamespaceDeletionStatusResponseSchema
>

export const GetNamespaceDeletionStatusRequestSchema = v.partial(v.object({}))

export type GetNamespaceDeletionStatusRequest = v.InferOutput<
  typeof GetNamespaceDeletionStatusRequestSchema
>

export const DependencyRevisionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        UrnSchema,
        v.pipe(v.any(), v.description('The ID of the workflow or system.')),
      ]),
      revisionNumber: v.intersect([
        VersionSchema,
        v.pipe(v.any(), v.description('The revision number of the workflow or system.')),
      ]),
    }),
  ),
  v.description(
    'An object that contains the ID and revision number of a workflow or system that is part of a deployment.',
  ),
)

export type DependencyRevision = v.InferOutput<typeof DependencyRevisionSchema>

export const DependencyRevisionsSchema = v.array(DependencyRevisionSchema)

export type DependencyRevisions = v.InferOutput<typeof DependencyRevisionsSchema>

export const SystemInstanceDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      summary: v.intersect([
        SystemInstanceSummarySchema,
        v.pipe(
          v.any(),
          v.description('An object that contains summary information about a system instance.'),
        ),
      ]),
      definition: DefinitionDocumentSchema,
      s3BucketName: v.intersect([
        S3BucketNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Simple Storage Service bucket where information about a system instance is stored.',
          ),
        ),
      ]),
      metricsConfiguration: MetricsConfigurationSchema,
      validatedNamespaceVersion: v.intersect([
        VersionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The version of the user's namespace against which the system instance was validated.",
          ),
        ),
      ]),
      validatedDependencyRevisions: v.intersect([
        DependencyRevisionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of objects that contain all of the IDs and revision numbers of workflows and systems that are used in a system instance.',
          ),
        ),
      ]),
      flowActionsRoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS Identity and Access Management (IAM) role that AWS IoT Things Graph assumes during flow execution in a cloud deployment. This role must have read and write permissionss to AWS Lambda and AWS IoT and to any other AWS services that the flow uses.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object that contains a system instance definition and summary information.'),
)

export type SystemInstanceDescription = v.InferOutput<typeof SystemInstanceDescriptionSchema>

export const GetSystemInstanceResponseSchema = v.partial(
  v.object({
    description: v.intersect([
      SystemInstanceDescriptionSchema,
      v.pipe(v.any(), v.description('An object that describes the system instance.')),
    ]),
  }),
)

export type GetSystemInstanceResponse = v.InferOutput<typeof GetSystemInstanceResponseSchema>

export const GetSystemInstanceRequestSchema = v.object({
  id: v.intersect([
    UrnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the system deployment instance. This value is returned by <code>CreateSystemInstance</code>.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:deployment:DEPLOYMENTNAME</code> </p>',
      ),
    ),
  ]),
})

export type GetSystemInstanceRequest = v.InferOutput<typeof GetSystemInstanceRequestSchema>

export const SystemTemplateDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      summary: v.intersect([
        SystemTemplateSummarySchema,
        v.pipe(
          v.any(),
          v.description('An object that contains summary information about a system.'),
        ),
      ]),
      definition: v.intersect([
        DefinitionDocumentSchema,
        v.pipe(v.any(), v.description('The definition document of a system.')),
      ]),
      validatedNamespaceVersion: v.intersect([
        VersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The namespace version against which the system was validated. Use this value in your system instance.',
          ),
        ),
      ]),
    }),
  ),
  v.description("An object that contains a system's definition document and summary information."),
)

export type SystemTemplateDescription = v.InferOutput<typeof SystemTemplateDescriptionSchema>

export const GetSystemTemplateResponseSchema = v.partial(
  v.object({
    description: v.intersect([
      SystemTemplateDescriptionSchema,
      v.pipe(v.any(), v.description('An object that contains summary data about the system.')),
    ]),
  }),
)

export type GetSystemTemplateResponse = v.InferOutput<typeof GetSystemTemplateResponseSchema>

export const GetSystemTemplateRequestSchema = v.object({
  id: v.intersect([
    UrnSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The ID of the system to get. This ID must be in the user's namespace.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>",
      ),
    ),
  ]),
  revisionNumber: v.optional(
    v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description('The number that specifies the revision of the system to get.'),
      ),
    ]),
  ),
})

export type GetSystemTemplateRequest = v.InferOutput<typeof GetSystemTemplateRequestSchema>

export const SystemTemplateSummariesSchema = v.array(SystemTemplateSummarySchema)

export type SystemTemplateSummaries = v.InferOutput<typeof SystemTemplateSummariesSchema>

export const GetSystemTemplateRevisionsResponseSchema = v.partial(
  v.object({
    summaries: v.intersect([
      SystemTemplateSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that contain summary data about the system template revisions.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to specify as <code>nextToken</code> when you request the next page of results. ',
        ),
      ),
    ]),
  }),
)

export type GetSystemTemplateRevisionsResponse = v.InferOutput<
  typeof GetSystemTemplateRevisionsResponseSchema
>

export const GetSystemTemplateRevisionsRequestSchema = v.object({
  id: v.intersect([
    UrnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the system template.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The string that specifies the next page of results. Use this when you're paginating results.",
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
    ]),
  ),
})

export type GetSystemTemplateRevisionsRequest = v.InferOutput<
  typeof GetSystemTemplateRevisionsRequestSchema
>

export const UploadIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40))

export type UploadId = v.InferOutput<typeof UploadIdSchema>

export const UploadStatusSchema = v.picklist(['IN_PROGRESS', 'SUCCEEDED', 'FAILED'])

export type UploadStatus = v.InferOutput<typeof UploadStatusSchema>

export const StringListSchema = v.array(StringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const GetUploadStatusResponseSchema = v.object({
  uploadId: v.intersect([UploadIdSchema, v.pipe(v.any(), v.description('The ID of the upload.'))]),
  uploadStatus: v.intersect([
    UploadStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'The status of the upload. The initial status is <code>IN_PROGRESS</code>. The response show all validation failures if the upload fails.',
      ),
    ),
  ]),
  namespaceArn: v.optional(
    v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the upload.'))]),
  ),
  namespaceName: v.optional(
    v.intersect([
      NamespaceNameSchema,
      v.pipe(v.any(), v.description("The name of the upload's namespace.")),
    ]),
  ),
  namespaceVersion: v.optional(
    v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description(
          "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
        ),
      ),
    ]),
  ),
  failureReason: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(v.any(), v.description('The reason for an upload failure.')),
    ]),
  ),
  createdDate: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The date at which the upload was created.')),
  ]),
})

export type GetUploadStatusResponse = v.InferOutput<typeof GetUploadStatusResponseSchema>

export const GetUploadStatusRequestSchema = v.object({
  uploadId: v.intersect([
    UploadIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the upload. This value is returned by the <code>UploadEntityDefinitions</code> action.',
      ),
    ),
  ]),
})

export type GetUploadStatusRequest = v.InferOutput<typeof GetUploadStatusRequestSchema>

export const FlowExecutionMessageIdSchema = v.string()

export type FlowExecutionMessageId = v.InferOutput<typeof FlowExecutionMessageIdSchema>

export const FlowExecutionEventTypeSchema = v.picklist([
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

export type FlowExecutionEventType = v.InferOutput<typeof FlowExecutionEventTypeSchema>

export const FlowExecutionMessagePayloadSchema = v.string()

export type FlowExecutionMessagePayload = v.InferOutput<typeof FlowExecutionMessagePayloadSchema>

export const FlowExecutionMessageSchema = v.pipe(
  v.partial(
    v.object({
      messageId: v.intersect([
        FlowExecutionMessageIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the message.')),
      ]),
      eventType: v.intersect([
        FlowExecutionEventTypeSchema,
        v.pipe(v.any(), v.description('The type of flow event .')),
      ]),
      timestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when the message was last updated.')),
      ]),
      payload: v.intersect([
        FlowExecutionMessagePayloadSchema,
        v.pipe(v.any(), v.description('A string containing information about the flow event.')),
      ]),
    }),
  ),
  v.description('An object that contains information about a flow event.'),
)

export type FlowExecutionMessage = v.InferOutput<typeof FlowExecutionMessageSchema>

export const FlowExecutionMessagesSchema = v.array(FlowExecutionMessageSchema)

export type FlowExecutionMessages = v.InferOutput<typeof FlowExecutionMessagesSchema>

export const ListFlowExecutionMessagesResponseSchema = v.partial(
  v.object({
    messages: v.intersect([
      FlowExecutionMessagesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of objects that contain information about events in the specified flow execution.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to specify as <code>nextToken</code> when you request the next page of results. ',
        ),
      ),
    ]),
  }),
)

export type ListFlowExecutionMessagesResponse = v.InferOutput<
  typeof ListFlowExecutionMessagesResponseSchema
>

export const FlowExecutionIdSchema = v.string()

export type FlowExecutionId = v.InferOutput<typeof FlowExecutionIdSchema>

export const ListFlowExecutionMessagesRequestSchema = v.object({
  flowExecutionId: v.intersect([
    FlowExecutionIdSchema,
    v.pipe(v.any(), v.description('The ID of the flow execution.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The string that specifies the next page of results. Use this when you're paginating results.",
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
    ]),
  ),
})

export type ListFlowExecutionMessagesRequest = v.InferOutput<
  typeof ListFlowExecutionMessagesRequestSchema
>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('List of tags returned by the <code>ListTagsForResource</code> operation.'),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token that specifies the next page of results to return.'),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ResourceArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = v.object({
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of tags to return.')),
    ]),
  ),
  resourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource whose tags are to be returned.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token that specifies the next page of results to return.'),
      ),
    ]),
  ),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const SearchEntitiesResponseSchema = v.partial(
  v.object({
    descriptions: v.intersect([
      EntityDescriptionsSchema,
      v.pipe(
        v.any(),
        v.description('An array of descriptions for each entity returned in the search result.'),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to specify as <code>nextToken</code> when you request the next page of results.',
        ),
      ),
    ]),
  }),
)

export type SearchEntitiesResponse = v.InferOutput<typeof SearchEntitiesResponseSchema>

export const EntityTypesSchema = v.array(EntityTypeSchema)

export type EntityTypes = v.InferOutput<typeof EntityTypesSchema>

export const EntityFilterNameSchema = v.picklist([
  'NAME',
  'NAMESPACE',
  'SEMANTIC_TYPE_PATH',
  'REFERENCED_ENTITY_ID',
])

export type EntityFilterName = v.InferOutput<typeof EntityFilterNameSchema>

export const EntityFilterValueSchema = v.string()

export type EntityFilterValue = v.InferOutput<typeof EntityFilterValueSchema>

export const EntityFilterValuesSchema = v.array(EntityFilterValueSchema)

export type EntityFilterValues = v.InferOutput<typeof EntityFilterValuesSchema>

export const EntityFilterSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        EntityFilterNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the entity search filter field. <code>REFERENCED_ENTITY_ID</code> filters on entities that are used by the entity in the result set. For example, you can filter on the ID of a property that is used in a state.',
          ),
        ),
      ]),
      value: v.intersect([
        EntityFilterValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of string values for the search filter field. Multiple values function as AND criteria in the search.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that filters an entity search. Multiple filters function as OR criteria in the search. For example a search that includes a <code>NAMESPACE</code> and a <code>REFERENCED_ENTITY_ID</code> filter searches for entities in the specified namespace that use the entity specified by the value of <code>REFERENCED_ENTITY_ID</code>.',
  ),
)

export type EntityFilter = v.InferOutput<typeof EntityFilterSchema>

export const EntityFiltersSchema = v.array(EntityFilterSchema)

export type EntityFilters = v.InferOutput<typeof EntityFiltersSchema>

export const SearchEntitiesRequestSchema = v.object({
  entityTypes: v.intersect([
    EntityTypesSchema,
    v.pipe(v.any(), v.description('The entity types for which to search.')),
  ]),
  filters: v.optional(
    v.intersect([
      EntityFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional filter to apply to the search. Valid filters are <code>NAME</code> <code>NAMESPACE</code>, <code>SEMANTIC_TYPE_PATH</code> and <code>REFERENCED_ENTITY_ID</code>. <code>REFERENCED_ENTITY_ID</code> filters on entities that are used by the entity in the result set. For example, you can filter on the ID of a property that is used in a state.</p> <p>Multiple filters function as OR criteria in the query. Multiple values passed inside the filter function as AND criteria.</p>',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The string that specifies the next page of results. Use this when you're paginating results.",
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
    ]),
  ),
  namespaceVersion: v.optional(
    v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description(
          "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
        ),
      ),
    ]),
  ),
})

export type SearchEntitiesRequest = v.InferOutput<typeof SearchEntitiesRequestSchema>

export const FlowExecutionStatusSchema = v.picklist(['RUNNING', 'ABORTED', 'SUCCEEDED', 'FAILED'])

export type FlowExecutionStatus = v.InferOutput<typeof FlowExecutionStatusSchema>

export const FlowExecutionSummarySchema = v.pipe(
  v.partial(
    v.object({
      flowExecutionId: v.intersect([
        FlowExecutionIdSchema,
        v.pipe(v.any(), v.description('The ID of the flow execution.')),
      ]),
      status: v.intersect([
        FlowExecutionStatusSchema,
        v.pipe(v.any(), v.description('The current status of the flow execution.')),
      ]),
      systemInstanceId: v.intersect([
        UrnSchema,
        v.pipe(v.any(), v.description('The ID of the system instance that contains the flow.')),
      ]),
      flowTemplateId: v.intersect([
        UrnSchema,
        v.pipe(v.any(), v.description('The ID of the flow.')),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the flow execution summary was created.'),
        ),
      ]),
      updatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the flow execution summary was last updated.'),
        ),
      ]),
    }),
  ),
  v.description('An object that contains summary information about a flow execution.'),
)

export type FlowExecutionSummary = v.InferOutput<typeof FlowExecutionSummarySchema>

export const FlowExecutionSummariesSchema = v.array(FlowExecutionSummarySchema)

export type FlowExecutionSummaries = v.InferOutput<typeof FlowExecutionSummariesSchema>

export const SearchFlowExecutionsResponseSchema = v.partial(
  v.object({
    summaries: v.intersect([
      FlowExecutionSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that contain summary information about each workflow execution in the result set.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to specify as <code>nextToken</code> when you request the next page of results.',
        ),
      ),
    ]),
  }),
)

export type SearchFlowExecutionsResponse = v.InferOutput<typeof SearchFlowExecutionsResponseSchema>

export const SearchFlowExecutionsRequestSchema = v.object({
  systemInstanceId: v.intersect([
    UrnSchema,
    v.pipe(v.any(), v.description('The ID of the system instance that contains the flow.')),
  ]),
  flowExecutionId: v.optional(
    v.intersect([
      FlowExecutionIdSchema,
      v.pipe(v.any(), v.description('The ID of a flow execution.')),
    ]),
  ),
  startTime: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date and time of the earliest flow execution to return.')),
    ]),
  ),
  endTime: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date and time of the latest flow execution to return.')),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The string that specifies the next page of results. Use this when you're paginating results.",
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
    ]),
  ),
})

export type SearchFlowExecutionsRequest = v.InferOutput<typeof SearchFlowExecutionsRequestSchema>

export const SearchFlowTemplatesResponseSchema = v.partial(
  v.object({
    summaries: v.intersect([
      FlowTemplateSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that contain summary information about each workflow in the result set.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to specify as <code>nextToken</code> when you request the next page of results.',
        ),
      ),
    ]),
  }),
)

export type SearchFlowTemplatesResponse = v.InferOutput<typeof SearchFlowTemplatesResponseSchema>

export const FlowTemplateFilterNameSchema = v.literal('DEVICE_MODEL_ID')

export type FlowTemplateFilterName = v.InferOutput<typeof FlowTemplateFilterNameSchema>

export const FlowTemplateFilterValueSchema = v.pipe(
  v.string(),
  v.regex(
    /^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}\/[0-9]+\/)*[\p{Alnum}_]+(\/[\p{Alnum}_]+)*):([\p{Alpha}]*):([\p{Alnum}_]+(\/[\p{Alnum}_]+)*)$/u,
  ),
)

export type FlowTemplateFilterValue = v.InferOutput<typeof FlowTemplateFilterValueSchema>

export const FlowTemplateFilterValuesSchema = v.array(FlowTemplateFilterValueSchema)

export type FlowTemplateFilterValues = v.InferOutput<typeof FlowTemplateFilterValuesSchema>

export const FlowTemplateFilterSchema = v.pipe(
  v.object({
    name: v.intersect([
      FlowTemplateFilterNameSchema,
      v.pipe(v.any(), v.description('The name of the search filter field.')),
    ]),
    value: v.intersect([
      FlowTemplateFilterValuesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of string values for the search filter field. Multiple values function as AND criteria in the search.',
        ),
      ),
    ]),
  }),
  v.description('An object that filters a workflow search.'),
)

export type FlowTemplateFilter = v.InferOutput<typeof FlowTemplateFilterSchema>

export const FlowTemplateFiltersSchema = v.array(FlowTemplateFilterSchema)

export type FlowTemplateFilters = v.InferOutput<typeof FlowTemplateFiltersSchema>

export const SearchFlowTemplatesRequestSchema = v.partial(
  v.object({
    filters: v.intersect([
      FlowTemplateFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that limit the result set. The only valid filter is <code>DEVICE_MODEL_ID</code>.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The string that specifies the next page of results. Use this when you're paginating results.",
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
    ]),
  }),
)

export type SearchFlowTemplatesRequest = v.InferOutput<typeof SearchFlowTemplatesRequestSchema>

export const SystemInstanceSummariesSchema = v.array(SystemInstanceSummarySchema)

export type SystemInstanceSummaries = v.InferOutput<typeof SystemInstanceSummariesSchema>

export const SearchSystemInstancesResponseSchema = v.partial(
  v.object({
    summaries: v.intersect([
      SystemInstanceSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that contain summary data abour the system instances in the result set.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to specify as <code>nextToken</code> when you request the next page of results. ',
        ),
      ),
    ]),
  }),
)

export type SearchSystemInstancesResponse = v.InferOutput<
  typeof SearchSystemInstancesResponseSchema
>

export const SystemInstanceFilterNameSchema = v.picklist([
  'SYSTEM_TEMPLATE_ID',
  'STATUS',
  'GREENGRASS_GROUP_NAME',
])

export type SystemInstanceFilterName = v.InferOutput<typeof SystemInstanceFilterNameSchema>

export const SystemInstanceFilterValueSchema = v.string()

export type SystemInstanceFilterValue = v.InferOutput<typeof SystemInstanceFilterValueSchema>

export const SystemInstanceFilterValuesSchema = v.array(SystemInstanceFilterValueSchema)

export type SystemInstanceFilterValues = v.InferOutput<typeof SystemInstanceFilterValuesSchema>

export const SystemInstanceFilterSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SystemInstanceFilterNameSchema,
        v.pipe(v.any(), v.description('The name of the search filter field.')),
      ]),
      value: v.intersect([
        SystemInstanceFilterValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of string values for the search filter field. Multiple values function as AND criteria in the search. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that filters a system instance search. Multiple filters function as OR criteria in the search. For example a search that includes a GREENGRASS_GROUP_NAME and a STATUS filter searches for system instances in the specified Greengrass group that have the specified status.',
  ),
)

export type SystemInstanceFilter = v.InferOutput<typeof SystemInstanceFilterSchema>

export const SystemInstanceFiltersSchema = v.array(SystemInstanceFilterSchema)

export type SystemInstanceFilters = v.InferOutput<typeof SystemInstanceFiltersSchema>

export const SearchSystemInstancesRequestSchema = v.partial(
  v.object({
    filters: v.intersect([
      SystemInstanceFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional filter to apply to the search. Valid filters are <code>SYSTEM_TEMPLATE_ID</code>, <code>STATUS</code>, and <code>GREENGRASS_GROUP_NAME</code>.</p> <p>Multiple filters function as OR criteria in the query. Multiple values passed inside the filter function as AND criteria.</p>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The string that specifies the next page of results. Use this when you're paginating results.",
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
    ]),
  }),
)

export type SearchSystemInstancesRequest = v.InferOutput<typeof SearchSystemInstancesRequestSchema>

export const SearchSystemTemplatesResponseSchema = v.partial(
  v.object({
    summaries: v.intersect([
      SystemTemplateSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that contain summary information about each system deployment in the result set.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to specify as <code>nextToken</code> when you request the next page of results.',
        ),
      ),
    ]),
  }),
)

export type SearchSystemTemplatesResponse = v.InferOutput<
  typeof SearchSystemTemplatesResponseSchema
>

export const SystemTemplateFilterNameSchema = v.literal('FLOW_TEMPLATE_ID')

export type SystemTemplateFilterName = v.InferOutput<typeof SystemTemplateFilterNameSchema>

export const SystemTemplateFilterValueSchema = v.pipe(
  v.string(),
  v.regex(
    /^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}\/[0-9]+\/)*[\p{Alnum}_]+(\/[\p{Alnum}_]+)*):([\p{Alpha}]*):([\p{Alnum}_]+(\/[\p{Alnum}_]+)*)$/u,
  ),
)

export type SystemTemplateFilterValue = v.InferOutput<typeof SystemTemplateFilterValueSchema>

export const SystemTemplateFilterValuesSchema = v.array(SystemTemplateFilterValueSchema)

export type SystemTemplateFilterValues = v.InferOutput<typeof SystemTemplateFilterValuesSchema>

export const SystemTemplateFilterSchema = v.pipe(
  v.object({
    name: v.intersect([
      SystemTemplateFilterNameSchema,
      v.pipe(v.any(), v.description('The name of the system search filter field.')),
    ]),
    value: v.intersect([
      SystemTemplateFilterValuesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of string values for the search filter field. Multiple values function as AND criteria in the search.',
        ),
      ),
    ]),
  }),
  v.description('An object that filters a system search.'),
)

export type SystemTemplateFilter = v.InferOutput<typeof SystemTemplateFilterSchema>

export const SystemTemplateFiltersSchema = v.array(SystemTemplateFilterSchema)

export type SystemTemplateFilters = v.InferOutput<typeof SystemTemplateFiltersSchema>

export const SearchSystemTemplatesRequestSchema = v.partial(
  v.object({
    filters: v.intersect([
      SystemTemplateFiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of filters that limit the result set. The only valid filter is <code>FLOW_TEMPLATE_ID</code>.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The string that specifies the next page of results. Use this when you're paginating results.",
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
    ]),
  }),
)

export type SearchSystemTemplatesRequest = v.InferOutput<typeof SearchSystemTemplatesRequestSchema>

export const ThingArnSchema = v.string()

export type ThingArn = v.InferOutput<typeof ThingArnSchema>

export const ThingSchema = v.pipe(
  v.partial(
    v.object({
      thingArn: v.intersect([
        ThingArnSchema,
        v.pipe(v.any(), v.description('The ARN of the thing.')),
      ]),
      thingName: v.intersect([
        ThingNameSchema,
        v.pipe(v.any(), v.description('The name of the thing.')),
      ]),
    }),
  ),
  v.description('An AWS IoT thing.'),
)

export type Thing = v.InferOutput<typeof ThingSchema>

export const ThingsSchema = v.array(ThingSchema)

export type Things = v.InferOutput<typeof ThingsSchema>

export const SearchThingsResponseSchema = v.partial(
  v.object({
    things: v.intersect([
      ThingsSchema,
      v.pipe(v.any(), v.description('An array of things in the result set.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to specify as <code>nextToken</code> when you request the next page of results.',
        ),
      ),
    ]),
  }),
)

export type SearchThingsResponse = v.InferOutput<typeof SearchThingsResponseSchema>

export const SearchThingsRequestSchema = v.object({
  entityId: v.intersect([
    UrnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the entity to which the things are associated.</p> <p>The IDs should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:device:DEVICENAME</code> </p>',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The string that specifies the next page of results. Use this when you're paginating results.",
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
    ]),
  ),
  namespaceVersion: v.optional(
    v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description(
          "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
        ),
      ),
    ]),
  ),
})

export type SearchThingsRequest = v.InferOutput<typeof SearchThingsRequestSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the resource whose tags are returned.'),
    ),
  ]),
  tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('A list of tags to add to the resource.&gt;')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UndeploySystemInstanceResponseSchema = v.partial(
  v.object({
    summary: v.intersect([
      SystemInstanceSummarySchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains summary information about the system instance that was removed from its target.',
        ),
      ),
    ]),
  }),
)

export type UndeploySystemInstanceResponse = v.InferOutput<
  typeof UndeploySystemInstanceResponseSchema
>

export const UndeploySystemInstanceRequestSchema = v.partial(
  v.object({
    id: v.intersect([
      UrnSchema,
      v.pipe(v.any(), v.description('The ID of the system instance to remove from its target.')),
    ]),
  }),
)

export type UndeploySystemInstanceRequest = v.InferOutput<
  typeof UndeploySystemInstanceRequestSchema
>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the resource whose tags are to be removed.'),
    ),
  ]),
  tagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A list of tag key names to remove from the resource. You don\'t specify the value. Both the key and its associated value are removed. </p> <p>This parameter to the API requires a JSON text string argument. For information on how to format a JSON parameter for the various command line tool environments, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters.html#cli-using-param-json">Using JSON for Parameters</a> in the <i>AWS CLI User Guide</i>. </p>',
      ),
    ),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateFlowTemplateResponseSchema = v.partial(
  v.object({
    summary: v.intersect([
      FlowTemplateSummarySchema,
      v.pipe(
        v.any(),
        v.description('An object containing summary information about the updated workflow.'),
      ),
    ]),
  }),
)

export type UpdateFlowTemplateResponse = v.InferOutput<typeof UpdateFlowTemplateResponseSchema>

export const UpdateFlowTemplateRequestSchema = v.object({
  id: v.intersect([
    UrnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the workflow to be updated.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
      ),
    ),
  ]),
  definition: v.intersect([
    DefinitionDocumentSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <code>DefinitionDocument</code> that contains the updated workflow definition.',
      ),
    ),
  ]),
  compatibleNamespaceVersion: v.optional(
    v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The version of the user's namespace.</p> <p>If no value is specified, the latest version is used by default. Use the <code>GetFlowTemplateRevisions</code> if you want to find earlier revisions of the flow to update.</p>",
        ),
      ),
    ]),
  ),
})

export type UpdateFlowTemplateRequest = v.InferOutput<typeof UpdateFlowTemplateRequestSchema>

export const UpdateSystemTemplateResponseSchema = v.partial(
  v.object({
    summary: v.intersect([
      SystemTemplateSummarySchema,
      v.pipe(
        v.any(),
        v.description('An object containing summary information about the updated system.'),
      ),
    ]),
  }),
)

export type UpdateSystemTemplateResponse = v.InferOutput<typeof UpdateSystemTemplateResponseSchema>

export const UpdateSystemTemplateRequestSchema = v.object({
  id: v.intersect([
    UrnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the system to be updated.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
      ),
    ),
  ]),
  definition: v.intersect([
    DefinitionDocumentSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <code>DefinitionDocument</code> that contains the updated system definition.',
      ),
    ),
  ]),
  compatibleNamespaceVersion: v.optional(
    v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The version of the user's namespace. Defaults to the latest version of the user's namespace.</p> <p>If no value is specified, the latest version is used by default.</p>",
        ),
      ),
    ]),
  ),
})

export type UpdateSystemTemplateRequest = v.InferOutput<typeof UpdateSystemTemplateRequestSchema>

export const UploadEntityDefinitionsResponseSchema = v.object({
  uploadId: v.intersect([
    UploadIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID that specifies the upload action. You can use this to track the status of the upload.',
      ),
    ),
  ]),
})

export type UploadEntityDefinitionsResponse = v.InferOutput<
  typeof UploadEntityDefinitionsResponseSchema
>

export const SyncWithPublicNamespaceSchema = v.boolean()

export type SyncWithPublicNamespace = v.InferOutput<typeof SyncWithPublicNamespaceSchema>

export const DeprecateExistingEntitiesSchema = v.boolean()

export type DeprecateExistingEntities = v.InferOutput<typeof DeprecateExistingEntitiesSchema>

export const UploadEntityDefinitionsRequestSchema = v.partial(
  v.object({
    document: v.intersect([
      DefinitionDocumentSchema,
      v.pipe(
        v.any(),
        v.description('The <code>DefinitionDocument</code> that defines the updated entities.'),
      ),
    ]),
    syncWithPublicNamespace: v.intersect([
      SyncWithPublicNamespaceSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean that specifies whether to synchronize with the latest version of the public namespace. If set to <code>true</code>, the upload will create a new namespace version.',
        ),
      ),
    ]),
    deprecateExistingEntities: v.intersect([
      DeprecateExistingEntitiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean that specifies whether to deprecate all entities in the latest version before uploading the new <code>DefinitionDocument</code>. If set to <code>true</code>, the upload will create a new namespace version.',
        ),
      ),
    ]),
  }),
)

export type UploadEntityDefinitionsRequest = v.InferOutput<
  typeof UploadEntityDefinitionsRequestSchema
>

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

export const postXAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.AssociateEntityToThing'),
    }),
    json: AssociateEntityToThingRequestSchema,
    response: AssociateEntityToThingResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IotThingsGraphFrontEndService.CreateFlowTemplate'),
  }),
  json: CreateFlowTemplateRequestSchema,
  response: CreateFlowTemplateResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstanceHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.CreateSystemInstance'),
    }),
    json: CreateSystemInstanceRequestSchema,
    response: CreateSystemInstanceResponseSchema,
  },
)

export const postXAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplateHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.CreateSystemTemplate'),
    }),
    json: CreateSystemTemplateRequestSchema,
    response: CreateSystemTemplateResponseSchema,
  },
)

export const postXAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IotThingsGraphFrontEndService.DeleteFlowTemplate'),
  }),
  json: DeleteFlowTemplateRequestSchema,
  response: DeleteFlowTemplateResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IotThingsGraphFrontEndService.DeleteNamespace'),
  }),
  json: DeleteNamespaceRequestSchema,
  response: DeleteNamespaceResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstanceHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.DeleteSystemInstance'),
    }),
    json: DeleteSystemInstanceRequestSchema,
    response: DeleteSystemInstanceResponseSchema,
  },
)

export const postXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplateHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.DeleteSystemTemplate'),
    }),
    json: DeleteSystemTemplateRequestSchema,
    response: DeleteSystemTemplateResponseSchema,
  },
)

export const postXAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstanceHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.DeploySystemInstance'),
    }),
    json: DeploySystemInstanceRequestSchema,
    response: DeploySystemInstanceResponseSchema,
  },
)

export const postXAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplateHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.DeprecateFlowTemplate'),
    }),
    json: DeprecateFlowTemplateRequestSchema,
    response: DeprecateFlowTemplateResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplateHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.DeprecateSystemTemplate'),
    }),
    json: DeprecateSystemTemplateRequestSchema,
    response: DeprecateSystemTemplateResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceDescribeNamespaceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IotThingsGraphFrontEndService.DescribeNamespace'),
  }),
  json: DescribeNamespaceRequestSchema,
  response: DescribeNamespaceResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThingHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.DissociateEntityFromThing'),
    }),
    json: DissociateEntityFromThingRequestSchema,
    response: DissociateEntityFromThingResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceGetEntitiesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IotThingsGraphFrontEndService.GetEntities'),
  }),
  json: GetEntitiesRequestSchema,
  response: GetEntitiesResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IotThingsGraphFrontEndService.GetFlowTemplate'),
  }),
  json: GetFlowTemplateRequestSchema,
  response: GetFlowTemplateResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisionsHandler =
  defineHandler({
    query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.GetFlowTemplateRevisions'),
    }),
    json: GetFlowTemplateRevisionsRequestSchema,
    response: GetFlowTemplateRevisionsResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.GetNamespaceDeletionStatus'),
    }),
    json: GetNamespaceDeletionStatusRequestSchema,
    response: GetNamespaceDeletionStatusResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IotThingsGraphFrontEndService.GetSystemInstance'),
  }),
  json: GetSystemInstanceRequestSchema,
  response: GetSystemInstanceResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IotThingsGraphFrontEndService.GetSystemTemplate'),
  }),
  json: GetSystemTemplateRequestSchema,
  response: GetSystemTemplateResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisionsHandler =
  defineHandler({
    query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.GetSystemTemplateRevisions'),
    }),
    json: GetSystemTemplateRevisionsRequestSchema,
    response: GetSystemTemplateRevisionsResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IotThingsGraphFrontEndService.GetUploadStatus'),
  }),
  json: GetUploadStatusRequestSchema,
  response: GetUploadStatusResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessagesHandler =
  defineHandler({
    query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.ListFlowExecutionMessages'),
    }),
    json: ListFlowExecutionMessagesRequestSchema,
    response: ListFlowExecutionMessagesResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceListTagsForResourceHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IotThingsGraphFrontEndService.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceSearchEntitiesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IotThingsGraphFrontEndService.SearchEntities'),
  }),
  json: SearchEntitiesRequestSchema,
  response: SearchEntitiesResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutionsHandler = defineHandler(
  {
    query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.SearchFlowExecutions'),
    }),
    json: SearchFlowExecutionsRequestSchema,
    response: SearchFlowExecutionsResponseSchema,
  },
)

export const postXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplatesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IotThingsGraphFrontEndService.SearchFlowTemplates'),
  }),
  json: SearchFlowTemplatesRequestSchema,
  response: SearchFlowTemplatesResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesHandler =
  defineHandler({
    query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.SearchSystemInstances'),
    }),
    json: SearchSystemInstancesRequestSchema,
    response: SearchSystemInstancesResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesHandler =
  defineHandler({
    query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.SearchSystemTemplates'),
    }),
    json: SearchSystemTemplatesRequestSchema,
    response: SearchSystemTemplatesResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceSearchThingsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IotThingsGraphFrontEndService.SearchThings'),
  }),
  json: SearchThingsRequestSchema,
  response: SearchThingsResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IotThingsGraphFrontEndService.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.UndeploySystemInstance'),
    }),
    json: UndeploySystemInstanceRequestSchema,
    response: UndeploySystemInstanceResponseSchema,
  })

export const postXAmzTargetIotThingsGraphFrontEndServiceUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IotThingsGraphFrontEndService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('IotThingsGraphFrontEndService.UpdateFlowTemplate'),
  }),
  json: UpdateFlowTemplateRequestSchema,
  response: UpdateFlowTemplateResponseSchema,
})

export const postXAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplateHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.UpdateSystemTemplate'),
    }),
    json: UpdateSystemTemplateRequestSchema,
    response: UpdateSystemTemplateResponseSchema,
  },
)

export const postXAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitionsHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('IotThingsGraphFrontEndService.UploadEntityDefinitions'),
    }),
    json: UploadEntityDefinitionsRequestSchema,
    response: UploadEntityDefinitionsResponseSchema,
  })
