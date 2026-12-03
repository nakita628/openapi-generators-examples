import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AssociateEntityToThingResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateEntityToThingResponse' }),
)

export type AssociateEntityToThingResponse = v.InferOutput<
  typeof AssociateEntityToThingResponseSchema
>

export const ThingNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'ThingName' }),
)

export type ThingName = v.InferOutput<typeof ThingNameSchema>

export const UrnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}\/[0-9]+\/)*[\p{Alnum}_]+(\/[\p{Alnum}_]+)*):([\p{Alpha}]*):([\p{Alnum}_]+(\/[\p{Alnum}_]+)*)$/u,
    ),
    v.maxCodePoints(160),
  ),
  v.metadata({ ref: 'Urn' }),
)

export type Urn = v.InferOutput<typeof UrnSchema>

export const VersionSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Version' }))

export type Version = v.InferOutput<typeof VersionSchema>

export const AssociateEntityToThingRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AssociateEntityToThingRequest' }),
)

export type AssociateEntityToThingRequest = v.InferOutput<
  typeof AssociateEntityToThingRequestSchema
>

export const InvalidRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRequestException' }),
)

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InternalFailureExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalFailureException' }),
)

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ArnSchema = v.pipe(v.string(), v.metadata({ ref: 'Arn' }))

export type Arn = v.InferOutput<typeof ArnSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const FlowTemplateSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FlowTemplateSummary' }),
)

export type FlowTemplateSummary = v.InferOutput<typeof FlowTemplateSummarySchema>

export const CreateFlowTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      summary: v.intersect([
        FlowTemplateSummarySchema,
        v.pipe(v.any(), v.description('The summary object that describes the created workflow.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateFlowTemplateResponse' }),
)

export type CreateFlowTemplateResponse = v.InferOutput<typeof CreateFlowTemplateResponseSchema>

export const DefinitionLanguageSchema = v.pipe(
  v.literal('GRAPHQL'),
  v.metadata({ ref: 'DefinitionLanguage' }),
)

export type DefinitionLanguage = v.InferOutput<typeof DefinitionLanguageSchema>

export const DefinitionTextSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1048576)),
  v.metadata({ ref: 'DefinitionText' }),
)

export type DefinitionText = v.InferOutput<typeof DefinitionTextSchema>

export const DefinitionDocumentSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DefinitionDocument' }),
)

export type DefinitionDocument = v.InferOutput<typeof DefinitionDocumentSchema>

export const CreateFlowTemplateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateFlowTemplateRequest' }),
)

export type CreateFlowTemplateRequest = v.InferOutput<typeof CreateFlowTemplateRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceAlreadyExistsException' }),
)

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const SystemInstanceDeploymentStatusSchema = v.pipe(
  v.picklist([
    'NOT_DEPLOYED',
    'BOOTSTRAP',
    'DEPLOY_IN_PROGRESS',
    'DEPLOYED_IN_TARGET',
    'UNDEPLOY_IN_PROGRESS',
    'FAILED',
    'PENDING_DELETE',
    'DELETED_IN_TARGET',
  ]),
  v.metadata({ ref: 'SystemInstanceDeploymentStatus' }),
)

export type SystemInstanceDeploymentStatus = v.InferOutput<
  typeof SystemInstanceDeploymentStatusSchema
>

export const DeploymentTargetSchema = v.pipe(
  v.picklist(['GREENGRASS', 'CLOUD']),
  v.metadata({ ref: 'DeploymentTarget' }),
)

export type DeploymentTarget = v.InferOutput<typeof DeploymentTargetSchema>

export const GroupNameSchema = v.pipe(v.string(), v.metadata({ ref: 'GroupName' }))

export type GroupName = v.InferOutput<typeof GroupNameSchema>

export const GreengrassGroupIdSchema = v.pipe(v.string(), v.metadata({ ref: 'GreengrassGroupId' }))

export type GreengrassGroupId = v.InferOutput<typeof GreengrassGroupIdSchema>

export const GreengrassGroupVersionIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'GreengrassGroupVersionId' }),
)

export type GreengrassGroupVersionId = v.InferOutput<typeof GreengrassGroupVersionIdSchema>

