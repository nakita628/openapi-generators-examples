import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AssociateEntityToThingResponseSchema = type({}).configure({
  ref: 'AssociateEntityToThingResponse',
})

export type AssociateEntityToThingResponse = typeof AssociateEntityToThingResponseSchema.infer

export const ThingNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ThingName' })

export type ThingName = typeof ThingNameSchema.infer

export const UrnSchema = type('string')
  .and(
    /^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}\/[0-9]+\/)*[\p{Alnum}_]+(\/[\p{Alnum}_]+)*):([\p{Alpha}]*):([\p{Alnum}_]+(\/[\p{Alnum}_]+)*)$/u,
  )
  .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
  .configure({ ref: 'Urn' })

export type Urn = typeof UrnSchema.infer

export const VersionSchema = type('number.integer').configure({ ref: 'Version' })

export type Version = typeof VersionSchema.infer

export const AssociateEntityToThingRequestSchema = type({
  thingName: type(ThingNameSchema).and(
    type('unknown').describe('The name of the thing to which the entity is to be associated.'),
  ),
  entityId: type(UrnSchema).and(
    type('unknown').describe(
      '<p>The ID of the device to be associated with the thing.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:device:DEVICENAME</code> </p>',
    ),
  ),
  'namespaceVersion?': type(VersionSchema).and(
    type('unknown').describe(
      "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
    ),
  ),
}).configure({ ref: 'AssociateEntityToThingRequest' })

export type AssociateEntityToThingRequest = typeof AssociateEntityToThingRequestSchema.infer

export const InvalidRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidRequestException',
})

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown').configure({
  ref: 'InternalFailureException',
})

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ArnSchema = type('string').configure({ ref: 'Arn' })

export type Arn = typeof ArnSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const FlowTemplateSummarySchema = type({
  'id?': type(UrnSchema).and(type('unknown').describe('The ID of the workflow.')),
  'arn?': type(ArnSchema).and(type('unknown').describe('The ARN of the workflow.')),
  'revisionNumber?': type(VersionSchema).and(
    type('unknown').describe('The revision number of the workflow.'),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The date when the workflow was created.'),
  ),
})
  .describe('An object that contains summary information about a workflow.')
  .configure({ ref: 'FlowTemplateSummary' })

export type FlowTemplateSummary = typeof FlowTemplateSummarySchema.infer

export const CreateFlowTemplateResponseSchema = type({
  'summary?': type(FlowTemplateSummarySchema).and(
    type('unknown').describe('The summary object that describes the created workflow.'),
  ),
}).configure({ ref: 'CreateFlowTemplateResponse' })

export type CreateFlowTemplateResponse = typeof CreateFlowTemplateResponseSchema.infer

export const DefinitionLanguageSchema = type("'GRAPHQL'").configure({ ref: 'DefinitionLanguage' })

export type DefinitionLanguage = typeof DefinitionLanguageSchema.infer

export const DefinitionTextSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'))
  .configure({ ref: 'DefinitionText' })

export type DefinitionText = typeof DefinitionTextSchema.infer

export const DefinitionDocumentSchema = type({
  language: type(DefinitionLanguageSchema).and(
    type('unknown').describe(
      'The language used to define the entity. <code>GRAPHQL</code> is the only valid value.',
    ),
  ),
  text: type(DefinitionTextSchema).and(
    type('unknown').describe('The GraphQL text that defines the entity.'),
  ),
})
  .describe('A document that defines an entity. ')
  .configure({ ref: 'DefinitionDocument' })

export type DefinitionDocument = typeof DefinitionDocumentSchema.infer

export const CreateFlowTemplateRequestSchema = type({
  definition: type(DefinitionDocumentSchema).and(
    type('unknown').describe('The workflow <code>DefinitionDocument</code>.'),
  ),
  'compatibleNamespaceVersion?': type(VersionSchema).and(
    type('unknown').describe(
      '<p>The namespace version in which the workflow is to be created.</p> <p>If no value is specified, the latest version is used by default.</p>',
    ),
  ),
}).configure({ ref: 'CreateFlowTemplateRequest' })

export type CreateFlowTemplateRequest = typeof CreateFlowTemplateRequestSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown').configure({
  ref: 'LimitExceededException',
})

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const SystemInstanceDeploymentStatusSchema = type(
  "'NOT_DEPLOYED' | 'BOOTSTRAP' | 'DEPLOY_IN_PROGRESS' | 'DEPLOYED_IN_TARGET' | 'UNDEPLOY_IN_PROGRESS' | 'FAILED' | 'PENDING_DELETE' | 'DELETED_IN_TARGET'",
).configure({ ref: 'SystemInstanceDeploymentStatus' })

export type SystemInstanceDeploymentStatus = typeof SystemInstanceDeploymentStatusSchema.infer

export const DeploymentTargetSchema = type("'GREENGRASS' | 'CLOUD'").configure({
  ref: 'DeploymentTarget',
})

export type DeploymentTarget = typeof DeploymentTargetSchema.infer

export const GroupNameSchema = type('string').configure({ ref: 'GroupName' })

export type GroupName = typeof GroupNameSchema.infer

export const GreengrassGroupIdSchema = type('string').configure({ ref: 'GreengrassGroupId' })

export type GreengrassGroupId = typeof GreengrassGroupIdSchema.infer

export const GreengrassGroupVersionIdSchema = type('string').configure({
  ref: 'GreengrassGroupVersionId',
})

export type GreengrassGroupVersionId = typeof GreengrassGroupVersionIdSchema.infer

export const SystemInstanceSummarySchema = type({
  'id?': type(UrnSchema).and(type('unknown').describe('The ID of the system instance.')),
  'arn?': type(ArnSchema).and(type('unknown').describe('The ARN of the system instance.')),
  'status?': type(SystemInstanceDeploymentStatusSchema).and(
    type('unknown').describe('The status of the system instance.'),
  ),
  'target?': type(DeploymentTargetSchema).and(
    type('unknown').describe('The target of the system instance.'),
  ),
  'greengrassGroupName?': type(GroupNameSchema).and(
    type('unknown').describe(
      'The ID of the Greengrass group where the system instance is deployed.',
    ),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The date when the system instance was created.'),
  ),
  'updatedAt?': type(TimestampSchema).and(
    type('unknown').describe(' The date and time when the system instance was last updated.'),
  ),
  'greengrassGroupId?': type(GreengrassGroupIdSchema).and(
    type('unknown').describe(
      'The ID of the Greengrass group where the system instance is deployed.',
    ),
  ),
  'greengrassGroupVersionId?': type(GreengrassGroupVersionIdSchema).and(
    type('unknown').describe(
      'The version of the Greengrass group where the system instance is deployed.',
    ),
  ),
})
  .describe('An object that contains summary information about a system instance.')
  .configure({ ref: 'SystemInstanceSummary' })

export type SystemInstanceSummary = typeof SystemInstanceSummarySchema.infer

export const CreateSystemInstanceResponseSchema = type({
  'summary?': type(SystemInstanceSummarySchema).and(
    type('unknown').describe('The summary object that describes the new system instance.'),
  ),
}).configure({ ref: 'CreateSystemInstanceResponse' })