export const SystemInstanceSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SystemInstanceSummary' }),
)

export type SystemInstanceSummary = v.InferOutput<typeof SystemInstanceSummarySchema>

export const CreateSystemInstanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      summary: v.intersect([
        SystemInstanceSummarySchema,
        v.pipe(
          v.any(),
          v.description('The summary object that describes the new system instance.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSystemInstanceResponse' }),
)

export type CreateSystemInstanceResponse = v.InferOutput<typeof CreateSystemInstanceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const S3BucketNameSchema = v.pipe(v.string(), v.metadata({ ref: 'S3BucketName' }))

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const EnabledSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Enabled' }))

export type Enabled = v.InferOutput<typeof EnabledSchema>

export const RoleArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
  v.metadata({ ref: 'RoleArn' }),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const MetricsConfigurationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MetricsConfiguration' }),
)

export type MetricsConfiguration = v.InferOutput<typeof MetricsConfigurationSchema>

export const CreateSystemInstanceRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateSystemInstanceRequest' }),
)

export type CreateSystemInstanceRequest = v.InferOutput<typeof CreateSystemInstanceRequestSchema>

export const SystemTemplateSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SystemTemplateSummary' }),
)

export type SystemTemplateSummary = v.InferOutput<typeof SystemTemplateSummarySchema>

export const CreateSystemTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      summary: v.intersect([
        SystemTemplateSummarySchema,
        v.pipe(v.any(), v.description('The summary object that describes the created system.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSystemTemplateResponse' }),
)

export type CreateSystemTemplateResponse = v.InferOutput<typeof CreateSystemTemplateResponseSchema>

export const CreateSystemTemplateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateSystemTemplateRequest' }),
)

export type CreateSystemTemplateRequest = v.InferOutput<typeof CreateSystemTemplateRequestSchema>

export const DeleteFlowTemplateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFlowTemplateResponse' }),
)

export type DeleteFlowTemplateResponse = v.InferOutput<typeof DeleteFlowTemplateResponseSchema>

export const DeleteFlowTemplateRequestSchema = v.pipe(
  v.object({
    id: v.intersect([
      UrnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the workflow to be deleted.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteFlowTemplateRequest' }),
)

export type DeleteFlowTemplateRequest = v.InferOutput<typeof DeleteFlowTemplateRequestSchema>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const NamespaceNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(128)),
  v.metadata({ ref: 'NamespaceName' }),
)

export type NamespaceName = v.InferOutput<typeof NamespaceNameSchema>

export const DeleteNamespaceResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DeleteNamespaceResponse' }),
)

export type DeleteNamespaceResponse = v.InferOutput<typeof DeleteNamespaceResponseSchema>

export const DeleteNamespaceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteNamespaceRequest' }),
)

export type DeleteNamespaceRequest = v.InferOutput<typeof DeleteNamespaceRequestSchema>

export const DeleteSystemInstanceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSystemInstanceResponse' }),
)

export type DeleteSystemInstanceResponse = v.InferOutput<typeof DeleteSystemInstanceResponseSchema>

export const DeleteSystemInstanceRequestSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        UrnSchema,
        v.pipe(v.any(), v.description('The ID of the system instance to be deleted.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteSystemInstanceRequest' }),
)

export type DeleteSystemInstanceRequest = v.InferOutput<typeof DeleteSystemInstanceRequestSchema>

export const DeleteSystemTemplateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSystemTemplateResponse' }),
)

export type DeleteSystemTemplateResponse = v.InferOutput<typeof DeleteSystemTemplateResponseSchema>

export const DeleteSystemTemplateRequestSchema = v.pipe(
  v.object({
    id: v.intersect([
      UrnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the system to be deleted.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteSystemTemplateRequest' }),
)

export type DeleteSystemTemplateRequest = v.InferOutput<typeof DeleteSystemTemplateRequestSchema>

export const GreengrassDeploymentIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'GreengrassDeploymentId' }),
)

export type GreengrassDeploymentId = v.InferOutput<typeof GreengrassDeploymentIdSchema>

export const DeploySystemInstanceResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DeploySystemInstanceResponse' }),
)

export type DeploySystemInstanceResponse = v.InferOutput<typeof DeploySystemInstanceResponseSchema>

export const DeploySystemInstanceRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DeploySystemInstanceRequest' }),
)

export type DeploySystemInstanceRequest = v.InferOutput<typeof DeploySystemInstanceRequestSchema>

export const DeprecateFlowTemplateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeprecateFlowTemplateResponse' }),
)

export type DeprecateFlowTemplateResponse = v.InferOutput<
  typeof DeprecateFlowTemplateResponseSchema
>

export const DeprecateFlowTemplateRequestSchema = v.pipe(
  v.object({
    id: v.intersect([
      UrnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the workflow to be deleted.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeprecateFlowTemplateRequest' }),
)

export type DeprecateFlowTemplateRequest = v.InferOutput<typeof DeprecateFlowTemplateRequestSchema>

export const DeprecateSystemTemplateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeprecateSystemTemplateResponse' }),
)

export type DeprecateSystemTemplateResponse = v.InferOutput<
  typeof DeprecateSystemTemplateResponseSchema
>

export const DeprecateSystemTemplateRequestSchema = v.pipe(
  v.object({
    id: v.intersect([
      UrnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the system to delete.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeprecateSystemTemplateRequest' }),
)

export type DeprecateSystemTemplateRequest = v.InferOutput<
  typeof DeprecateSystemTemplateRequestSchema
>

export const DescribeNamespaceResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeNamespaceResponse' }),
)

export type DescribeNamespaceResponse = v.InferOutput<typeof DescribeNamespaceResponseSchema>

export const DescribeNamespaceRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeNamespaceRequest' }),
)

export type DescribeNamespaceRequest = v.InferOutput<typeof DescribeNamespaceRequestSchema>

export const DissociateEntityFromThingResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DissociateEntityFromThingResponse' }),
)

export type DissociateEntityFromThingResponse = v.InferOutput<
  typeof DissociateEntityFromThingResponseSchema
>

export const EntityTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'EntityType' }),
)

export type EntityType = v.InferOutput<typeof EntityTypeSchema>

export const DissociateEntityFromThingRequestSchema = v.pipe(
  v.object({
    thingName: v.intersect([
      ThingNameSchema,
      v.pipe(v.any(), v.description('The name of the thing to disassociate.')),
    ]),
    entityType: v.intersect([
      EntityTypeSchema,
      v.pipe(v.any(), v.description('The entity type from which to disassociate the thing.')),
    ]),
  }),
  v.metadata({ ref: 'DissociateEntityFromThingRequest' }),
)

export type DissociateEntityFromThingRequest = v.InferOutput<
  typeof DissociateEntityFromThingRequestSchema
>

export const EntityDescriptionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EntityDescription' }),
)

export type EntityDescription = v.InferOutput<typeof EntityDescriptionSchema>

export const EntityDescriptionsSchema = v.pipe(
  v.array(EntityDescriptionSchema),
  v.metadata({ ref: 'EntityDescriptions' }),
)

export type EntityDescriptions = v.InferOutput<typeof EntityDescriptionsSchema>

export const GetEntitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      descriptions: v.intersect([
        EntityDescriptionsSchema,
        v.pipe(v.any(), v.description('An array of descriptions for the specified entities.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetEntitiesResponse' }),
)

export type GetEntitiesResponse = v.InferOutput<typeof GetEntitiesResponseSchema>

export const UrnsSchema = v.pipe(
  v.pipe(v.array(UrnSchema), v.minLength(0), v.maxLength(25)),
  v.metadata({ ref: 'Urns' }),
)

export type Urns = v.InferOutput<typeof UrnsSchema>

export const GetEntitiesRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetEntitiesRequest' }),
)

export type GetEntitiesRequest = v.InferOutput<typeof GetEntitiesRequestSchema>

export const FlowTemplateDescriptionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FlowTemplateDescription' }),
)

export type FlowTemplateDescription = v.InferOutput<typeof FlowTemplateDescriptionSchema>