export type CreateSystemInstanceResponse = typeof CreateSystemInstanceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  key: type(TagKeySchema).and(
    type('unknown').describe(
      'The required name of the tag. The string value can be from 1 to 128 Unicode characters in length.',
    ),
  ),
  value: type(TagValueSchema).and(
    type('unknown').describe(
      'The optional value of the tag. The string value can be from 1 to 256 Unicode characters in length.',
    ),
  ),
})
  .describe('Metadata assigned to an AWS IoT Things Graph resource consisting of a key-value pair.')
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const S3BucketNameSchema = type('string').configure({ ref: 'S3BucketName' })

export type S3BucketName = typeof S3BucketNameSchema.infer

export const EnabledSchema = type('boolean').configure({ ref: 'Enabled' })

export type Enabled = typeof EnabledSchema.infer

export const RoleArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'RoleArn' })

export type RoleArn = typeof RoleArnSchema.infer

export const MetricsConfigurationSchema = type({
  'cloudMetricEnabled?': type(EnabledSchema).and(
    type('unknown').describe('A Boolean that specifies whether cloud metrics are collected.'),
  ),
  'metricRuleRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe('The ARN of the role that is used to collect cloud metrics.'),
  ),
})
  .describe(
    'An object that specifies whether cloud metrics are collected in a deployment and, if so, what role is used to collect metrics.',
  )
  .configure({ ref: 'MetricsConfiguration' })

export type MetricsConfiguration = typeof MetricsConfigurationSchema.infer

export const CreateSystemInstanceRequestSchema = type({
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Metadata, consisting of key-value pairs, that can be used to categorize your system instances.',
    ),
  ),
  definition: DefinitionDocumentSchema,
  target: type(DeploymentTargetSchema).and(
    type('unknown').describe(
      'The target type of the deployment. Valid values are <code>GREENGRASS</code> and <code>CLOUD</code>.',
    ),
  ),
  'greengrassGroupName?': type(GroupNameSchema).and(
    type('unknown').describe(
      'The name of the Greengrass group where the system instance will be deployed. This value is required if the value of the <code>target</code> parameter is <code>GREENGRASS</code>.',
    ),
  ),
  's3BucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe(
      "The name of the Amazon Simple Storage Service bucket that will be used to store and deploy the system instance's resource file. This value is required if the value of the <code>target</code> parameter is <code>GREENGRASS</code>.",
    ),
  ),
  'metricsConfiguration?': MetricsConfigurationSchema,
  'flowActionsRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that AWS IoT Things Graph will assume when it executes the flow. This role must have read and write access to AWS Lambda and AWS IoT and any other AWS services that the flow uses when it executes. This value is required if the value of the <code>target</code> parameter is <code>CLOUD</code>.',
    ),
  ),
}).configure({ ref: 'CreateSystemInstanceRequest' })

export type CreateSystemInstanceRequest = typeof CreateSystemInstanceRequestSchema.infer

export const SystemTemplateSummarySchema = type({
  'id?': type(UrnSchema).and(type('unknown').describe('The ID of the system.')),
  'arn?': type(ArnSchema).and(type('unknown').describe('The ARN of the system.')),
  'revisionNumber?': type(VersionSchema).and(
    type('unknown').describe('The revision number of the system.'),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The date when the system was created.'),
  ),
})
  .describe('An object that contains information about a system.')
  .configure({ ref: 'SystemTemplateSummary' })

export type SystemTemplateSummary = typeof SystemTemplateSummarySchema.infer

export const CreateSystemTemplateResponseSchema = type({
  'summary?': type(SystemTemplateSummarySchema).and(
    type('unknown').describe('The summary object that describes the created system.'),
  ),
}).configure({ ref: 'CreateSystemTemplateResponse' })

export type CreateSystemTemplateResponse = typeof CreateSystemTemplateResponseSchema.infer

export const CreateSystemTemplateRequestSchema = type({
  definition: type(DefinitionDocumentSchema).and(
    type('unknown').describe('The <code>DefinitionDocument</code> used to create the system.'),
  ),
  'compatibleNamespaceVersion?': type(VersionSchema).and(
    type('unknown').describe(
      '<p>The namespace version in which the system is to be created.</p> <p>If no value is specified, the latest version is used by default.</p>',
    ),
  ),
}).configure({ ref: 'CreateSystemTemplateRequest' })

export type CreateSystemTemplateRequest = typeof CreateSystemTemplateRequestSchema.infer

export const DeleteFlowTemplateResponseSchema = type({}).configure({
  ref: 'DeleteFlowTemplateResponse',
})

export type DeleteFlowTemplateResponse = typeof DeleteFlowTemplateResponseSchema.infer

export const DeleteFlowTemplateRequestSchema = type({
  id: type(UrnSchema).and(
    type('unknown').describe(
      '<p>The ID of the workflow to be deleted.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
    ),
  ),
}).configure({ ref: 'DeleteFlowTemplateRequest' })

export type DeleteFlowTemplateRequest = typeof DeleteFlowTemplateRequestSchema.infer

export const ResourceInUseExceptionSchema = type('unknown').configure({
  ref: 'ResourceInUseException',
})

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const NamespaceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'NamespaceName' })

export type NamespaceName = typeof NamespaceNameSchema.infer

export const DeleteNamespaceResponseSchema = type({
  'namespaceArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the namespace to be deleted.'),
  ),
  'namespaceName?': type(NamespaceNameSchema).and(
    type('unknown').describe('The name of the namespace to be deleted.'),
  ),
}).configure({ ref: 'DeleteNamespaceResponse' })

export type DeleteNamespaceResponse = typeof DeleteNamespaceResponseSchema.infer

export const DeleteNamespaceRequestSchema = type({}).configure({ ref: 'DeleteNamespaceRequest' })

export type DeleteNamespaceRequest = typeof DeleteNamespaceRequestSchema.infer

export const DeleteSystemInstanceResponseSchema = type({}).configure({
  ref: 'DeleteSystemInstanceResponse',
})

export type DeleteSystemInstanceResponse = typeof DeleteSystemInstanceResponseSchema.infer

export const DeleteSystemInstanceRequestSchema = type({
  'id?': type(UrnSchema).and(
    type('unknown').describe('The ID of the system instance to be deleted.'),
  ),
}).configure({ ref: 'DeleteSystemInstanceRequest' })

export type DeleteSystemInstanceRequest = typeof DeleteSystemInstanceRequestSchema.infer

export const DeleteSystemTemplateResponseSchema = type({}).configure({
  ref: 'DeleteSystemTemplateResponse',
})

export type DeleteSystemTemplateResponse = typeof DeleteSystemTemplateResponseSchema.infer

export const DeleteSystemTemplateRequestSchema = type({
  id: type(UrnSchema).and(
    type('unknown').describe(
      '<p>The ID of the system to be deleted.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
    ),
  ),
}).configure({ ref: 'DeleteSystemTemplateRequest' })

export type DeleteSystemTemplateRequest = typeof DeleteSystemTemplateRequestSchema.infer

export const GreengrassDeploymentIdSchema = type('string').configure({
  ref: 'GreengrassDeploymentId',
})

export type GreengrassDeploymentId = typeof GreengrassDeploymentIdSchema.infer

export const DeploySystemInstanceResponseSchema = type({
  summary: type(SystemInstanceSummarySchema).and(
    type('unknown').describe(
      'An object that contains summary information about a system instance that was deployed. ',
    ),
  ),
  'greengrassDeploymentId?': type(GreengrassDeploymentIdSchema).and(
    type('unknown').describe(
      'The ID of the Greengrass deployment used to deploy the system instance.',
    ),
  ),
}).configure({ ref: 'DeploySystemInstanceResponse' })

export type DeploySystemInstanceResponse = typeof DeploySystemInstanceResponseSchema.infer

export const DeploySystemInstanceRequestSchema = type({
  'id?': type(UrnSchema).and(
    type('unknown').describe(
      '<p>The ID of the system instance. This value is returned by the <code>CreateSystemInstance</code> action.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:deployment:DEPLOYMENTNAME</code> </p>',
    ),
  ),
}).configure({ ref: 'DeploySystemInstanceRequest' })

export type DeploySystemInstanceRequest = typeof DeploySystemInstanceRequestSchema.infer

export const DeprecateFlowTemplateResponseSchema = type({}).configure({
  ref: 'DeprecateFlowTemplateResponse',
})

export type DeprecateFlowTemplateResponse = typeof DeprecateFlowTemplateResponseSchema.infer

export const DeprecateFlowTemplateRequestSchema = type({
  id: type(UrnSchema).and(
    type('unknown').describe(
      '<p>The ID of the workflow to be deleted.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
    ),
  ),
}).configure({ ref: 'DeprecateFlowTemplateRequest' })

export type DeprecateFlowTemplateRequest = typeof DeprecateFlowTemplateRequestSchema.infer

export const DeprecateSystemTemplateResponseSchema = type({}).configure({
  ref: 'DeprecateSystemTemplateResponse',
})

export type DeprecateSystemTemplateResponse = typeof DeprecateSystemTemplateResponseSchema.infer

export const DeprecateSystemTemplateRequestSchema = type({
  id: type(UrnSchema).and(
    type('unknown').describe(
      '<p>The ID of the system to delete.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
    ),
  ),
}).configure({ ref: 'DeprecateSystemTemplateRequest' })

export type DeprecateSystemTemplateRequest = typeof DeprecateSystemTemplateRequestSchema.infer

export const DescribeNamespaceResponseSchema = type({
  'namespaceArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the namespace.')),
  'namespaceName?': type(NamespaceNameSchema).and(
    type('unknown').describe('The name of the namespace.'),
  ),
  'trackingNamespaceName?': type(NamespaceNameSchema).and(
    type('unknown').describe(
      'The name of the public namespace that the latest namespace version is tracking.',
    ),
  ),
  'trackingNamespaceVersion?': type(VersionSchema).and(
    type('unknown').describe(
      'The version of the public namespace that the latest version is tracking.',
    ),
  ),
  'namespaceVersion?': type(VersionSchema).and(
    type('unknown').describe("The version of the user's namespace to describe."),
  ),
}).configure({ ref: 'DescribeNamespaceResponse' })

export type DescribeNamespaceResponse = typeof DescribeNamespaceResponseSchema.infer

export const DescribeNamespaceRequestSchema = type({
  'namespaceName?': type(NamespaceNameSchema).and(
    type('unknown').describe(
      "The name of the user's namespace. Set this to <code>aws</code> to get the public namespace.",
    ),
  ),
}).configure({ ref: 'DescribeNamespaceRequest' })

export type DescribeNamespaceRequest = typeof DescribeNamespaceRequestSchema.infer

export const DissociateEntityFromThingResponseSchema = type({}).configure({
  ref: 'DissociateEntityFromThingResponse',
})

export type DissociateEntityFromThingResponse = typeof DissociateEntityFromThingResponseSchema.infer

export const EntityTypeSchema = type(
  "'DEVICE' | 'SERVICE' | 'DEVICE_MODEL' | 'CAPABILITY' | 'STATE' | 'ACTION' | 'EVENT' | 'PROPERTY' | 'MAPPING' | 'ENUM'",
).configure({ ref: 'EntityType' })

export type EntityType = typeof EntityTypeSchema.infer

export const DissociateEntityFromThingRequestSchema = type({
  thingName: type(ThingNameSchema).and(
    type('unknown').describe('The name of the thing to disassociate.'),
  ),
  entityType: type(EntityTypeSchema).and(
    type('unknown').describe('The entity type from which to disassociate the thing.'),
  ),
}).configure({ ref: 'DissociateEntityFromThingRequest' })

export type DissociateEntityFromThingRequest = typeof DissociateEntityFromThingRequestSchema.infer

export const EntityDescriptionSchema = type({
  'id?': type(UrnSchema).and(type('unknown').describe('The entity ID.')),
  'arn?': type(ArnSchema).and(type('unknown').describe('The entity ARN.')),
  'type?': type(EntityTypeSchema).and(type('unknown').describe('The entity type.')),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the entity was created.'),
  ),
  'definition?': type(DefinitionDocumentSchema).and(
    type('unknown').describe('The definition document of the entity.'),
  ),
})
  .describe('Describes the properties of an entity.')
  .configure({ ref: 'EntityDescription' })

export type EntityDescription = typeof EntityDescriptionSchema.infer

export const EntityDescriptionsSchema = type(EntityDescriptionSchema)
  .array()
  .configure({ ref: 'EntityDescriptions' })

export type EntityDescriptions = typeof EntityDescriptionsSchema.infer

export const GetEntitiesResponseSchema = type({
  'descriptions?': type(EntityDescriptionsSchema).and(
    type('unknown').describe('An array of descriptions for the specified entities.'),
  ),
}).configure({ ref: 'GetEntitiesResponse' })

export type GetEntitiesResponse = typeof GetEntitiesResponseSchema.infer

export const UrnsSchema = type(type(UrnSchema).array())
  .and(type('0 <= unknown[] <= 25'))
  .configure({ ref: 'Urns' })

export type Urns = typeof UrnsSchema.infer

export const GetEntitiesRequestSchema = type({
  ids: type(UrnsSchema).and(
    type('unknown').describe(
      '<p>An array of entity IDs.</p> <p>The IDs should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:device:DEVICENAME</code> </p>',
    ),
  ),
  'namespaceVersion?': type(VersionSchema).and(
    type('unknown').describe(
      "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
    ),
  ),
}).configure({ ref: 'GetEntitiesRequest' })

export type GetEntitiesRequest = typeof GetEntitiesRequestSchema.infer

export const FlowTemplateDescriptionSchema = type({
  'summary?': type(FlowTemplateSummarySchema).and(
    type('unknown').describe('An object that contains summary information about a workflow.'),
  ),
  'definition?': type(DefinitionDocumentSchema).and(
    type('unknown').describe("A workflow's definition document."),
  ),
  'validatedNamespaceVersion?': type(VersionSchema).and(
    type('unknown').describe(
      "The version of the user's namespace against which the workflow was validated. Use this value in your system instance.",
    ),
  ),
})
  .describe("An object that contains a workflow's definition and summary information.")
  .configure({ ref: 'FlowTemplateDescription' })

export type FlowTemplateDescription = typeof FlowTemplateDescriptionSchema.infer