export const GetFlowTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      description: v.intersect([
        FlowTemplateDescriptionSchema,
        v.pipe(v.any(), v.description('The object that describes the specified workflow.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetFlowTemplateResponse' }),
)

export type GetFlowTemplateResponse = v.InferOutput<typeof GetFlowTemplateResponseSchema>

export const GetFlowTemplateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetFlowTemplateRequest' }),
)

export type GetFlowTemplateRequest = v.InferOutput<typeof GetFlowTemplateRequestSchema>

export const FlowTemplateSummariesSchema = v.pipe(
  v.array(FlowTemplateSummarySchema),
  v.metadata({ ref: 'FlowTemplateSummaries' }),
)

export type FlowTemplateSummaries = v.InferOutput<typeof FlowTemplateSummariesSchema>

export const NextTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'NextToken' }))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const GetFlowTemplateRevisionsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetFlowTemplateRevisionsResponse' }),
)

export type GetFlowTemplateRevisionsResponse = v.InferOutput<
  typeof GetFlowTemplateRevisionsResponseSchema
>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const GetFlowTemplateRevisionsRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetFlowTemplateRevisionsRequest' }),
)

export type GetFlowTemplateRevisionsRequest = v.InferOutput<
  typeof GetFlowTemplateRevisionsRequestSchema
>

export const NamespaceDeletionStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'SUCCEEDED', 'FAILED']),
  v.metadata({ ref: 'NamespaceDeletionStatus' }),
)

export type NamespaceDeletionStatus = v.InferOutput<typeof NamespaceDeletionStatusSchema>

export const NamespaceDeletionStatusErrorCodesSchema = v.pipe(
  v.literal('VALIDATION_FAILED'),
  v.metadata({ ref: 'NamespaceDeletionStatusErrorCodes' }),
)

export type NamespaceDeletionStatusErrorCodes = v.InferOutput<
  typeof NamespaceDeletionStatusErrorCodesSchema
>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const GetNamespaceDeletionStatusResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetNamespaceDeletionStatusResponse' }),
)

export type GetNamespaceDeletionStatusResponse = v.InferOutput<
  typeof GetNamespaceDeletionStatusResponseSchema
>

export const GetNamespaceDeletionStatusRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetNamespaceDeletionStatusRequest' }),
)

export type GetNamespaceDeletionStatusRequest = v.InferOutput<
  typeof GetNamespaceDeletionStatusRequestSchema
>

export const DependencyRevisionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DependencyRevision' }),
)

export type DependencyRevision = v.InferOutput<typeof DependencyRevisionSchema>

export const DependencyRevisionsSchema = v.pipe(
  v.array(DependencyRevisionSchema),
  v.metadata({ ref: 'DependencyRevisions' }),
)

export type DependencyRevisions = v.InferOutput<typeof DependencyRevisionsSchema>

export const SystemInstanceDescriptionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SystemInstanceDescription' }),
)

export type SystemInstanceDescription = v.InferOutput<typeof SystemInstanceDescriptionSchema>

export const GetSystemInstanceResponseSchema = v.pipe(
  v.partial(
    v.object({
      description: v.intersect([
        SystemInstanceDescriptionSchema,
        v.pipe(v.any(), v.description('An object that describes the system instance.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSystemInstanceResponse' }),
)

export type GetSystemInstanceResponse = v.InferOutput<typeof GetSystemInstanceResponseSchema>

export const GetSystemInstanceRequestSchema = v.pipe(
  v.object({
    id: v.intersect([
      UrnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the system deployment instance. This value is returned by <code>CreateSystemInstance</code>.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:deployment:DEPLOYMENTNAME</code> </p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetSystemInstanceRequest' }),
)

export type GetSystemInstanceRequest = v.InferOutput<typeof GetSystemInstanceRequestSchema>

export const SystemTemplateDescriptionSchema = v.pipe(
  v.pipe(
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
    v.description(
      "An object that contains a system's definition document and summary information.",
    ),
  ),
  v.metadata({ ref: 'SystemTemplateDescription' }),
)

export type SystemTemplateDescription = v.InferOutput<typeof SystemTemplateDescriptionSchema>

export const GetSystemTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      description: v.intersect([
        SystemTemplateDescriptionSchema,
        v.pipe(v.any(), v.description('An object that contains summary data about the system.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSystemTemplateResponse' }),
)

export type GetSystemTemplateResponse = v.InferOutput<typeof GetSystemTemplateResponseSchema>

export const GetSystemTemplateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetSystemTemplateRequest' }),
)

export type GetSystemTemplateRequest = v.InferOutput<typeof GetSystemTemplateRequestSchema>

export const SystemTemplateSummariesSchema = v.pipe(
  v.array(SystemTemplateSummarySchema),
  v.metadata({ ref: 'SystemTemplateSummaries' }),
)

export type SystemTemplateSummaries = v.InferOutput<typeof SystemTemplateSummariesSchema>

export const GetSystemTemplateRevisionsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetSystemTemplateRevisionsResponse' }),
)

export type GetSystemTemplateRevisionsResponse = v.InferOutput<
  typeof GetSystemTemplateRevisionsResponseSchema
>

export const GetSystemTemplateRevisionsRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GetSystemTemplateRevisionsRequest' }),
)

export type GetSystemTemplateRevisionsRequest = v.InferOutput<
  typeof GetSystemTemplateRevisionsRequestSchema
>

export const UploadIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
  v.metadata({ ref: 'UploadId' }),
)

export type UploadId = v.InferOutput<typeof UploadIdSchema>

export const UploadStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'SUCCEEDED', 'FAILED']),
  v.metadata({ ref: 'UploadStatus' }),
)

export type UploadStatus = v.InferOutput<typeof UploadStatusSchema>

export const StringListSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'StringList' }))

export type StringList = v.InferOutput<typeof StringListSchema>

export const GetUploadStatusResponseSchema = v.pipe(
  v.object({
    uploadId: v.intersect([
      UploadIdSchema,
      v.pipe(v.any(), v.description('The ID of the upload.')),
    ]),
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
  }),
  v.metadata({ ref: 'GetUploadStatusResponse' }),
)

export type GetUploadStatusResponse = v.InferOutput<typeof GetUploadStatusResponseSchema>

export const GetUploadStatusRequestSchema = v.pipe(
  v.object({
    uploadId: v.intersect([
      UploadIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the upload. This value is returned by the <code>UploadEntityDefinitions</code> action.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetUploadStatusRequest' }),
)

export type GetUploadStatusRequest = v.InferOutput<typeof GetUploadStatusRequestSchema>

export const FlowExecutionMessageIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'FlowExecutionMessageId' }),
)

export type FlowExecutionMessageId = v.InferOutput<typeof FlowExecutionMessageIdSchema>

export const FlowExecutionEventTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'FlowExecutionEventType' }),
)

export type FlowExecutionEventType = v.InferOutput<typeof FlowExecutionEventTypeSchema>

export const FlowExecutionMessagePayloadSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'FlowExecutionMessagePayload' }),
)

export type FlowExecutionMessagePayload = v.InferOutput<typeof FlowExecutionMessagePayloadSchema>

export const FlowExecutionMessageSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FlowExecutionMessage' }),
)

export type FlowExecutionMessage = v.InferOutput<typeof FlowExecutionMessageSchema>

export const FlowExecutionMessagesSchema = v.pipe(
  v.array(FlowExecutionMessageSchema),
  v.metadata({ ref: 'FlowExecutionMessages' }),
)

export type FlowExecutionMessages = v.InferOutput<typeof FlowExecutionMessagesSchema>

export const ListFlowExecutionMessagesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListFlowExecutionMessagesResponse' }),
)

export type ListFlowExecutionMessagesResponse = v.InferOutput<
  typeof ListFlowExecutionMessagesResponseSchema
>

export const FlowExecutionIdSchema = v.pipe(v.string(), v.metadata({ ref: 'FlowExecutionId' }))

export type FlowExecutionId = v.InferOutput<typeof FlowExecutionIdSchema>

export const ListFlowExecutionMessagesRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ListFlowExecutionMessagesRequest' }),
)

export type ListFlowExecutionMessagesRequest = v.InferOutput<
  typeof ListFlowExecutionMessagesRequestSchema
>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ResourceArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ResourceArn' }),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const SearchEntitiesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchEntitiesResponse' }),
)