export const GetFlowTemplateResponseSchema = type({
  'description?': type(FlowTemplateDescriptionSchema).and(
    type('unknown').describe('The object that describes the specified workflow.'),
  ),
}).configure({ ref: 'GetFlowTemplateResponse' })

export type GetFlowTemplateResponse = typeof GetFlowTemplateResponseSchema.infer

export const GetFlowTemplateRequestSchema = type({
  id: type(UrnSchema).and(
    type('unknown').describe(
      '<p>The ID of the workflow.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
    ),
  ),
  'revisionNumber?': type(VersionSchema).and(
    type('unknown').describe('The number of the workflow revision to retrieve.'),
  ),
}).configure({ ref: 'GetFlowTemplateRequest' })

export type GetFlowTemplateRequest = typeof GetFlowTemplateRequestSchema.infer

export const FlowTemplateSummariesSchema = type(FlowTemplateSummarySchema)
  .array()
  .configure({ ref: 'FlowTemplateSummaries' })

export type FlowTemplateSummaries = typeof FlowTemplateSummariesSchema.infer

export const NextTokenSchema = type('string').configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const GetFlowTemplateRevisionsResponseSchema = type({
  'summaries?': type(FlowTemplateSummariesSchema).and(
    type('unknown').describe('An array of objects that provide summary data about each revision.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The string to specify as <code>nextToken</code> when you request the next page of results.',
    ),
  ),
}).configure({ ref: 'GetFlowTemplateRevisionsResponse' })

export type GetFlowTemplateRevisionsResponse = typeof GetFlowTemplateRevisionsResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 250').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const GetFlowTemplateRevisionsRequestSchema = type({
  id: type(UrnSchema).and(
    type('unknown').describe(
      '<p>The ID of the workflow.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The string that specifies the next page of results. Use this when you're paginating results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
}).configure({ ref: 'GetFlowTemplateRevisionsRequest' })

export type GetFlowTemplateRevisionsRequest = typeof GetFlowTemplateRevisionsRequestSchema.infer

export const NamespaceDeletionStatusSchema = type(
  "'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED'",
).configure({ ref: 'NamespaceDeletionStatus' })

export type NamespaceDeletionStatus = typeof NamespaceDeletionStatusSchema.infer

export const NamespaceDeletionStatusErrorCodesSchema = type("'VALIDATION_FAILED'").configure({
  ref: 'NamespaceDeletionStatusErrorCodes',
})

export type NamespaceDeletionStatusErrorCodes = typeof NamespaceDeletionStatusErrorCodesSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const GetNamespaceDeletionStatusResponseSchema = type({
  'namespaceArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the namespace that is being deleted.'),
  ),
  'namespaceName?': type(NamespaceNameSchema).and(
    type('unknown').describe('The name of the namespace that is being deleted.'),
  ),
  'status?': type(NamespaceDeletionStatusSchema).and(
    type('unknown').describe('The status of the deletion request.'),
  ),
  'errorCode?': type(NamespaceDeletionStatusErrorCodesSchema).and(
    type('unknown').describe('An error code returned by the namespace deletion task.'),
  ),
  'errorMessage?': type(StringSchema).and(
    type('unknown').describe('An error code returned by the namespace deletion task.'),
  ),
}).configure({ ref: 'GetNamespaceDeletionStatusResponse' })

export type GetNamespaceDeletionStatusResponse =
  typeof GetNamespaceDeletionStatusResponseSchema.infer

export const GetNamespaceDeletionStatusRequestSchema = type({}).configure({
  ref: 'GetNamespaceDeletionStatusRequest',
})

export type GetNamespaceDeletionStatusRequest = typeof GetNamespaceDeletionStatusRequestSchema.infer

export const DependencyRevisionSchema = type({
  'id?': type(UrnSchema).and(type('unknown').describe('The ID of the workflow or system.')),
  'revisionNumber?': type(VersionSchema).and(
    type('unknown').describe('The revision number of the workflow or system.'),
  ),
})
  .describe(
    'An object that contains the ID and revision number of a workflow or system that is part of a deployment.',
  )
  .configure({ ref: 'DependencyRevision' })

export type DependencyRevision = typeof DependencyRevisionSchema.infer

export const DependencyRevisionsSchema = type(DependencyRevisionSchema)
  .array()
  .configure({ ref: 'DependencyRevisions' })

export type DependencyRevisions = typeof DependencyRevisionsSchema.infer

export const SystemInstanceDescriptionSchema = type({
  'summary?': type(SystemInstanceSummarySchema).and(
    type('unknown').describe(
      'An object that contains summary information about a system instance.',
    ),
  ),
  'definition?': DefinitionDocumentSchema,
  's3BucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe(
      'The Amazon Simple Storage Service bucket where information about a system instance is stored.',
    ),
  ),
  'metricsConfiguration?': MetricsConfigurationSchema,
  'validatedNamespaceVersion?': type(VersionSchema).and(
    type('unknown').describe(
      "The version of the user's namespace against which the system instance was validated.",
    ),
  ),
  'validatedDependencyRevisions?': type(DependencyRevisionsSchema).and(
    type('unknown').describe(
      'A list of objects that contain all of the IDs and revision numbers of workflows and systems that are used in a system instance.',
    ),
  ),
  'flowActionsRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The AWS Identity and Access Management (IAM) role that AWS IoT Things Graph assumes during flow execution in a cloud deployment. This role must have read and write permissionss to AWS Lambda and AWS IoT and to any other AWS services that the flow uses.',
    ),
  ),
})
  .describe('An object that contains a system instance definition and summary information.')
  .configure({ ref: 'SystemInstanceDescription' })

export type SystemInstanceDescription = typeof SystemInstanceDescriptionSchema.infer

export const GetSystemInstanceResponseSchema = type({
  'description?': type(SystemInstanceDescriptionSchema).and(
    type('unknown').describe('An object that describes the system instance.'),
  ),
}).configure({ ref: 'GetSystemInstanceResponse' })

export type GetSystemInstanceResponse = typeof GetSystemInstanceResponseSchema.infer

export const GetSystemInstanceRequestSchema = type({
  id: type(UrnSchema).and(
    type('unknown').describe(
      '<p>The ID of the system deployment instance. This value is returned by <code>CreateSystemInstance</code>.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:deployment:DEPLOYMENTNAME</code> </p>',
    ),
  ),
}).configure({ ref: 'GetSystemInstanceRequest' })

export type GetSystemInstanceRequest = typeof GetSystemInstanceRequestSchema.infer

export const SystemTemplateDescriptionSchema = type({
  'summary?': type(SystemTemplateSummarySchema).and(
    type('unknown').describe('An object that contains summary information about a system.'),
  ),
  'definition?': type(DefinitionDocumentSchema).and(
    type('unknown').describe('The definition document of a system.'),
  ),
  'validatedNamespaceVersion?': type(VersionSchema).and(
    type('unknown').describe(
      'The namespace version against which the system was validated. Use this value in your system instance.',
    ),
  ),
})
  .describe("An object that contains a system's definition document and summary information.")
  .configure({ ref: 'SystemTemplateDescription' })

export type SystemTemplateDescription = typeof SystemTemplateDescriptionSchema.infer