export type SearchEntitiesResponse = v.InferOutput<typeof SearchEntitiesResponseSchema>

export const EntityTypesSchema = v.pipe(
  v.array(EntityTypeSchema),
  v.metadata({ ref: 'EntityTypes' }),
)

export type EntityTypes = v.InferOutput<typeof EntityTypesSchema>

export const EntityFilterNameSchema = v.pipe(
  v.picklist(['NAME', 'NAMESPACE', 'SEMANTIC_TYPE_PATH', 'REFERENCED_ENTITY_ID']),
  v.metadata({ ref: 'EntityFilterName' }),
)

export type EntityFilterName = v.InferOutput<typeof EntityFilterNameSchema>

export const EntityFilterValueSchema = v.pipe(v.string(), v.metadata({ ref: 'EntityFilterValue' }))

export type EntityFilterValue = v.InferOutput<typeof EntityFilterValueSchema>

export const EntityFilterValuesSchema = v.pipe(
  v.array(EntityFilterValueSchema),
  v.metadata({ ref: 'EntityFilterValues' }),
)

export type EntityFilterValues = v.InferOutput<typeof EntityFilterValuesSchema>

export const EntityFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EntityFilter' }),
)

export type EntityFilter = v.InferOutput<typeof EntityFilterSchema>

export const EntityFiltersSchema = v.pipe(
  v.array(EntityFilterSchema),
  v.metadata({ ref: 'EntityFilters' }),
)

export type EntityFilters = v.InferOutput<typeof EntityFiltersSchema>

export const SearchEntitiesRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SearchEntitiesRequest' }),
)

export type SearchEntitiesRequest = v.InferOutput<typeof SearchEntitiesRequestSchema>

export const FlowExecutionStatusSchema = v.pipe(
  v.picklist(['RUNNING', 'ABORTED', 'SUCCEEDED', 'FAILED']),
  v.metadata({ ref: 'FlowExecutionStatus' }),
)

export type FlowExecutionStatus = v.InferOutput<typeof FlowExecutionStatusSchema>

export const FlowExecutionSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FlowExecutionSummary' }),
)

export type FlowExecutionSummary = v.InferOutput<typeof FlowExecutionSummarySchema>

export const FlowExecutionSummariesSchema = v.pipe(
  v.array(FlowExecutionSummarySchema),
  v.metadata({ ref: 'FlowExecutionSummaries' }),
)

export type FlowExecutionSummaries = v.InferOutput<typeof FlowExecutionSummariesSchema>

export const SearchFlowExecutionsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchFlowExecutionsResponse' }),
)

export type SearchFlowExecutionsResponse = v.InferOutput<typeof SearchFlowExecutionsResponseSchema>

export const SearchFlowExecutionsRequestSchema = v.pipe(
  v.object({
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
        v.pipe(
          v.any(),
          v.description('The date and time of the earliest flow execution to return.'),
        ),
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
  }),
  v.metadata({ ref: 'SearchFlowExecutionsRequest' }),
)

export type SearchFlowExecutionsRequest = v.InferOutput<typeof SearchFlowExecutionsRequestSchema>

export const SearchFlowTemplatesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchFlowTemplatesResponse' }),
)

export type SearchFlowTemplatesResponse = v.InferOutput<typeof SearchFlowTemplatesResponseSchema>

export const FlowTemplateFilterNameSchema = v.pipe(
  v.literal('DEVICE_MODEL_ID'),
  v.metadata({ ref: 'FlowTemplateFilterName' }),
)

export type FlowTemplateFilterName = v.InferOutput<typeof FlowTemplateFilterNameSchema>

export const FlowTemplateFilterValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}\/[0-9]+\/)*[\p{Alnum}_]+(\/[\p{Alnum}_]+)*):([\p{Alpha}]*):([\p{Alnum}_]+(\/[\p{Alnum}_]+)*)$/u,
    ),
  ),
  v.metadata({ ref: 'FlowTemplateFilterValue' }),
)

export type FlowTemplateFilterValue = v.InferOutput<typeof FlowTemplateFilterValueSchema>