export const GetSystemTemplateResponseSchema = type({
  'description?': type(SystemTemplateDescriptionSchema).and(
    type('unknown').describe('An object that contains summary data about the system.'),
  ),
}).configure({ ref: 'GetSystemTemplateResponse' })

export type GetSystemTemplateResponse = typeof GetSystemTemplateResponseSchema.infer

export const GetSystemTemplateRequestSchema = type({
  id: type(UrnSchema).and(
    type('unknown').describe(
      "<p>The ID of the system to get. This ID must be in the user's namespace.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>",
    ),
  ),
  'revisionNumber?': type(VersionSchema).and(
    type('unknown').describe('The number that specifies the revision of the system to get.'),
  ),
}).configure({ ref: 'GetSystemTemplateRequest' })

export type GetSystemTemplateRequest = typeof GetSystemTemplateRequestSchema.infer

export const SystemTemplateSummariesSchema = type(SystemTemplateSummarySchema)
  .array()
  .configure({ ref: 'SystemTemplateSummaries' })

export type SystemTemplateSummaries = typeof SystemTemplateSummariesSchema.infer

export const GetSystemTemplateRevisionsResponseSchema = type({
  'summaries?': type(SystemTemplateSummariesSchema).and(
    type('unknown').describe(
      'An array of objects that contain summary data about the system template revisions.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The string to specify as <code>nextToken</code> when you request the next page of results. ',
    ),
  ),
}).configure({ ref: 'GetSystemTemplateRevisionsResponse' })

export type GetSystemTemplateRevisionsResponse =
  typeof GetSystemTemplateRevisionsResponseSchema.infer

export const GetSystemTemplateRevisionsRequestSchema = type({
  id: type(UrnSchema).and(
    type('unknown').describe(
      '<p>The ID of the system template.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The string that specifies the next page of results. Use this when you're paginating results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
}).configure({ ref: 'GetSystemTemplateRevisionsRequest' })

export type GetSystemTemplateRevisionsRequest = typeof GetSystemTemplateRevisionsRequestSchema.infer

export const UploadIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .configure({ ref: 'UploadId' })

export type UploadId = typeof UploadIdSchema.infer

export const UploadStatusSchema = type("'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED'").configure({
  ref: 'UploadStatus',
})

export type UploadStatus = typeof UploadStatusSchema.infer

export const StringListSchema = type(StringSchema).array().configure({ ref: 'StringList' })

export type StringList = typeof StringListSchema.infer

export const GetUploadStatusResponseSchema = type({
  uploadId: type(UploadIdSchema).and(type('unknown').describe('The ID of the upload.')),
  uploadStatus: type(UploadStatusSchema).and(
    type('unknown').describe(
      'The status of the upload. The initial status is <code>IN_PROGRESS</code>. The response show all validation failures if the upload fails.',
    ),
  ),
  'namespaceArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the upload.')),
  'namespaceName?': type(NamespaceNameSchema).and(
    type('unknown').describe("The name of the upload's namespace."),
  ),
  'namespaceVersion?': type(VersionSchema).and(
    type('unknown').describe(
      "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
    ),
  ),
  'failureReason?': type(StringListSchema).and(
    type('unknown').describe('The reason for an upload failure.'),
  ),
  createdDate: type(TimestampSchema).and(
    type('unknown').describe('The date at which the upload was created.'),
  ),
}).configure({ ref: 'GetUploadStatusResponse' })

export type GetUploadStatusResponse = typeof GetUploadStatusResponseSchema.infer

export const GetUploadStatusRequestSchema = type({
  uploadId: type(UploadIdSchema).and(
    type('unknown').describe(
      'The ID of the upload. This value is returned by the <code>UploadEntityDefinitions</code> action.',
    ),
  ),
}).configure({ ref: 'GetUploadStatusRequest' })

export type GetUploadStatusRequest = typeof GetUploadStatusRequestSchema.infer

export const FlowExecutionMessageIdSchema = type('string').configure({
  ref: 'FlowExecutionMessageId',
})

export type FlowExecutionMessageId = typeof FlowExecutionMessageIdSchema.infer

export const FlowExecutionEventTypeSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'FlowExecutionEventType' })

export type FlowExecutionEventType = typeof FlowExecutionEventTypeSchema.infer

export const FlowExecutionMessagePayloadSchema = type('string').configure({
  ref: 'FlowExecutionMessagePayload',
})

export type FlowExecutionMessagePayload = typeof FlowExecutionMessagePayloadSchema.infer

export const FlowExecutionMessageSchema = type({
  'messageId?': type(FlowExecutionMessageIdSchema).and(
    type('unknown').describe('The unique identifier of the message.'),
  ),
  'eventType?': type(FlowExecutionEventTypeSchema).and(
    type('unknown').describe('The type of flow event .'),
  ),
  'timestamp?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when the message was last updated.'),
  ),
  'payload?': type(FlowExecutionMessagePayloadSchema).and(
    type('unknown').describe('A string containing information about the flow event.'),
  ),
})
  .describe('An object that contains information about a flow event.')
  .configure({ ref: 'FlowExecutionMessage' })

export type FlowExecutionMessage = typeof FlowExecutionMessageSchema.infer

export const FlowExecutionMessagesSchema = type(FlowExecutionMessageSchema)
  .array()
  .configure({ ref: 'FlowExecutionMessages' })

export type FlowExecutionMessages = typeof FlowExecutionMessagesSchema.infer

export const ListFlowExecutionMessagesResponseSchema = type({
  'messages?': type(FlowExecutionMessagesSchema).and(
    type('unknown').describe(
      'A list of objects that contain information about events in the specified flow execution.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The string to specify as <code>nextToken</code> when you request the next page of results. ',
    ),
  ),
}).configure({ ref: 'ListFlowExecutionMessagesResponse' })

export type ListFlowExecutionMessagesResponse = typeof ListFlowExecutionMessagesResponseSchema.infer

export const FlowExecutionIdSchema = type('string').configure({ ref: 'FlowExecutionId' })

export type FlowExecutionId = typeof FlowExecutionIdSchema.infer

export const ListFlowExecutionMessagesRequestSchema = type({
  flowExecutionId: type(FlowExecutionIdSchema).and(
    type('unknown').describe('The ID of the flow execution.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The string that specifies the next page of results. Use this when you're paginating results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
}).configure({ ref: 'ListFlowExecutionMessagesRequest' })

export type ListFlowExecutionMessagesRequest = typeof ListFlowExecutionMessagesRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'List of tags returned by the <code>ListTagsForResource</code> operation.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token that specifies the next page of results to return.'),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ResourceArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'ResourceArn' })

export type ResourceArn = typeof ResourceArnSchema.infer

export const ListTagsForResourceRequestSchema = type({
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of tags to return.'),
  ),
  resourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource whose tags are to be returned.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token that specifies the next page of results to return.'),
  ),
}).configure({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const SearchEntitiesResponseSchema = type({
  'descriptions?': type(EntityDescriptionsSchema).and(
    type('unknown').describe(
      'An array of descriptions for each entity returned in the search result.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The string to specify as <code>nextToken</code> when you request the next page of results.',
    ),
  ),
}).configure({ ref: 'SearchEntitiesResponse' })

export type SearchEntitiesResponse = typeof SearchEntitiesResponseSchema.infer

export const EntityTypesSchema = type(EntityTypeSchema).array().configure({ ref: 'EntityTypes' })

export type EntityTypes = typeof EntityTypesSchema.infer

export const EntityFilterNameSchema = type(
  "'NAME' | 'NAMESPACE' | 'SEMANTIC_TYPE_PATH' | 'REFERENCED_ENTITY_ID'",
).configure({ ref: 'EntityFilterName' })

export type EntityFilterName = typeof EntityFilterNameSchema.infer

export const EntityFilterValueSchema = type('string').configure({ ref: 'EntityFilterValue' })

export type EntityFilterValue = typeof EntityFilterValueSchema.infer

export const EntityFilterValuesSchema = type(EntityFilterValueSchema)
  .array()
  .configure({ ref: 'EntityFilterValues' })

export type EntityFilterValues = typeof EntityFilterValuesSchema.infer

export const EntityFilterSchema = type({
  'name?': type(EntityFilterNameSchema).and(
    type('unknown').describe(
      'The name of the entity search filter field. <code>REFERENCED_ENTITY_ID</code> filters on entities that are used by the entity in the result set. For example, you can filter on the ID of a property that is used in a state.',
    ),
  ),
  'value?': type(EntityFilterValuesSchema).and(
    type('unknown').describe(
      'An array of string values for the search filter field. Multiple values function as AND criteria in the search.',
    ),
  ),
})
  .describe(
    'An object that filters an entity search. Multiple filters function as OR criteria in the search. For example a search that includes a <code>NAMESPACE</code> and a <code>REFERENCED_ENTITY_ID</code> filter searches for entities in the specified namespace that use the entity specified by the value of <code>REFERENCED_ENTITY_ID</code>.',
  )
  .configure({ ref: 'EntityFilter' })

export type EntityFilter = typeof EntityFilterSchema.infer

export const EntityFiltersSchema = type(EntityFilterSchema)
  .array()
  .configure({ ref: 'EntityFilters' })

export type EntityFilters = typeof EntityFiltersSchema.infer

export const SearchEntitiesRequestSchema = type({
  entityTypes: type(EntityTypesSchema).and(
    type('unknown').describe('The entity types for which to search.'),
  ),
  'filters?': type(EntityFiltersSchema).and(
    type('unknown').describe(
      '<p>Optional filter to apply to the search. Valid filters are <code>NAME</code> <code>NAMESPACE</code>, <code>SEMANTIC_TYPE_PATH</code> and <code>REFERENCED_ENTITY_ID</code>. <code>REFERENCED_ENTITY_ID</code> filters on entities that are used by the entity in the result set. For example, you can filter on the ID of a property that is used in a state.</p> <p>Multiple filters function as OR criteria in the query. Multiple values passed inside the filter function as AND criteria.</p>',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The string that specifies the next page of results. Use this when you're paginating results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
  'namespaceVersion?': type(VersionSchema).and(
    type('unknown').describe(
      "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
    ),
  ),
}).configure({ ref: 'SearchEntitiesRequest' })

export type SearchEntitiesRequest = typeof SearchEntitiesRequestSchema.infer

export const FlowExecutionStatusSchema = type(
  "'RUNNING' | 'ABORTED' | 'SUCCEEDED' | 'FAILED'",
).configure({ ref: 'FlowExecutionStatus' })

export type FlowExecutionStatus = typeof FlowExecutionStatusSchema.infer

export const FlowExecutionSummarySchema = type({
  'flowExecutionId?': type(FlowExecutionIdSchema).and(
    type('unknown').describe('The ID of the flow execution.'),
  ),
  'status?': type(FlowExecutionStatusSchema).and(
    type('unknown').describe('The current status of the flow execution.'),
  ),
  'systemInstanceId?': type(UrnSchema).and(
    type('unknown').describe('The ID of the system instance that contains the flow.'),
  ),
  'flowTemplateId?': type(UrnSchema).and(type('unknown').describe('The ID of the flow.')),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when the flow execution summary was created.'),
  ),
  'updatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when the flow execution summary was last updated.'),
  ),
})
  .describe('An object that contains summary information about a flow execution.')
  .configure({ ref: 'FlowExecutionSummary' })

export type FlowExecutionSummary = typeof FlowExecutionSummarySchema.infer

export const FlowExecutionSummariesSchema = type(FlowExecutionSummarySchema)
  .array()
  .configure({ ref: 'FlowExecutionSummaries' })

export type FlowExecutionSummaries = typeof FlowExecutionSummariesSchema.infer

export const SearchFlowExecutionsResponseSchema = type({
  'summaries?': type(FlowExecutionSummariesSchema).and(
    type('unknown').describe(
      'An array of objects that contain summary information about each workflow execution in the result set.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The string to specify as <code>nextToken</code> when you request the next page of results.',
    ),
  ),
}).configure({ ref: 'SearchFlowExecutionsResponse' })

export type SearchFlowExecutionsResponse = typeof SearchFlowExecutionsResponseSchema.infer

export const SearchFlowExecutionsRequestSchema = type({
  systemInstanceId: type(UrnSchema).and(
    type('unknown').describe('The ID of the system instance that contains the flow.'),
  ),
  'flowExecutionId?': type(FlowExecutionIdSchema).and(
    type('unknown').describe('The ID of a flow execution.'),
  ),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time of the earliest flow execution to return.'),
  ),
  'endTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time of the latest flow execution to return.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The string that specifies the next page of results. Use this when you're paginating results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
}).configure({ ref: 'SearchFlowExecutionsRequest' })

export type SearchFlowExecutionsRequest = typeof SearchFlowExecutionsRequestSchema.infer

export const SearchFlowTemplatesResponseSchema = type({
  'summaries?': type(FlowTemplateSummariesSchema).and(
    type('unknown').describe(
      'An array of objects that contain summary information about each workflow in the result set.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The string to specify as <code>nextToken</code> when you request the next page of results.',
    ),
  ),
}).configure({ ref: 'SearchFlowTemplatesResponse' })

export type SearchFlowTemplatesResponse = typeof SearchFlowTemplatesResponseSchema.infer

export const FlowTemplateFilterNameSchema = type("'DEVICE_MODEL_ID'").configure({
  ref: 'FlowTemplateFilterName',
})

export type FlowTemplateFilterName = typeof FlowTemplateFilterNameSchema.infer

export const FlowTemplateFilterValueSchema = type('string')
  .and(
    /^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}\/[0-9]+\/)*[\p{Alnum}_]+(\/[\p{Alnum}_]+)*):([\p{Alpha}]*):([\p{Alnum}_]+(\/[\p{Alnum}_]+)*)$/u,
  )
  .configure({ ref: 'FlowTemplateFilterValue' })

export type FlowTemplateFilterValue = typeof FlowTemplateFilterValueSchema.infer

export const FlowTemplateFilterValuesSchema = type(FlowTemplateFilterValueSchema)
  .array()
  .configure({ ref: 'FlowTemplateFilterValues' })

export type FlowTemplateFilterValues = typeof FlowTemplateFilterValuesSchema.infer