export const FlowTemplateFilterValuesSchema = v.pipe(
  v.array(FlowTemplateFilterValueSchema),
  v.metadata({ ref: 'FlowTemplateFilterValues' }),
)

export type FlowTemplateFilterValues = v.InferOutput<typeof FlowTemplateFilterValuesSchema>

export const FlowTemplateFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FlowTemplateFilter' }),
)

export type FlowTemplateFilter = v.InferOutput<typeof FlowTemplateFilterSchema>

export const FlowTemplateFiltersSchema = v.pipe(
  v.array(FlowTemplateFilterSchema),
  v.metadata({ ref: 'FlowTemplateFilters' }),
)

export type FlowTemplateFilters = v.InferOutput<typeof FlowTemplateFiltersSchema>

export const SearchFlowTemplatesRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchFlowTemplatesRequest' }),
)

export type SearchFlowTemplatesRequest = v.InferOutput<typeof SearchFlowTemplatesRequestSchema>

export const SystemInstanceSummariesSchema = v.pipe(
  v.array(SystemInstanceSummarySchema),
  v.metadata({ ref: 'SystemInstanceSummaries' }),
)

export type SystemInstanceSummaries = v.InferOutput<typeof SystemInstanceSummariesSchema>

export const SearchSystemInstancesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchSystemInstancesResponse' }),
)

export type SearchSystemInstancesResponse = v.InferOutput<
  typeof SearchSystemInstancesResponseSchema
>

export const SystemInstanceFilterNameSchema = v.pipe(
  v.picklist(['SYSTEM_TEMPLATE_ID', 'STATUS', 'GREENGRASS_GROUP_NAME']),
  v.metadata({ ref: 'SystemInstanceFilterName' }),
)

export type SystemInstanceFilterName = v.InferOutput<typeof SystemInstanceFilterNameSchema>

export const SystemInstanceFilterValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'SystemInstanceFilterValue' }),
)

export type SystemInstanceFilterValue = v.InferOutput<typeof SystemInstanceFilterValueSchema>

export const SystemInstanceFilterValuesSchema = v.pipe(
  v.array(SystemInstanceFilterValueSchema),
  v.metadata({ ref: 'SystemInstanceFilterValues' }),
)

export type SystemInstanceFilterValues = v.InferOutput<typeof SystemInstanceFilterValuesSchema>

export const SystemInstanceFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SystemInstanceFilter' }),
)

export type SystemInstanceFilter = v.InferOutput<typeof SystemInstanceFilterSchema>

export const SystemInstanceFiltersSchema = v.pipe(
  v.array(SystemInstanceFilterSchema),
  v.metadata({ ref: 'SystemInstanceFilters' }),
)

export type SystemInstanceFilters = v.InferOutput<typeof SystemInstanceFiltersSchema>

export const SearchSystemInstancesRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchSystemInstancesRequest' }),
)

export type SearchSystemInstancesRequest = v.InferOutput<typeof SearchSystemInstancesRequestSchema>

export const SearchSystemTemplatesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchSystemTemplatesResponse' }),
)

export type SearchSystemTemplatesResponse = v.InferOutput<
  typeof SearchSystemTemplatesResponseSchema
>

export const SystemTemplateFilterNameSchema = v.pipe(
  v.literal('FLOW_TEMPLATE_ID'),
  v.metadata({ ref: 'SystemTemplateFilterName' }),
)

export type SystemTemplateFilterName = v.InferOutput<typeof SystemTemplateFilterNameSchema>

export const SystemTemplateFilterValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}\/[0-9]+\/)*[\p{Alnum}_]+(\/[\p{Alnum}_]+)*):([\p{Alpha}]*):([\p{Alnum}_]+(\/[\p{Alnum}_]+)*)$/u,
    ),
  ),
  v.metadata({ ref: 'SystemTemplateFilterValue' }),
)

export type SystemTemplateFilterValue = v.InferOutput<typeof SystemTemplateFilterValueSchema>

export const SystemTemplateFilterValuesSchema = v.pipe(
  v.array(SystemTemplateFilterValueSchema),
  v.metadata({ ref: 'SystemTemplateFilterValues' }),
)