export const FlowTemplateFilterSchema = type({
  name: type(FlowTemplateFilterNameSchema).and(
    type('unknown').describe('The name of the search filter field.'),
  ),
  value: type(FlowTemplateFilterValuesSchema).and(
    type('unknown').describe(
      'An array of string values for the search filter field. Multiple values function as AND criteria in the search.',
    ),
  ),
})
  .describe('An object that filters a workflow search.')
  .configure({ ref: 'FlowTemplateFilter' })

export type FlowTemplateFilter = typeof FlowTemplateFilterSchema.infer

export const FlowTemplateFiltersSchema = type(FlowTemplateFilterSchema)
  .array()
  .configure({ ref: 'FlowTemplateFilters' })

export type FlowTemplateFilters = typeof FlowTemplateFiltersSchema.infer

export const SearchFlowTemplatesRequestSchema = type({
  'filters?': type(FlowTemplateFiltersSchema).and(
    type('unknown').describe(
      'An array of objects that limit the result set. The only valid filter is <code>DEVICE_MODEL_ID</code>.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The string that specifies the next page of results. Use this when you're paginating results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
}).configure({ ref: 'SearchFlowTemplatesRequest' })

export type SearchFlowTemplatesRequest = typeof SearchFlowTemplatesRequestSchema.infer

export const SystemInstanceSummariesSchema = type(SystemInstanceSummarySchema)
  .array()
  .configure({ ref: 'SystemInstanceSummaries' })

export type SystemInstanceSummaries = typeof SystemInstanceSummariesSchema.infer

export const SearchSystemInstancesResponseSchema = type({
  'summaries?': type(SystemInstanceSummariesSchema).and(
    type('unknown').describe(
      'An array of objects that contain summary data abour the system instances in the result set.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The string to specify as <code>nextToken</code> when you request the next page of results. ',
    ),
  ),
}).configure({ ref: 'SearchSystemInstancesResponse' })

export type SearchSystemInstancesResponse = typeof SearchSystemInstancesResponseSchema.infer

export const SystemInstanceFilterNameSchema = type(
  "'SYSTEM_TEMPLATE_ID' | 'STATUS' | 'GREENGRASS_GROUP_NAME'",
).configure({ ref: 'SystemInstanceFilterName' })

export type SystemInstanceFilterName = typeof SystemInstanceFilterNameSchema.infer

export const SystemInstanceFilterValueSchema = type('string').configure({
  ref: 'SystemInstanceFilterValue',
})

export type SystemInstanceFilterValue = typeof SystemInstanceFilterValueSchema.infer

export const SystemInstanceFilterValuesSchema = type(SystemInstanceFilterValueSchema)
  .array()
  .configure({ ref: 'SystemInstanceFilterValues' })

export type SystemInstanceFilterValues = typeof SystemInstanceFilterValuesSchema.infer

export const SystemInstanceFilterSchema = type({
  'name?': type(SystemInstanceFilterNameSchema).and(
    type('unknown').describe('The name of the search filter field.'),
  ),
  'value?': type(SystemInstanceFilterValuesSchema).and(
    type('unknown').describe(
      'An array of string values for the search filter field. Multiple values function as AND criteria in the search. ',
    ),
  ),
})
  .describe(
    'An object that filters a system instance search. Multiple filters function as OR criteria in the search. For example a search that includes a GREENGRASS_GROUP_NAME and a STATUS filter searches for system instances in the specified Greengrass group that have the specified status.',
  )
  .configure({ ref: 'SystemInstanceFilter' })

export type SystemInstanceFilter = typeof SystemInstanceFilterSchema.infer

export const SystemInstanceFiltersSchema = type(SystemInstanceFilterSchema)
  .array()
  .configure({ ref: 'SystemInstanceFilters' })

export type SystemInstanceFilters = typeof SystemInstanceFiltersSchema.infer

export const SearchSystemInstancesRequestSchema = type({
  'filters?': type(SystemInstanceFiltersSchema).and(
    type('unknown').describe(
      '<p>Optional filter to apply to the search. Valid filters are <code>SYSTEM_TEMPLATE_ID</code>, <code>STATUS</code>, and <code>GREENGRASS_GROUP_NAME</code>.</p> <p>Multiple filters function as OR criteria in the query. Multiple values passed inside the filter function as AND criteria.</p>',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The string that specifies the next page of results. Use this when you're paginating results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
}).configure({ ref: 'SearchSystemInstancesRequest' })

export type SearchSystemInstancesRequest = typeof SearchSystemInstancesRequestSchema.infer

export const SearchSystemTemplatesResponseSchema = type({
  'summaries?': type(SystemTemplateSummariesSchema).and(
    type('unknown').describe(
      'An array of objects that contain summary information about each system deployment in the result set.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The string to specify as <code>nextToken</code> when you request the next page of results.',
    ),
  ),
}).configure({ ref: 'SearchSystemTemplatesResponse' })

export type SearchSystemTemplatesResponse = typeof SearchSystemTemplatesResponseSchema.infer

export const SystemTemplateFilterNameSchema = type("'FLOW_TEMPLATE_ID'").configure({
  ref: 'SystemTemplateFilterName',
})

export type SystemTemplateFilterName = typeof SystemTemplateFilterNameSchema.infer

export const SystemTemplateFilterValueSchema = type('string')
  .and(
    /^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}\/[0-9]+\/)*[\p{Alnum}_]+(\/[\p{Alnum}_]+)*):([\p{Alpha}]*):([\p{Alnum}_]+(\/[\p{Alnum}_]+)*)$/u,
  )
  .configure({ ref: 'SystemTemplateFilterValue' })

export type SystemTemplateFilterValue = typeof SystemTemplateFilterValueSchema.infer

export const SystemTemplateFilterValuesSchema = type(SystemTemplateFilterValueSchema)
  .array()
  .configure({ ref: 'SystemTemplateFilterValues' })

export type SystemTemplateFilterValues = typeof SystemTemplateFilterValuesSchema.infer

export const SystemTemplateFilterSchema = type({
  name: type(SystemTemplateFilterNameSchema).and(
    type('unknown').describe('The name of the system search filter field.'),
  ),
  value: type(SystemTemplateFilterValuesSchema).and(
    type('unknown').describe(
      'An array of string values for the search filter field. Multiple values function as AND criteria in the search.',
    ),
  ),
})
  .describe('An object that filters a system search.')
  .configure({ ref: 'SystemTemplateFilter' })

export type SystemTemplateFilter = typeof SystemTemplateFilterSchema.infer

export const SystemTemplateFiltersSchema = type(SystemTemplateFilterSchema)
  .array()
  .configure({ ref: 'SystemTemplateFilters' })

export type SystemTemplateFilters = typeof SystemTemplateFiltersSchema.infer

export const SearchSystemTemplatesRequestSchema = type({
  'filters?': type(SystemTemplateFiltersSchema).and(
    type('unknown').describe(
      'An array of filters that limit the result set. The only valid filter is <code>FLOW_TEMPLATE_ID</code>.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The string that specifies the next page of results. Use this when you're paginating results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
}).configure({ ref: 'SearchSystemTemplatesRequest' })

export type SearchSystemTemplatesRequest = typeof SearchSystemTemplatesRequestSchema.infer

export const ThingArnSchema = type('string').configure({ ref: 'ThingArn' })

export type ThingArn = typeof ThingArnSchema.infer

export const ThingSchema = type({
  'thingArn?': type(ThingArnSchema).and(type('unknown').describe('The ARN of the thing.')),
  'thingName?': type(ThingNameSchema).and(type('unknown').describe('The name of the thing.')),
})
  .describe('An AWS IoT thing.')
  .configure({ ref: 'Thing' })

export type Thing = typeof ThingSchema.infer

export const ThingsSchema = type(ThingSchema).array().configure({ ref: 'Things' })

export type Things = typeof ThingsSchema.infer

export const SearchThingsResponseSchema = type({
  'things?': type(ThingsSchema).and(
    type('unknown').describe('An array of things in the result set.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The string to specify as <code>nextToken</code> when you request the next page of results.',
    ),
  ),
}).configure({ ref: 'SearchThingsResponse' })

export type SearchThingsResponse = typeof SearchThingsResponseSchema.infer

export const SearchThingsRequestSchema = type({
  entityId: type(UrnSchema).and(
    type('unknown').describe(
      '<p>The ID of the entity to which the things are associated.</p> <p>The IDs should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:device:DEVICENAME</code> </p>',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The string that specifies the next page of results. Use this when you're paginating results.",
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
  'namespaceVersion?': type(VersionSchema).and(
    type('unknown').describe(
      "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
    ),
  ),
}).configure({ ref: 'SearchThingsRequest' })

export type SearchThingsRequest = typeof SearchThingsRequestSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  resourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource whose tags are returned.',
    ),
  ),
  tags: type(TagListSchema).and(
    type('unknown').describe('A list of tags to add to the resource.&gt;'),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UndeploySystemInstanceResponseSchema = type({
  'summary?': type(SystemInstanceSummarySchema).and(
    type('unknown').describe(
      'An object that contains summary information about the system instance that was removed from its target.',
    ),
  ),
}).configure({ ref: 'UndeploySystemInstanceResponse' })

export type UndeploySystemInstanceResponse = typeof UndeploySystemInstanceResponseSchema.infer

export const UndeploySystemInstanceRequestSchema = type({
  'id?': type(UrnSchema).and(
    type('unknown').describe('The ID of the system instance to remove from its target.'),
  ),
}).configure({ ref: 'UndeploySystemInstanceRequest' })

export type UndeploySystemInstanceRequest = typeof UndeploySystemInstanceRequestSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  resourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource whose tags are to be removed.',
    ),
  ),
  tagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      '<p>A list of tag key names to remove from the resource. You don\'t specify the value. Both the key and its associated value are removed. </p> <p>This parameter to the API requires a JSON text string argument. For information on how to format a JSON parameter for the various command line tool environments, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters.html#cli-using-param-json">Using JSON for Parameters</a> in the <i>AWS CLI User Guide</i>. </p>',
    ),
  ),
}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateFlowTemplateResponseSchema = type({
  'summary?': type(FlowTemplateSummarySchema).and(
    type('unknown').describe(
      'An object containing summary information about the updated workflow.',
    ),
  ),
}).configure({ ref: 'UpdateFlowTemplateResponse' })