export type SystemTemplateFilterValues = v.InferOutput<typeof SystemTemplateFilterValuesSchema>

export const SystemTemplateFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SystemTemplateFilter' }),
)

export type SystemTemplateFilter = v.InferOutput<typeof SystemTemplateFilterSchema>

export const SystemTemplateFiltersSchema = v.pipe(
  v.array(SystemTemplateFilterSchema),
  v.metadata({ ref: 'SystemTemplateFilters' }),
)

export type SystemTemplateFilters = v.InferOutput<typeof SystemTemplateFiltersSchema>

export const SearchSystemTemplatesRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchSystemTemplatesRequest' }),
)

export type SearchSystemTemplatesRequest = v.InferOutput<typeof SearchSystemTemplatesRequestSchema>

export const ThingArnSchema = v.pipe(v.string(), v.metadata({ ref: 'ThingArn' }))

export type ThingArn = v.InferOutput<typeof ThingArnSchema>

export const ThingSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Thing' }),
)

export type Thing = v.InferOutput<typeof ThingSchema>

export const ThingsSchema = v.pipe(v.array(ThingSchema), v.metadata({ ref: 'Things' }))

export type Things = v.InferOutput<typeof ThingsSchema>

export const SearchThingsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchThingsResponse' }),
)

export type SearchThingsResponse = v.InferOutput<typeof SearchThingsResponseSchema>

export const SearchThingsRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SearchThingsRequest' }),
)

export type SearchThingsRequest = v.InferOutput<typeof SearchThingsRequestSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UndeploySystemInstanceResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UndeploySystemInstanceResponse' }),
)

export type UndeploySystemInstanceResponse = v.InferOutput<
  typeof UndeploySystemInstanceResponseSchema
>

export const UndeploySystemInstanceRequestSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        UrnSchema,
        v.pipe(v.any(), v.description('The ID of the system instance to remove from its target.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UndeploySystemInstanceRequest' }),
)

export type UndeploySystemInstanceRequest = v.InferOutput<
  typeof UndeploySystemInstanceRequestSchema
>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource whose tags are to be removed.',
        ),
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
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateFlowTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      summary: v.intersect([
        FlowTemplateSummarySchema,
        v.pipe(
          v.any(),
          v.description('An object containing summary information about the updated workflow.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFlowTemplateResponse' }),
)

export type UpdateFlowTemplateResponse = v.InferOutput<typeof UpdateFlowTemplateResponseSchema>

export const UpdateFlowTemplateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateFlowTemplateRequest' }),
)

export type UpdateFlowTemplateRequest = v.InferOutput<typeof UpdateFlowTemplateRequestSchema>

export const UpdateSystemTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      summary: v.intersect([
        SystemTemplateSummarySchema,
        v.pipe(
          v.any(),
          v.description('An object containing summary information about the updated system.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSystemTemplateResponse' }),
)

export type UpdateSystemTemplateResponse = v.InferOutput<typeof UpdateSystemTemplateResponseSchema>

export const UpdateSystemTemplateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UpdateSystemTemplateRequest' }),
)

export type UpdateSystemTemplateRequest = v.InferOutput<typeof UpdateSystemTemplateRequestSchema>

export const UploadEntityDefinitionsResponseSchema = v.pipe(
  v.object({
    uploadId: v.intersect([
      UploadIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID that specifies the upload action. You can use this to track the status of the upload.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UploadEntityDefinitionsResponse' }),
)

export type UploadEntityDefinitionsResponse = v.InferOutput<
  typeof UploadEntityDefinitionsResponseSchema
>

export const SyncWithPublicNamespaceSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'SyncWithPublicNamespace' }),
)

export type SyncWithPublicNamespace = v.InferOutput<typeof SyncWithPublicNamespaceSchema>

export const DeprecateExistingEntitiesSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'DeprecateExistingEntities' }),
)

export type DeprecateExistingEntities = v.InferOutput<typeof DeprecateExistingEntitiesSchema>

export const UploadEntityDefinitionsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UploadEntityDefinitionsRequest' }),
)

export type UploadEntityDefinitionsRequest = v.InferOutput<
  typeof UploadEntityDefinitionsRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