export type UpdateFlowTemplateResponse = typeof UpdateFlowTemplateResponseSchema.infer

export const UpdateFlowTemplateRequestSchema = type({
  id: type(UrnSchema).and(
    type('unknown').describe(
      '<p>The ID of the workflow to be updated.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
    ),
  ),
  definition: type(DefinitionDocumentSchema).and(
    type('unknown').describe(
      'The <code>DefinitionDocument</code> that contains the updated workflow definition.',
    ),
  ),
  'compatibleNamespaceVersion?': type(VersionSchema).and(
    type('unknown').describe(
      "<p>The version of the user's namespace.</p> <p>If no value is specified, the latest version is used by default. Use the <code>GetFlowTemplateRevisions</code> if you want to find earlier revisions of the flow to update.</p>",
    ),
  ),
}).configure({ ref: 'UpdateFlowTemplateRequest' })

export type UpdateFlowTemplateRequest = typeof UpdateFlowTemplateRequestSchema.infer

export const UpdateSystemTemplateResponseSchema = type({
  'summary?': type(SystemTemplateSummarySchema).and(
    type('unknown').describe('An object containing summary information about the updated system.'),
  ),
}).configure({ ref: 'UpdateSystemTemplateResponse' })

export type UpdateSystemTemplateResponse = typeof UpdateSystemTemplateResponseSchema.infer

export const UpdateSystemTemplateRequestSchema = type({
  id: type(UrnSchema).and(
    type('unknown').describe(
      '<p>The ID of the system to be updated.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
    ),
  ),
  definition: type(DefinitionDocumentSchema).and(
    type('unknown').describe(
      'The <code>DefinitionDocument</code> that contains the updated system definition.',
    ),
  ),
  'compatibleNamespaceVersion?': type(VersionSchema).and(
    type('unknown').describe(
      "<p>The version of the user's namespace. Defaults to the latest version of the user's namespace.</p> <p>If no value is specified, the latest version is used by default.</p>",
    ),
  ),
}).configure({ ref: 'UpdateSystemTemplateRequest' })

export type UpdateSystemTemplateRequest = typeof UpdateSystemTemplateRequestSchema.infer

export const UploadEntityDefinitionsResponseSchema = type({
  uploadId: type(UploadIdSchema).and(
    type('unknown').describe(
      'The ID that specifies the upload action. You can use this to track the status of the upload.',
    ),
  ),
}).configure({ ref: 'UploadEntityDefinitionsResponse' })

export type UploadEntityDefinitionsResponse = typeof UploadEntityDefinitionsResponseSchema.infer

export const SyncWithPublicNamespaceSchema = type('boolean').configure({
  ref: 'SyncWithPublicNamespace',
})

export type SyncWithPublicNamespace = typeof SyncWithPublicNamespaceSchema.infer

export const DeprecateExistingEntitiesSchema = type('boolean').configure({
  ref: 'DeprecateExistingEntities',
})

export type DeprecateExistingEntities = typeof DeprecateExistingEntitiesSchema.infer

export const UploadEntityDefinitionsRequestSchema = type({
  'document?': type(DefinitionDocumentSchema).and(
    type('unknown').describe(
      'The <code>DefinitionDocument</code> that defines the updated entities.',
    ),
  ),
  'syncWithPublicNamespace?': type(SyncWithPublicNamespaceSchema).and(
    type('unknown').describe(
      'A Boolean that specifies whether to synchronize with the latest version of the public namespace. If set to <code>true</code>, the upload will create a new namespace version.',
    ),
  ),
  'deprecateExistingEntities?': type(DeprecateExistingEntitiesSchema).and(
    type('unknown').describe(
      'A Boolean that specifies whether to deprecate all entities in the latest version before uploading the new <code>DefinitionDocument</code>. If set to <code>true</code>, the upload will create a new namespace version.',
    ),
  ),
}).configure({ ref: 'UploadEntityDefinitionsRequest' })

export type UploadEntityDefinitionsRequest = typeof UploadEntityDefinitionsRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
